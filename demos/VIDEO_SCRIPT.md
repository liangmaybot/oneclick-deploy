# 🎬 OpenClaw Install Walkthrough - Video Script

**Target Duration:** 3-5 minutes  
**Target Audience:** Non-technical users (grandma-level)  
**Recording Tools:** QuickTime (macOS), OBS Studio (all platforms), or SimpleScreenRecorder (Linux)

---

## 🎯 Video Goals

1. Show how easy installation is (build confidence)
2. Demonstrate all three methods (give options)
3. Show actual bot responding (proof it works)
4. Keep it short and engaging (attention span!)

---

## 🎥 Pre-Recording Checklist

### Preparation
- [ ] Fresh VM or Docker container ready (Ubuntu preferred for credibility)
- [ ] Clean terminal (no clutter in background)
- [ ] Font size: 16pt+ (readable on mobile)
- [ ] Telegram app open and ready
- [ ] BotFather token ready (test token, will revoke after)
- [ ] Anthropic API key ready (test key)
- [ ] Screen resolution: 1920x1080 or 1280x720
- [ ] Remove sensitive info from environment

### Recording Settings
- [ ] 30 FPS minimum
- [ ] Clear audio (use good mic or voiceover later)
- [ ] No background noise
- [ ] Cursor visible and large
- [ ] Terminal colors high contrast

### Test Run
- [ ] Practice the flow once
- [ ] Time yourself (should be 3-5 min max)
- [ ] Check all commands work
- [ ] Verify bot responds

---

## 📝 Script

### INTRO (0:00 - 0:20)

**[Screen: OpenClaw logo or terminal with prompt]**

> **Voiceover:**
> "Hi! In this video, I'll show you how to install OpenClaw - an AI agent for Telegram, Discord, and WhatsApp - in under 5 minutes. No coding experience needed. Let's get started!"

**[Show timer in corner: 00:00]**

---

### PART 1: One-Line Install (0:20 - 2:00)

**[Screen: Fresh Ubuntu terminal or macOS terminal]**

> **Voiceover:**
> "First, let's try the easiest method - a one-line install. I'm starting from a completely fresh Ubuntu system."

**[Type slowly, clearly visible:]**
```bash
bash <(curl -sSL https://get.openclaw.ai)
```

**[Press Enter, let it run]**

> **Voiceover while it installs:**
> "The script automatically checks if you have Node.js, installs OpenClaw, and runs the setup wizard. Let's wait about 30 seconds..."

**[Show installation progress]**

- ✓ Detected OS: Linux
- ✓ Node.js v22.x.x installed
- ✓ OpenClaw installed successfully
- ✓ Daemon setup complete

**[Wizard appears]**

> **Voiceover:**
> "Great! Now the interactive wizard starts. Let's choose Telegram since it's the easiest."

**[Select option 1 for Telegram]**

---

### PART 2: Setup Wizard (2:00 - 3:30)

**[Screen: Wizard shows Telegram setup instructions]**

> **Voiceover:**
> "The wizard shows exactly what to do. I already created a bot with BotFather, so I'll paste my token here."

**[Switch to Telegram app briefly - split screen or picture-in-picture]**
- Show BotFather conversation
- Show the token (blur it!)
- Copy token

**[Back to terminal]**
**[Paste token]**

```
Paste your token here: 123456789:ABCdef-BLURRED_____________
✓ Token format validated!
```

> **Voiceover:**
> "Nice! It validates the format instantly. Now it's creating the config files..."

**[Show wizard progress]**

- Testing connection...
- ✓ Token format looks good!
- ✓ Created config directory: /home/user/.openclaw
- ✓ Saved config to: /home/user/.openclaw/openclaw.json
- ✓ Saved token to .env

**[Gateway start prompt]**

```
Start the gateway now? (Y/n): Y
```

**[Press Y]**

```
Starting gateway...
✓ Gateway started!
✨ Happy chatting!
```

> **Voiceover:**
> "And we're done! That took less than 2 minutes. Let's test it!"

---

### PART 3: First Message (3:30 - 4:00)

**[Screen: Split screen - Terminal on left, Telegram on right]**

> **Voiceover:**
> "Now I'll send a message to my bot in Telegram."

**[In Telegram:]**
- Open bot chat
- Send: `/start`
- Bot responds: "Hello! I'm your OpenClaw agent..."

**[Send another message:]**
- User: "What's the weather like?"
- Bot: *[Responds with weather]*

**[Terminal shows logs in real-time]**

> **Voiceover:**
> "Perfect! The agent is responding. You can see the logs in the terminal showing every interaction."

---

### PART 4: Quick Alternative Methods (4:00 - 4:40)

**[Screen: New terminal or clear screen]**

> **Voiceover:**
> "Let me quickly show the other two methods. If you already have Node.js, you can run just the wizard:"

**[Type:]**
```bash
npx openclaw-wizard
```

> **Voiceover:**
> "Or, if you prefer Docker, it's just three commands:"

**[Show on screen as text overlay or type:]**
```bash
git clone https://github.com/openclaw/oneclick-deploy.git
cd oneclick-deploy
cp .env.example .env
# Add your tokens to .env
docker-compose up -d
```

> **Voiceover:**
> "The Docker method is great for cloud deployments and takes about 60 seconds after you add your tokens."

---

### OUTRO (4:40 - 5:00)

**[Screen: Show openclaw status command]**

```bash
$ openclaw status

Gateway Status: ✅ Running
Port: 18789
Uptime: 2 minutes
Channels: Telegram (connected)
Model: anthropic/claude-sonnet-4-5
```

> **Voiceover:**
> "And that's it! You now have a fully functional AI agent running. Check the description for links to documentation, troubleshooting, and our Discord community. Thanks for watching!"

