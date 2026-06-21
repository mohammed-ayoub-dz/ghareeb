package main

import (
	"log"
	"os"
	"strings"
	"time"

	"github.com/gofiber/fiber/v3"
	"github.com/gofiber/fiber/v3/middleware/cors"
	"github.com/joho/godotenv"

	"github.com/gofiber/fiber/v3/middleware/logger"
	"github.com/gofiber/fiber/v3/middleware/recover"
	"github.com/mohammed-ayoub-dz/ghareeb/cache"
	"github.com/mohammed-ayoub-dz/ghareeb/database"
	"github.com/mohammed-ayoub-dz/ghareeb/handlers"
	"github.com/mohammed-ayoub-dz/ghareeb/middleware"
	"github.com/mohammed-ayoub-dz/ghareeb/models"
)

func main() {
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, relying on system environment variables")
	}
	if err := database.InitDB(); err != nil {
		log.Fatal("Could not connect to DB: ", err)
	}

	if err := cache.InitRedis(); err != nil {
		log.Printf("Warning: Redis connection failed: %v", err)
	} else {
		log.Println("Redis connected successfully")
	}

	if err := database.DB.AutoMigrate(&models.Product{}, &models.Order{}, &models.OrderItem{}); err != nil {
		log.Fatal("Migration failed: ", err)
	}

	app := fiber.New(fiber.Config{
		AppName:      "Ghareeb E-Commerce API",
		ServerHeader: "Fiber",
	})

	allowOriginsEnv := os.Getenv("ALLOW_ORIGINS")
	var allowOrigins []string
	if allowOriginsEnv == "" {
		allowOrigins = []string{"http://localhost:3000"}
	} else {
		parts := strings.Split(allowOriginsEnv, ",")
		for i, p := range parts {
			parts[i] = strings.TrimSpace(p)
		}
		allowOrigins = parts
	}

	app.Use(logger.New())
	app.Use(recover.New())
	app.Use(cors.New(cors.Config{
		AllowOrigins:     allowOrigins,
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization"},
		AllowCredentials: true,
	}))

	app.Get("/status", func(c fiber.Ctx) error {
		return c.JSON(fiber.Map{"status": "ok"})
	})

	publicLimiter := middleware.RateLimiter(middleware.RateLimiterConfig{
		MaxRequests: 5,
		Window:      1 * time.Minute,
		KeyPrefix:   "rate_limit_public:",
	})

	authLimiter := middleware.RateLimiter(middleware.RateLimiterConfig{
		MaxRequests: 30,
		Window:      1 * time.Minute,
		KeyPrefix:   "rate_limit_auth:",
	})

	api := app.Group("/api")

	productGroup := api.Group("/products")
	productGroup.Get("/", publicLimiter, handlers.GetProducts)
	productGroup.Get("/:id", publicLimiter, handlers.GetProduct)
	productGroup.Post("/", middleware.AuthMiddleware(), authLimiter, handlers.CreateProduct)
	productGroup.Put("/:id", middleware.AuthMiddleware(), authLimiter, handlers.UpdateProduct)
	productGroup.Delete("/:id", middleware.AuthMiddleware(), authLimiter, handlers.DeleteProduct)

	orderGroup := api.Group("/orders")
	orderGroup.Use(authLimiter)
	orderGroup.Post("/", handlers.CreateOrder)
	orderGroup.Get("/", middleware.AuthMiddleware(), handlers.GetOrders)
	orderGroup.Get("/:id", middleware.AuthMiddleware(), handlers.GetOrder)
	orderGroup.Put("/:id", middleware.AuthMiddleware(), handlers.UpdateOrder)
	orderGroup.Delete("/:id", middleware.AuthMiddleware(), handlers.DeleteOrder)
    port := os.Getenv("PORT")
    if port == "" {
		port = "8080"
	}
	log.Printf("Server starting on port %s", port)
	log.Fatal(app.Listen("0.0.0.0:" + port))
}
