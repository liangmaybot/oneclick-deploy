# 🔧 OpenClaw Troubleshooting Guide

Having issues? Don't worry - most problems have simple fixes. This guide covers common issues and their solutions.

---

## 📋 Quick Diagnostics

Run these commands to check your system:

```bash
# Check OpenClaw status
openclaw status

# Check gateway status
openclaw gateway status

# Check Node.js version (need 22+)
node --version

# Check if port 18789 is in use
lsof -i :18789  # macOS/Linux
netstat -ano | findstr :18789  # Windows
```

---

## 🚨 Common Issues

### 1. Installation Fails

#### "npm: command not found"
**Problem:** Node.js/npm not installed

**Solution:**
```bash
# macOS
brew install node@22

# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs

# Check if worked
node --version  # Should show v22.x.x
```

#### "Permission denied" during npm install
**Problem:** Insufficient permissions

**Solution:**
```bash
# Try with sudo (not ideal, but works)
sudo npm install -g openclaw

# Better: Fix npm permissions
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc

# Then install without sudo
npm install -g openclaw
```

#### "openclaw: command not found" after install
**Problem:** npm global bin not in PATH

**Solution:**
```bash
# Find where npm installs global packages
npm config get prefix

# Add to PATH (example, adjust for your output)
echo 'export PATH="/usr/local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc

# Or use full path
$(npm config get prefix)/bin/openclaw status
```

---

### 2. Gateway Won't Start

#### "Port 18789 already in use"
**Problem:** Another process using the port

**Solution:**
```bash
# Find what's using the port
lsof -i :18789  # macOS/Linux
netstat -ano | findstr :18789  # Windows

# Kill the process (replace PID)
kill -9 <PID>

# Or start gateway on different port
OPENCLAW_PORT=18790 openclaw gateway start
```

#### "openclaw.json not found"
**Problem:** Configuration missing

**Solution:**
```bash
# Run the wizard to create config
node wizard.js

# Or manually create ~/.openclaw/openclaw.json
mkdir -p ~/.openclaw
cat > ~/.openclaw/openclaw.json <<EOF
{
  "version": "1.0",
  "channels": [
    {
      "type": "telegram",
      "enabled": true
    }
  ],
  "agent": {
    "model": "anthropic/claude-sonnet-4-5",
    "thinking": "low"
  }
}
EOF
```

#### Gateway starts but immediately stops
**Problem:** Missing API keys or invalid config

**Solution:**
```bash
# Check logs
openclaw gateway logs

# Common issues:
# 1. Missing API key - Add to .env
echo "TELEGRAM_BOT_TOKEN=your_token_here" >> ~/.openclaw/.env

# 2. Invalid JSON in config
# Validate your config
cat ~/.openclaw/openclaw.json | jq .  # Install jq if needed

# 3. Check for error messages in logs
openclaw gateway logs --tail 50
```

---

### 3. Platform-Specific Issues

#### Telegram

##### "Bot doesn't respond to messages"
**Problem:** Token invalid or bot not started

**Solution:**
1. Verify token with BotFather
2. Send `/start` to your bot first
3. Check token in `.env`:
   ```bash
   cat ~/.openclaw/.env | grep TELEGRAM
   ```
4. Restart gateway:
   ```bash
   openclaw gateway restart
   ```

##### "Webhook error" or "getUpdates conflict"
**Problem:** Multiple instances or old webhook

**Solution:**
```bash
# Remove webhook (use your token)
curl "https://api.telegram.org/bot<YOUR_TOKEN>/deleteWebhook"

# Restart OpenClaw
openclaw gateway restart
```

#### Discord

##### "Invalid token" error
**Problem:** Token format wrong or expired

**Solution:**
1. Go to https://discord.com/developers/applications
2. Select your application
3. Go to Bot tab
4. Click "Reset Token" and copy new token
5. Update `.env`:
   ```bash
   echo "DISCORD_BOT_TOKEN=your_new_token" > ~/.openclaw/.env
   ```
6. Restart gateway

##### "Missing Intents" error
**Problem:** Bot lacks required permissions

**Solution:**
1. Go to Discord Developer Portal
2. Bot tab → Enable these intents:
   - Presence Intent
   - Server Members Intent
   - **Message Content Intent** (critical!)
3. Save changes
4. Restart gateway

##### Bot doesn't respond in server
**Problem:** Bot not invited or lacks permissions

**Solution:**
```bash
# Generate invite URL (replace CLIENT_ID)
https://discord.com/api/oauth2/authorize?client_id=CLIENT_ID&permissions=8&scope=bot

# Or use minimal permissions
# permissions=2147846144 (Read Messages, Send Messages, Embed Links)
```

#### WhatsApp

##### "QR code doesn't appear"
**Problem:** Display issue or permissions

**Solution:**
```bash
# Check logs for QR code
openclaw gateway logs | grep -A 20 "QR"

# If using SSH, enable QR in terminal
openclaw gateway start --qr-terminal

# Or use web interface
openclaw gateway start --web-qr
# Then visit http://localhost:18789/qr
```

##### "Authentication failed"
**Problem:** QR code expired or phone not connected

**Solution:**
1. Restart gateway to get fresh QR code
2. Make sure phone has internet connection
3. Scan within 60 seconds
4. Keep OpenClaw running after scan (needs to complete pairing)

---

### 4. Docker Issues

#### Container won't start
**Problem:** Port conflict or missing env vars

