package handlers

import (
    "net/http"

    "github.com/gin-gonic/gin"
    "gorm.io/gorm"
)

// RegisterHealthRoutes wires health endpoints.
func RegisterHealthRoutes(rg *gin.RouterGroup, db *gorm.DB) {
    rg.GET("/health/live", func(c *gin.Context) {
        c.JSON(http.StatusOK, gin.H{"status": "alive"})
    })

    rg.GET("/health/ready", func(c *gin.Context) {
        sqlDB, err := db.DB()
        if err != nil {
            c.JSON(http.StatusInternalServerError, gin.H{"status": "error", "message": err.Error()})
            return
        }

        if err := sqlDB.Ping(); err != nil {
            c.JSON(http.StatusServiceUnavailable, gin.H{"status": "degraded", "message": err.Error()})
            return
        }

        c.JSON(http.StatusOK, gin.H{"status": "ready"})
    })
}