**[Screen: Show URLs]**
- 📖 Docs: docs.openclaw.ai
- 🐛 Issues: github.com/openclaw/oneclick-deploy
- 💬 Discord: discord.gg/openclaw
- 🦅 Website: openclaw.ai

**[Fade to OpenClaw logo]**

---

## 🎬 Post-Production

### Editing Checklist
- [ ] Add intro graphics (0-5 seconds)
- [ ] Add timer/progress bar
- [ ] Blur/redact all tokens and keys
- [ ] Add captions for accessibility
- [ ] Add background music (low volume, non-distracting)
- [ ] Add chapter markers:
  - 0:20 - One-Line Install
  - 2:00 - Setup Wizard
  - 3:30 - First Message
  - 4:00 - Alternative Methods
- [ ] Color correct terminal (ensure readability)
- [ ] Speed up slow parts (2x for installs)
- [ ] Add transitions between sections
- [ ] Export at 1080p, 30fps minimum

### YouTube Upload Settings
- **Title:** "Install OpenClaw AI Agent in 5 Minutes - Telegram, Discord, WhatsApp"
- **Description:**
```
🦅 OpenClaw is the easiest way to run your own AI agent across multiple platforms.

⏱️ Timestamps:
0:00 - Introduction
0:20 - One-Line Install
2:00 - Setup Wizard
3:30 - First Message
4:00 - Alternative Methods (Docker, NPX)
4:40 - Conclusion

🔗 Links:
📦 Install: https://get.openclaw.ai
📖 Documentation: https://docs.openclaw.ai
🐛 GitHub: https://github.com/openclaw/oneclick-deploy
💬 Discord: https://discord.gg/openclaw
🛠️ Troubleshooting: [link to TROUBLESHOOTING.md]

🏷️ What is OpenClaw?
OpenClaw is a multi-channel AI gateway that connects Claude, GPT, and other models to messaging platforms. No server management, no complicated setup - just one command and you're chatting with AI.

✨ Features:
- One-line installation
- Multi-platform (Telegram, Discord, WhatsApp)
- Docker support
- Open source
- Self-hosted (your data, your control)

💡 Perfect for:
- Personal AI assistants
- Team collaboration bots
- Customer support automation
- Learning about AI development

👋 Questions? Join our Discord or comment below!

#OpenClaw #AI #Chatbot #Telegram #Discord #Tutorial #OpenSource
```

- **Tags:** openclaw, ai agent, chatbot, telegram bot, discord bot, whatsapp bot, ai tutorial, self-hosted ai, claude, gpt, installation guide, docker, node.js
- **Thumbnail:** Screenshot of terminal with "✅ OpenClaw is ready!" + OpenClaw logo
- **Playlist:** "OpenClaw Tutorials"
- **End screen:** Link to docs and GitHub

---

## 🎥 B-Roll Ideas (Optional)

If you want to make it more engaging:

1. **Code editor showing config files** (quick 2-second clips)
2. **Different messaging apps side-by-side** (Telegram, Discord, WhatsApp)
3. **Agent responding to various questions** (weather, jokes, facts)
4. **Dashboard UI** (if OpenClaw has one)
5. **Terminal animations** (use asciinema for smooth playback)

---

## 📱 Vertical Video Version (TikTok/Shorts)

**Duration:** 60 seconds max

### Quick Script:
1. **(0-5s)** "Install an AI agent in 60 seconds"
2. **(5-15s)** Show one-line command running
3. **(15-30s)** Fast-forward through wizard
4. **(30-45s)** Show bot responding in Telegram
5. **(45-60s)** "That's it! Link in bio"

**Format:** 9:16 aspect ratio, large text overlays, fast cuts

---

## 🎤 Audio Tips

### Voiceover Recording
- Use a quiet room
- Record in segments (easier to re-do)
- Speak slowly and clearly
- Sound enthusiastic but not overly so
- Pause between sections (easier editing)
- Use a pop filter if possible

### Background Music
- Royalty-free only (YouTube Audio Library)
- Keep volume low (-20dB to -30dB)
- Upbeat but not distracting
- Fade out during important audio
- Suggested tracks:
  - "Inspiring Technology" type tracks
  - Lo-fi beats
  - Minimal electronic

---

## 🚨 Common Recording Mistakes to Avoid

1. ❌ **Too fast** - Slow down typing, let viewers follow
2. ❌ **Tiny font** - Use 16pt+ terminal font
3. ❌ **No sound** - Add voiceover or captions
4. ❌ **Exposed tokens** - Always blur/redact
5. ❌ **Too long** - Keep under 5 minutes (attention span!)
6. ❌ **No call-to-action** - Tell viewers where to go next
7. ❌ **Shaky camera** - Use screen recording, not phone camera
8. ❌ **Poor contrast** - Use high-contrast terminal theme
9. ❌ **Unscripted rambling** - Plan what you'll say
10. ❌ **No test run** - Always practice first

---

## ✅ Final Checklist Before Publishing

- [ ] All tokens/keys redacted
- [ ] Video is 1080p minimum
- [ ] Audio is clear
- [ ] Captions added
- [ ] Links in description work
- [ ] Thumbnail is eye-catching
- [ ] Tags are relevant
- [ ] Video is under 5 minutes
- [ ] End screen added
- [ ] Shared in OpenClaw Discord for feedback
- [ ] Posted on social media
- [ ] Added to README.md

---

## 📊 Success Metrics

Track these after publishing:
- Views in first 24 hours
- Average watch time (aim for >60%)
- Click-through rate on links
- Comments/questions
- GitHub stars/installs increase

---

**Good luck with the recording! 🎬**

If you need help or want feedback, share a draft in the OpenClaw Discord #content channel.
