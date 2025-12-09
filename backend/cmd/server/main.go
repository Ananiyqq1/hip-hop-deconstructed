package main

import (
    "context"
    "log"
    "os"
    "os/signal"
    "syscall"
    "time"

    "github.com/username/hip-hop-deconstructed/internal/api/server"
    "github.com/username/hip-hop-deconstructed/internal/config"
    "github.com/username/hip-hop-deconstructed/internal/database"
)

func main() {
    cfg, err := config.Load()
    if err != nil {
        log.Fatalf("failed to load config: %v", err)
    }

    db, err := database.Connect(cfg.Database)
    if err != nil {
        log.Fatalf("failed to connect database: %v", err)
    }

    srv := server.New(cfg, db)

    go func() {
        if err := srv.Start(); err != nil {
            log.Fatalf("server error: %v", err)
        }
    }()

    shutdownCtx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
    defer stop()

    <-shutdownCtx.Done()
    log.Println("shutdown signal received")

    ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
    defer cancel()

    if err := srv.Shutdown(ctx); err != nil {
        log.Printf("graceful shutdown failed: %v", err)
    }

    sqlDB, err := db.DB()
    if err == nil {
        if closeErr := sqlDB.Close(); closeErr != nil {
            log.Printf("failed to close db connection: %v", closeErr)
        }
    }

    log.Println("server shutdown complete")
    os.Exit(0)
}
