package handlers

import (
	"time"

	"github.com/gofiber/fiber/v3"
	"github.com/mohammed-ayoub-dz/ghareeb/cache"
	"github.com/mohammed-ayoub-dz/ghareeb/database"
	"github.com/mohammed-ayoub-dz/ghareeb/models"
)

func GetProducts(c fiber.Ctx) error {
	products := make([]models.Product, 0)
	cacheKey := "products:all"

	err := cache.GetJSON(cacheKey, &products)
	if err == nil {
		return c.Status(200).JSON(products)
	}

	if err := database.DB.Find(&products).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{"error": "فشل في جلب المنتجات"})
	}

	if len(products) == 0 {
		return c.Status(200).JSON(make([]models.Product, 0))
	}

	_ = cache.SetJSON(cacheKey, products, 5*time.Minute)

	return c.Status(200).JSON(products)
}

func GetProduct(c fiber.Ctx) error {
	id := c.Params("id")
	cacheKey := "product:" + id

	var product models.Product
	err := cache.GetJSON(cacheKey, &product)
	if err == nil {
		return c.Status(200).JSON(product)
	}

	if err := database.DB.First(&product, id).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{"error": "المنتج غير موجود"})
	}

	if product.ID != 0 {
		_ = cache.SetJSON(cacheKey, product, 5*time.Minute)
	}

	return c.Status(200).JSON(product)
}


func CreateProduct(c fiber.Ctx) error {
	var product models.Product

	if err := c.Bind().Body(&product); err != nil {
		return c.Status(400).JSON(fiber.Map{"error": "بيانات الطلب غير صالحة"})
	}

	if product.Name == "" || product.Price <= 0 {
		return c.Status(400).JSON(fiber.Map{"error": "الاسم والسعر مطلوبان"})
	}

	if err := database.DB.Create(&product).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{"error": "فشل في إنشاء المنتج", "details": err.Error()})
	}
	_ = cache.Delete("products:all")

	return c.Status(201).JSON(product)
}


func UpdateProduct(c fiber.Ctx) error {
	id := c.Params("id")
	var product models.Product

	if err := database.DB.First(&product, id).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{"error": "المنتج غير موجود"})
	}

	var updateData models.Product
	if err := c.Bind().Body(&updateData); err != nil {
		return c.Status(400).JSON(fiber.Map{"error": "بيانات الطلب غير صالحة"})
	}

	product.Name = updateData.Name
	product.Price = updateData.Price
	product.Image = updateData.Image
	product.Discount = updateData.Discount
	product.Description = updateData.Description
	product.Size = updateData.Size

	if err := database.DB.Save(&product).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{"error": "فشل في تحديث المنتج"})
	}

	_ = cache.Delete("products:all")
	_ = cache.Delete("product:" + id)

	return c.Status(200).JSON(product)
}

func DeleteProduct(c fiber.Ctx) error {
	id := c.Params("id")

	var product models.Product
	if err := database.DB.First(&product, id).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{"error": "المنتج غير موجود"})
	}

	if err := database.DB.Delete(&product).Error; err != nil {
		return c.Status(500).JSON(fiber.Map{"error": "فشل في حذف المنتج"})
	}

	_ = cache.Delete("products:all")
	_ = cache.Delete("product:" + id)

	return c.SendStatus(204)
}
