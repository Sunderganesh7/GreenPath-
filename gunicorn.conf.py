# Gunicorn configuration for Render 512MB RAM / CPU-constrained instances
# Ensures a single worker holds the YOLO model in memory without OOM kills.
workers = 1
threads = 2
timeout = 180
graceful_timeout = 30
keepalive = 5
