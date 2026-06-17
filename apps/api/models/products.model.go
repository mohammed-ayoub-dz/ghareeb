package models

import (
	"time"

	"gorm.io/gorm"
)

type Product struct {
	ID        uint           `gorm:"primaryKey" json:"id"`
	CreatedAt time.Time      `json:"created_at"`
	UpdatedAt time.Time      `json:"updated_at"`
	DeletedAt gorm.DeletedAt `gorm:"index" json:"-"`

	Name        string  `gorm:"size:255;not null" json:"name"`
	Price       float64 `gorm:"type:decimal(10,2);not null" json:"price"`
	Image       string  `gorm:"size:500" json:"image"`
	Discount    float64 `gorm:"type:decimal(5,2);default:0" json:"discount"`
	Description string  `gorm:"type:text" json:"description"`
	Size        string  `gorm:"size:100" json:"size"`
}
