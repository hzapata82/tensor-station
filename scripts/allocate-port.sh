#!/bin/bash
# Tensor Station - Port Allocation Hook
# Usage: ./scripts/allocate-port.sh <service-name>
# Example: ./scripts/allocate-port.sh nextjs

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORTS_FILE="$SCRIPT_DIR/../PORTS.md"

if [ -z "$1" ]; then
    echo "Usage: $0 <service-name>"
    echo "Example: $0 nextjs"
    exit 1
fi

SERVICE_NAME="$1"

check_port() {
    local port=$1
    if lsof -i:$port > /dev/null 2>&1; then
        return 1  # Port in use
    fi
    return 0  # Port available
}

allocate_port() {
    local base_port=$1
    local port=$base_port
    
    while ! check_port $port; do
        echo "   Puerto $port en uso, probando $((port + 1))..."
        port=$((port + 1))
    done
    
    echo $port
}

update_ports_file() {
    local service=$1
    local port=$2
    local container=$3
    local description=$4
    
    local entry="| $port | $service | $container | $description |"
    
    if grep -q "^| $port |" "$PORTS_FILE"; then
        echo "⚠️  Port $port already in use"
        return 1
    fi
    
    local date=$(date +%Y-%m-%d)
    
    if grep -q "$service.*$container" "$PORTS_FILE"; then
        sed -i.bak "s/| $port.*$service.*$container.*|/$(echo $entry | sed 's/|/\\&/g')/" "$PORTS_FILE"
    else
        sed -i "/## Puertos Asignados/a\\$entry" "$PORTS_FILE"
    fi
    
    local history_entry="- $date: Asignado puerto $port para $service"
    if ! grep -q "$history_entry" "$PORTS_FILE"; then
        sed -i "/## Historial de Cambios/a\\$history_entry" "$PORTS_FILE"
    fi
    
    echo "📝 PORTS.md actualizado"
}

case "$SERVICE_NAME" in
    "nextjs"|"app")
        PORT=$(allocate_port 3006)
        update_ports_file "Next.js" "$PORT" "tensor-station-app" "App principal (production)"
        echo "Next.js: $PORT -> 3000 (container)"
        ;;
    "postgres"|"db")
        PORT=$(allocate_port 5436)
        update_ports_file "PostgreSQL" "$PORT" "tensorstation-db" "Base de datos"
        echo "PostgreSQL: $PORT -> 5432 (container)"
        ;;
    "redis")
        PORT=$(allocate_port 6380)
        update_ports_file "Redis" "$PORT" "tensorstation-redis" "Cache"
        echo "Redis: $PORT -> 6379 (container)"
        ;;
    *)
        echo "Unknown service: $SERVICE_NAME"
        echo "Available services: nextjs, postgres, redis"
        exit 1
        ;;
esac

echo ""
echo "✅ Port allocation complete"