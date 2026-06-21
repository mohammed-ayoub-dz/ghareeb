package handlers

import (
	"encoding/json"
	"time"

	"github.com/gofiber/fiber/v3"
	"github.com/mohammed-ayoub-dz/ghareeb/cache"
	"github.com/mohammed-ayoub-dz/ghareeb/database"
	"github.com/mohammed-ayoub-dz/ghareeb/models"
)

func sendJSON(c fiber.Ctx, status int, data interface{}) error {
	c.Set("Content-Type", "application/json")
	raw, err := json.Marshal(data)
	if err != nil {
		return c.Status(500).SendString(`{"error":"failed to encode JSON"}`)
	}
	return c.Status(status).SendString(string(raw))
}

func GetOrders(c fiber.Ctx) error {
	orders := make([]models.Order, 0)
	cacheKey := "orders:all"

	err := cache.GetJSON(cacheKey, &orders)
	if err == nil {
		if len(orders) == 0 {
			return sendJSON(c, 200, []models.Order{})
		}
		return sendJSON(c, 200, orders)
	}

	if err := database.DB.Preload("Items").Order("created_at DESC").Find(&orders).Error; err != nil {
		return c.Status(500).SendString(`{"error":"فشل في جلب الطلبات"}`)
	}

	if len(orders) == 0 {
		return sendJSON(c, 200, []models.Order{})
	}

	_ = cache.SetJSON(cacheKey, orders, 5*time.Minute)

	return sendJSON(c, 200, orders)
}

func GetOrder(c fiber.Ctx) error {
	id := c.Params("id")
	cacheKey := "order:" + id

	var order models.Order
	err := cache.GetJSON(cacheKey, &order)
	if err == nil {
		return sendJSON(c, 200, order)
	}

	if err := database.DB.Preload("Items").First(&order, id).Error; err != nil {
		return c.Status(404).SendString(`{"error":"الطلب غير موجود"}`)
	}

	if order.ID != 0 {
		_ = cache.SetJSON(cacheKey, order, 5*time.Minute)
	}

	return sendJSON(c, 200, order)
}

func CreateOrder(c fiber.Ctx) error {
	var input struct {
		models.Order
		Items []models.OrderItem `json:"items"`
	}

	if err := c.Bind().Body(&input); err != nil {
		return c.Status(400).SendString(`{"error":"بيانات الطلب غير صالحة"}`)
	}

	if input.FirstName == "" || input.LastName == "" || input.Phone == "" || input.State == "" {
		return c.Status(400).SendString(`{"error":"جميع الحقول الأساسية مطلوبة"}`)
	}

	if len(input.Items) == 0 {
		return c.Status(400).SendString(`{"error":"يجب إضافة منتج واحد على الأقل"}`)
	}

	if input.Status == "" {
		input.Status = "pending"
	}

	tx := database.DB.Begin()

	order := input.Order
	if err := tx.Create(&order).Error; err != nil {
		tx.Rollback()
		return c.Status(500).SendString(`{"error":"فشل في إنشاء الطلب"}`)
	}

	for i := range input.Items {
		input.Items[i].OrderID = order.ID
		if input.Items[i].ProductID == 0 {
			tx.Rollback()
			return c.Status(400).SendString(`{"error":"معرف المنتج مطلوب لكل عنصر"}`)
		}
		var product models.Product
		if err := tx.First(&product, input.Items[i].ProductID).Error; err != nil {
			tx.Rollback()
			return c.Status(404).SendString(`{"error":"المنتج غير موجود"}`)
		}
	}

	if err := tx.Create(&input.Items).Error; err != nil {
		tx.Rollback()
		return c.Status(500).SendString(`{"error":"فشل في إضافة عناصر الطلب"}`)
	}

	if err := tx.Commit().Error; err != nil {
		tx.Rollback()
		return c.Status(500).SendString(`{"error":"فشل في حفظ الطلب"}`)
	}

	_ = cache.Delete("orders:all")

	return sendJSON(c, 201, order)
}

func UpdateOrder(c fiber.Ctx) error {
	id := c.Params("id")

	var order models.Order
	if err := database.DB.First(&order, id).Error; err != nil {
		return c.Status(404).SendString(`{"error":"الطلب غير موجود"}`)
	}

	var input struct {
		FirstName string               `json:"first_name"`
		LastName  string               `json:"last_name"`
		Phone     string               `json:"phone"`
		State     string               `json:"state"`
		Status    string               `json:"status"`
		Items     []models.OrderItem   `json:"items"`
	}

	if err := c.Bind().Body(&input); err != nil {
		return c.Status(400).SendString(`{"error":"بيانات الطلب غير صالحة"}`)
	}

	order.FirstName = input.FirstName
	order.LastName = input.LastName
	order.Phone = input.Phone
	order.State = input.State
	if input.Status != "" {
		order.Status = input.Status
	}

	tx := database.DB.Begin()

	if err := tx.Save(&order).Error; err != nil {
		tx.Rollback()
		return c.Status(500).SendString(`{"error":"فشل في تحديث الطلب"}`)
	}

	if input.Items != nil {
		if err := tx.Where("order_id = ?", order.ID).Delete(&models.OrderItem{}).Error; err != nil {
			tx.Rollback()
			return c.Status(500).SendString(`{"error":"فشل في تحديث عناصر الطلب"}`)
		}

		if len(input.Items) > 0 {
			for i := range input.Items {
				input.Items[i].OrderID = order.ID
				if input.Items[i].ProductID == 0 {
					tx.Rollback()
					return c.Status(400).SendString(`{"error":"معرف المنتج مطلوب لكل عنصر"}`)
				}
				var product models.Product
				if err := tx.First(&product, input.Items[i].ProductID).Error; err != nil {
					tx.Rollback()
					return c.Status(404).SendString(`{"error":"المنتج غير موجود"}`)
				}
			}
			if err := tx.Create(&input.Items).Error; err != nil {
				tx.Rollback()
				return c.Status(500).SendString(`{"error":"فشل في إضافة عناصر الطلب الجديدة"}`)
			}
		}
	}

	if err := tx.Commit().Error; err != nil {
		tx.Rollback()
		return c.Status(500).SendString(`{"error":"فشل في حفظ التغييرات"}`)
	}

	_ = cache.Delete("orders:all")
	_ = cache.Delete("order:" + id)

	return sendJSON(c, 200, order)
}

func DeleteOrder(c fiber.Ctx) error {
	id := c.Params("id")

	var order models.Order
	if err := database.DB.First(&order, id).Error; err != nil {
		return c.Status(404).SendString(`{"error":"الطلب غير موجود"}`)
	}

	tx := database.DB.Begin()

	if err := tx.Where("order_id = ?", order.ID).Delete(&models.OrderItem{}).Error; err != nil {
		tx.Rollback()
		return c.Status(500).SendString(`{"error":"فشل في حذف عناصر الطلب"}`)
	}

	if err := tx.Delete(&order).Error; err != nil {
		tx.Rollback()
		return c.Status(500).SendString(`{"error":"فشل في حذف الطلب"}`)
	}

	if err := tx.Commit().Error; err != nil {
		tx.Rollback()
		return c.Status(500).SendString(`{"error":"فشل في تنفيذ الحذف"}`)
	}

	_ = cache.Delete("orders:all")
	_ = cache.Delete("order:" + id)

	return c.SendStatus(204)
}
