package middleware

import (
	"time"

	"github.com/gofiber/fiber/v3"
	"github.com/mohammed-ayoub-dz/ghareeb/cache"
)

type RateLimiterConfig struct {
	MaxRequests int          
	Window      time.Duration
	KeyPrefix   string      
}

var DefaultRateLimiterConfig = RateLimiterConfig{
	MaxRequests: 10,
	Window:      1 * time.Minute,
	KeyPrefix:   "rate_limit:",
}

func RateLimiter(config ...RateLimiterConfig) fiber.Handler {
	cfg := DefaultRateLimiterConfig
	if len(config) > 0 {
		cfg = config[0]
	}

	return func(c fiber.Ctx) error {
		if cache.RedisClient == nil {
			return c.Next()
		}

		ip := c.IP()
		key := cfg.KeyPrefix + ip

		count, err := cache.RedisClient.Incr(cache.Ctx, key).Result()
		if err != nil {
			return c.Next()
		}

		if count == 1 {
			_ = cache.RedisClient.Expire(cache.Ctx, key, cfg.Window).Err()
		}

		if count > int64(cfg.MaxRequests) {
			ttl, _ := cache.RedisClient.TTL(cache.Ctx, key).Result()
			return c.Status(fiber.StatusTooManyRequests).JSON(fiber.Map{
				"error":       "لقد ارسلت الكثير من الطلبات لحماية الموقع انتظر ثواني فقط و اعد تحميل الصفحة من جديد",
				"retry_after": int(ttl.Seconds()),
			})
		}

		c.Set("X-RateLimit-Limit", string(rune(cfg.MaxRequests)))
		c.Set("X-RateLimit-Remaining", string(rune(cfg.MaxRequests-int(count))))
		c.Set("X-RateLimit-Reset", time.Now().Add(cfg.Window).Format(time.RFC1123))

		return c.Next()
	}
}