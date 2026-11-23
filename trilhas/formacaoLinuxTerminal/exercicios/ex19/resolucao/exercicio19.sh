saudar_servico() {
  echo "[$2] $1"
}

saudar_servico "api" "ONLINE"
saudar_servico "postgres" "ONLINE"
saudar_servico "redis" "DEGRADED"
