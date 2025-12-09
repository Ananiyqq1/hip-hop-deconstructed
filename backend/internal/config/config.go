package config

import (
    "fmt"
    "os"
    "time"

    "github.com/joho/godotenv"
)

const envFile = ".env"

// App holds global application configuration.
type App struct {
    Environment string
    Port        int
    JWTSecret   string
    CorsOrigins []string
}

// Database holds database connection information.
type Database struct {
    Host            string
    Port            int
    Name            string
    User            string
    Password        string
    SSLMode         string
    MaxIdleConns    int
    MaxOpenConns    int
    ConnMaxLifetime time.Duration
}

// Config aggregates all configuration groups.
type Config struct {
    App      App
    Database Database
}

// Load reads environment variables and returns a populated Config struct.
func Load() (*Config, error) {
    _ = godotenv.Load(envFile)

    cfg := &Config{
        App: App{
            Environment: getString("APP_ENV", "development"),
            Port:        getInt("APP_PORT", 8080),
            JWTSecret:   getString("JWT_SECRET", "dev-secret-change-me"),
            CorsOrigins: getStringSlice("CORS_ORIGINS", []string{"http://localhost:5173"}),
        },
        Database: Database{
            Host:            getString("DB_HOST", "localhost"),
            Port:            getInt("DB_PORT", 5432),
            Name:            getString("DB_NAME", "hiphop"),
            User:            getString("DB_USER", "hiphop"),
            Password:        getString("DB_PASSWORD", "hiphop"),
            SSLMode:         getString("DB_SSLMODE", "disable"),
            MaxIdleConns:    getInt("DB_MAX_IDLE_CONNS", 5),
            MaxOpenConns:    getInt("DB_MAX_OPEN_CONNS", 25),
            ConnMaxLifetime: getDuration("DB_CONN_MAX_LIFETIME", time.Minute*5),
        },
    }

    if cfg.App.JWTSecret == "dev-secret-change-me" && cfg.App.Environment == "production" {
        return nil, fmt.Errorf("JWT_SECRET must be set for production")
    }

    return cfg, nil
}

func getString(key string, defaultValue string) string {
    if value, ok := os.LookupEnv(key); ok {
        return value
    }
    return defaultValue
}

func getInt(key string, defaultValue int) int {
    if value, ok := os.LookupEnv(key); ok {
        var parsed int
        if _, err := fmt.Sscanf(value, "%d", &parsed); err == nil {
            return parsed
        }
    }
    return defaultValue
}

func getDuration(key string, defaultValue time.Duration) time.Duration {
    if value, ok := os.LookupEnv(key); ok {
        if duration, err := time.ParseDuration(value); err == nil {
            return duration
        }
    }
    return defaultValue
}

func getStringSlice(key string, defaultValue []string) []string {
    if value, ok := os.LookupEnv(key); ok {
        if value == "" {
            return []string{}
        }
        return splitAndTrim(value)
    }
    return defaultValue
}

func splitAndTrim(value string) []string {
    parts := []string{}
    current := ""
    for _, r := range value {
        switch r {
        case ',', ';':
            if trimmed := trim(current); trimmed != "" {
                parts = append(parts, trimmed)
            }
            current = ""
        default:
            current += string(r)
        }
    }
    if trimmed := trim(current); trimmed != "" {
        parts = append(parts, trimmed)
    }
    return parts
}

func trim(value string) string {
    for len(value) > 0 && (value[0] == ' ' || value[0] == '\t' || value[0] == '\n') {
        value = value[1:]
    }
    for len(value) > 0 && (value[len(value)-1] == ' ' || value[len(value)-1] == '\t' || value[len(value)-1] == '\n') {
        value = value[:len(value)-1]
    }
    return value
}
