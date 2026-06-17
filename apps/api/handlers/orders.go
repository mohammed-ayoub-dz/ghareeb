package handlers

import (
	"time"

	"github.com/gofiber/fiber/v3"
	"github.com/mohammed-ayoub-dz/ghareeb/cache"
	"github.com/mohammed-ayoub-dz/ghareeb/database"
	"github.com/mohammed-ayoub-dz/ghareeb/models"
)

func GetOrders(c fiber.Ctx) error {
	var orders []models.Order
	cacheKey := "orders:all"

	err := cache.GetJSON(cacheKey, &orders)
	if err == nil {
		return c.JSON(orders) 
	}

	if err := database.DB.Order("created_at DESC").Find(&orders).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{"error": "Failed to fetch orders"})
	}

	_ = cache.SetJSON(cacheKey, orders, 5*time.Minute)

	return c.JSON(orders)
}

func GetOrder(c fiber.Ctx) error {
	id := c.Params("id")
	cacheKey := "order:" + id

	var order models.Order
	err := cache.GetJSON(cacheKey, &order)
	if err == nil {
		return c.JSON(order)
	}

	if err := database.DB.First(&order, id).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{"error": "Order not found"})
	}

	_ = cache.SetJSON(cacheKey, order, 5*time.Minute)

	return c.JSON(order)
}

func CreateOrder(c fiber.Ctx) error {
	var order models.Order

	if err := c.Bind().Body(&order); err != nil {
		return c.Status(400).JSON(fiber.Map{"error": "Invalid request body"})
	}

	if order.FirstName == "" || order.LastName == "" || order.Phone == "" || order.State == "" {
		return c.Status(400).JSON(fiber.Map{"error": "All fields are required"})
	}

	if order.Status == "" {
		order.Status = "pending"
	}

	if err := database.DB.Create(&order).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{"error": "Failed to create order"})
	}

	_ = cache.Delete("orders:all")

	return c.Status(201).JSON(order)
}

func UpdateOrder(c fiber.Ctx) error {
	id := c.Params("id")
	var order models.Order

	if err := database.DB.First(&order, id).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{"error": "Order not found"})
	}

	var updateData models.Order
	if err := c.Bind().Body(&updateData); err != nil {
		return c.Status(400).JSON(fiber.Map{"error": "Invalid request body"})
	}

	order.FirstName = updateData.FirstName
	order.LastName = updateData.LastName
	order.Phone = updateData.Phone
	order.State = updateData.State
	order.Status = updateData.Status

	if err := database.DB.Save(&order).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{"error": "Failed to update order"})
	}

	_ = cache.Delete("orders:all")
	_ = cache.Delete("order:" + id)

	return c.JSON(order)
}

func DeleteOrder(c fiber.Ctx) error {
	id := c.Params("id")

	var order models.Order
	if err := database.DB.First(&order, id).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{"error": "Order not found"})
	}

	if err := database.DB.Delete(&order).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{"error": "Failed to delete order"})
	}

	_ = cache.Delete("orders:all")
	_ = cache.Delete("order:" + id)

	return c.SendStatus(204) 
}