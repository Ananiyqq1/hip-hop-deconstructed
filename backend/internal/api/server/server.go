package server

import (
    "context"
    "fmt"
    "net/http"
    "time"

    "github.com/gin-contrib/cors"
    "github.com/gin-gonic/gin"
    "gorm.io/gorm"

    "github.com/username/hip-hop-deconstructed/backend/internal/api/handlers"
    "github.com/username/hip-hop-deconstructed/backend/internal/config"
)

// Server wraps the HTTP server, router, configuration, and database handle.
type Server struct {
    cfg        *config.Config
    db         *gorm.DB
    engine     *gin.Engine
    httpServer *http.Server
}

// New constructs a Server with middleware, routes, and configured HTTP server.
func New(cfg *config.Config, db *gorm.DB) *Server {
    gin.SetMode(gin.ReleaseMode)
    if cfg.App.Environment == "development" {
        gin.SetMode(gin.DebugMode)
    }

    engine := gin.New()
    engine.Use(gin.Recovery(), gin.Logger())
    engine.Use(cors.New(cors.Config{
        AllowOrigins:     cfg.App.CorsOrigins,
        AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
        AllowHeaders:     []string{"Authorization", "Content-Type", "Accept"},
        ExposeHeaders:    []string{"Content-Length"},
        AllowCredentials: true,
        MaxAge:           12 * time.Hour,
    }))

    handlers.RegisterHealthRoutes(engine.Group("/api"), db)

    httpSrv := &http.Server{
        Addr:              fmt.Sprintf(":%d", cfg.App.Port),
        Handler:           engine,
        ReadHeaderTimeout: 5 * time.Second,
        ReadTimeout:       30 * time.Second,
        WriteTimeout:      30 * time.Second,
        IdleTimeout:       60 * time.Second,
    }

    return &Server{cfg: cfg, db: db, engine: engine, httpServer: httpSrv}
}

// Start begins serving HTTP requests.
func (s *Server) Start() error {
    return s.httpServer.ListenAndServe()
}

// Shutdown gracefully closes the HTTP server.
func (s *Server) Shutdown(ctx context.Context) error {
    return s.httpServer.Shutdown(ctx)
}
