# 🚀 One-Click Deploy Buttons

Deploy OpenClaw to popular cloud platforms with a single click!

---

## 🚂 Deploy to Railway

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/openclaw-agent)

**What you'll need:**
- Railway account (free tier available)
- Your messaging platform token (Telegram/Discord/WhatsApp)
- Anthropic API key

**Steps:**
1. Click the "Deploy on Railway" button above
2. Connect your GitHub account
3. Set environment variables:
   - `TELEGRAM_BOT_TOKEN` or `DISCORD_BOT_TOKEN`
   - `ANTHROPIC_API_KEY`
4. Click "Deploy"
5. Wait 2-3 minutes for deployment
6. Done! Your agent is live 🎉

**Railway Configuration (`railway.json`):**
```json
{
  "build": {
    "builder": "NIXPACKS",
    "buildCommand": "npm install -g openclaw"
  },
  "deploy": {
    "startCommand": "openclaw gateway start --foreground",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

---

## ✈️ Deploy to Fly.io

[![Deploy to Fly.io](https://fly.io/static/images/docs/quick-start-button.svg)](https://fly.io/launch)

**What you'll need:**
- Fly.io account (free tier: 3 shared-cpu VMs)
- Fly CLI installed: `curl -L https://fly.io/install.sh | sh`
- Your messaging platform token

**Steps:**
1. Clone this repo or download the Dockerfile
2. Run: `fly launch`
3. Follow the prompts (choose a region close to you)
4. Set secrets:
   ```bash
   fly secrets set TELEGRAM_BOT_TOKEN=your_token_here
   fly secrets set ANTHROPIC_API_KEY=your_key_here
   ```
5. Deploy: `fly deploy`
6. Check status: `fly status`

**Fly.io Configuration (`fly.toml`):**
```toml
app = "openclaw-agent"

[build]
  image = "node:22-alpine"

[env]
  OPENCLAW_MODEL = "anthropic/claude-sonnet-4-5"
  OPENCLAW_THINKING = "low"

[[services]]
  internal_port = 8080
  protocol = "tcp"

  [[services.ports]]
    port = 80

[deploy]
  strategy = "rolling"

[[vm]]
  cpu_kind = "shared"
  cpus = 1
  memory_mb = 256
```

**Dockerfile for Fly.io:**
```dockerfile
FROM node:22-alpine

WORKDIR /app

# Install OpenClaw
RUN npm install -g openclaw

# Run onboarding
RUN openclaw onboard --install-daemon || true

# Start gateway
CMD ["openclaw", "gateway", "start", "--foreground"]
```

---

## 🎨 Deploy to Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy)

**What you'll need:**
- Render account (free tier available)
- Your messaging platform token
- Anthropic API key

**Steps:**
1. Click "Deploy to Render" button above
2. Connect your GitHub account
3. Create a new "Background Worker"
4. Set environment variables:
   - `TELEGRAM_BOT_TOKEN` (or Discord/WhatsApp)
   - `ANTHROPIC_API_KEY`
5. Click "Create Service"
6. Wait for deployment (~3-5 minutes)
7. Check logs to confirm it's running

**Render Configuration (`render.yaml`):**
```yaml
services:
  - type: worker
    name: openclaw-agent
    env: node
    buildCommand: npm install -g openclaw
    startCommand: openclaw gateway start --foreground
    envVars:
      - key: TELEGRAM_BOT_TOKEN
        sync: false
      - key: ANTHROPIC_API_KEY
        sync: false
      - key: OPENCLAW_MODEL
        value: anthropic/claude-sonnet-4-5
      - key: OPENCLAW_THINKING
        value: low
    plan: starter
    healthCheckPath: /health
```

---

## 🔧 Environment Variables Reference

All platforms need these variables:

### Required:
- **Messaging Platform** (choose one):
  - `TELEGRAM_BOT_TOKEN` - From @BotFather on Telegram
  - `DISCORD_BOT_TOKEN` - From Discord Developer Portal
  - `WHATSAPP_TOKEN` - From WhatsApp Business API

- **AI Model**:
  - `ANTHROPIC_API_KEY` - From console.anthropic.com

### Optional:
- `OPENAI_API_KEY` - For GPT models (optional)
- `OPENCLAW_MODEL` - Model selection (default: claude-sonnet-4-5)
- `OPENCLAW_THINKING` - Thinking level: low/medium/high (default: low)

---

## 📊 Platform Comparison

| Platform | Free Tier | Setup Time | Best For |
|----------|-----------|------------|----------|
| **Railway** | 500 hrs/month | ~2 min | Fastest setup |
| **Fly.io** | 3 VMs free | ~5 min | More control |
| **Render** | 750 hrs/month | ~3 min | Simplicity |

---

## 🆘 Troubleshooting

### Agent not responding?
1. Check logs on your platform
2. Verify environment variables are set
3. Ensure token has correct permissions
4. Restart the service

### "Out of memory" errors?
Increase memory allocation:
- Railway: Upgrade plan or adjust settings
- Fly.io: Edit `fly.toml` memory_mb
- Render: Upgrade to paid plan (1GB+)

### Need help?
- 📖 Docs: https://docs.openclaw.ai
- 💬 Discord: https://discord.gg/openclaw
- 🐛 Issues: https://github.com/openclaw/openclaw/issues

---

## 🎓 What's Next?

After deploying:
1. Message your bot on your chosen platform
2. Customize your agent's personality in `SOUL.md`
3. Add skills from the marketplace
4. Join the community!

Happy deploying! 🚀