**Solution:**
```bash
# Check container logs
docker logs openclaw-agent

# Check if port 18789 is available
docker ps | grep 18789

# Stop conflicting container
docker stop <container_id>

# Restart OpenClaw container
docker-compose down
docker-compose up -d
```

#### "npm install" fails in container
**Problem:** Network issue or npm registry down

**Solution:**
```bash
# Use different registry
docker-compose down
export NPM_REGISTRY=https://registry.npmmirror.com
docker-compose up -d

# Or rebuild with cache clear
docker-compose build --no-cache
docker-compose up -d
```

#### Can't access dashboard at localhost:18789
**Problem:** Port not mapped or firewall

**Solution:**
```bash
# Check port mapping
docker ps | grep openclaw

# Should see: 0.0.0.0:18789->18789/tcp

# If missing, update docker-compose.yml:
ports:
  - "18789:18789"

# Restart
docker-compose down
docker-compose up -d

# Check firewall (macOS)
sudo pfctl -s all | grep 18789
```

#### Environment variables not loaded
**Problem:** .env file not found or wrong location

**Solution:**
```bash
# Create .env in same directory as docker-compose.yml
cat > .env <<EOF
TELEGRAM_BOT_TOKEN=your_token_here
ANTHROPIC_API_KEY=your_key_here
EOF

# Restart container
docker-compose down
docker-compose up -d

# Verify env vars loaded
docker exec openclaw-agent env | grep TELEGRAM
```

---

### 5. Runtime Issues

#### Agent not responding
**Problem:** Model API issues or rate limits

**Solution:**
```bash
# Check if gateway is running
openclaw status

# Check logs for API errors
openclaw gateway logs --tail 50

# Common issues:
# 1. Invalid API key
echo "ANTHROPIC_API_KEY=sk-ant-xxx" >> ~/.openclaw/.env

# 2. Rate limited - Wait a few minutes

# 3. Model not available - Change model
# Edit ~/.openclaw/openclaw.json:
{
  "agent": {
    "model": "anthropic/claude-sonnet-4-5"  # Try different model
  }
}

# Restart
openclaw gateway restart
```

#### "Memory exceeded" or crashes
**Problem:** Agent running out of memory

**Solution:**
```bash
# Increase Node.js memory limit
export NODE_OPTIONS="--max-old-space-size=4096"
openclaw gateway restart

# Or reduce agent features
# Edit openclaw.json:
{
  "agent": {
    "thinking": "off",  # Reduces memory usage
    "maxTokens": 2048   # Lower than default
  }
}
```

#### Messages delayed or slow
**Problem:** Network latency or rate limiting

**Solution:**
1. Check internet connection
2. Reduce concurrent requests
3. Use local model if available
4. Check gateway logs for bottlenecks

---

## 🔍 Advanced Debugging

### Enable Debug Logs
```bash
# Start gateway with debug mode
DEBUG=openclaw:* openclaw gateway start

# Or set in config
export OPENCLAW_DEBUG=true
openclaw gateway restart
```

### Check System Resources
```bash
# CPU and memory usage
top -pid $(pgrep -f openclaw)  # macOS/Linux

# Disk space
df -h ~/.openclaw

# Network connections
netstat -an | grep 18789
```

### Validate Configuration
```bash
# Check JSON syntax
cat ~/.openclaw/openclaw.json | jq .

# Check environment variables
env | grep OPENCLAW
env | grep TELEGRAM
env | grep DISCORD

# Check file permissions
ls -la ~/.openclaw/
```

### Test Connectivity
```bash
# Test Telegram API
curl https://api.telegram.org/bot<TOKEN>/getMe

# Test Discord API
curl -H "Authorization: Bot <TOKEN>" \
  https://discord.com/api/v10/users/@me

# Test local gateway
curl http://localhost:18789/health
```

---

## 🆘 Still Stuck?

### Collect Diagnostic Info
```bash
# Create debug report
{
  echo "=== System Info ==="
  uname -a
  node --version
  npm --version
  echo ""
  echo "=== OpenClaw Status ==="
  openclaw status
  openclaw gateway status
  echo ""
  echo "=== Recent Logs ==="
  openclaw gateway logs --tail 50
  echo ""
  echo "=== Config ==="
  cat ~/.openclaw/openclaw.json
} > openclaw-debug.txt

# Share this file when asking for help (remove sensitive tokens first!)
```

### Get Help
- 📚 Documentation: https://docs.openclaw.ai
- 💬 Discord: https://discord.gg/openclaw
- 🐛 GitHub Issues: https://github.com/openclaw/openclaw/issues
- 📧 Email: support@openclaw.ai

### Before Posting
1. Check this troubleshooting guide
2. Search existing issues
3. Include diagnostic info
4. Describe what you tried
5. Remove tokens/keys from logs!

---

## 🔄 Reset Everything

If all else fails, start fresh:

```bash
# Stop gateway
openclaw gateway stop

# Backup old config (optional)
mv ~/.openclaw ~/.openclaw.backup

# Reinstall
npm uninstall -g openclaw
npm install -g openclaw

# Run wizard
openclaw onboard --install-daemon

# Start fresh
openclaw gateway start
```

---

## 💡 Pro Tips

1. **Always check logs first**: `openclaw gateway logs`
2. **Keep tokens secret**: Never commit .env files
3. **Update regularly**: `npm update -g openclaw`
4. **Use Docker for isolation**: Avoids permission issues
5. **Test locally first**: Before deploying to production

---

**Last Updated:** February 14, 2026  
**Version:** 1.0

Found a solution not listed here? [Contribute to this guide!](https://github.com/openclaw/oneclick-deploy)
