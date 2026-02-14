FROM node:22-alpine

# Set working directory
WORKDIR /app

# Install OpenClaw globally
RUN npm install -g openclaw

# Create openclaw config directory
RUN mkdir -p /root/.openclaw

# Run onboarding setup
RUN openclaw onboard --install-daemon || true

# Expose port (optional, for health checks)
EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD openclaw gateway status || exit 1

# Start the gateway in foreground mode
CMD ["openclaw", "gateway", "start", "--foreground"]
