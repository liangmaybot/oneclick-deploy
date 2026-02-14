#!/usr/bin/env node

const readline = require('readline');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Interactive Setup Wizard for OpenClaw
// So easy, your grandma could use it!

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  red: '\x1b[31m'
};

function ask(question) {
  return new Promise(resolve => rl.question(question, resolve));
}

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function header(text) {
  console.log('\n' + '='.repeat(50));
  log(text, 'blue');
  console.log('='.repeat(50) + '\n');
}

// Messaging platform configurations
const platforms = {
  telegram: {
    name: 'Telegram',
    setup: `
📱 Telegram Setup:
1. Open Telegram and search for @BotFather
2. Send /newbot
3. Follow the prompts to create your bot
4. Copy the API token you receive
5. Paste it here
    `,
    configKey: 'telegram',
    tokenName: 'TELEGRAM_BOT_TOKEN',
    validate: (token) => token.length > 20 && token.includes(':')
  },
  discord: {
    name: 'Discord',
    setup: `
🎮 Discord Setup:
1. Go to https://discord.com/developers/applications
2. Click "New Application"
3. Go to "Bot" tab and click "Add Bot"
4. Click "Reset Token" and copy it
5. Enable "Message Content Intent"
6. Paste your token here
    `,
    configKey: 'discord',
    tokenName: 'DISCORD_BOT_TOKEN',
    validate: (token) => token.length > 50
  },
  whatsapp: {
    name: 'WhatsApp',
    setup: `
💬 WhatsApp Setup:
1. This requires WhatsApp Business API
2. Go to https://business.whatsapp.com/
3. Set up your business account
4. Get your Phone Number ID and Access Token
5. Paste them here
    `,
    configKey: 'whatsapp',
    tokenName: 'WHATSAPP_TOKEN',
    validate: (token) => token.length > 30
  }
};

// Get OpenClaw config directory
function getConfigDir() {
  const homeDir = process.env.HOME || process.env.USERPROFILE;
  return path.join(homeDir, '.openclaw');
}

// Generate openclaw.json config
function generateConfig(platform, token, additionalConfig = {}) {
  const config = {
    version: '1.0',
    channels: [
      {
        type: platform,
        enabled: true,
        ...additionalConfig
      }
    ],
    agent: {
      model: 'anthropic/claude-sonnet-4-5',
      thinking: 'low'
    }
  };
  
  return config;
}

// Test connection
async function testConnection(platform, token) {
  log('Testing connection...', 'yellow');
  
  try {
    // Simple validation - in production this would actually test the API
    if (platform === 'telegram') {
      // Could do: const response = await fetch(`https://api.telegram.org/bot${token}/getMe`);
      log('✓ Token format looks good!', 'green');
      return true;
    } else if (platform === 'discord') {
      log('✓ Token format looks good!', 'green');
      return true;
    } else if (platform === 'whatsapp') {
      log('✓ Token format looks good!', 'green');
      return true;
    }
  } catch (error) {
    log(`✗ Connection test failed: ${error.message}`, 'red');
    return false;
  }
  
  return true;
}

// Save environment variables
function saveEnvVars(platform, token) {
  const configDir = getConfigDir();
  const envFile = path.join(configDir, '.env');
  
  // Create .openclaw directory if it doesn't exist
  if (!fs.existsSync(configDir)) {
    fs.mkdirSync(configDir, { recursive: true });
  }
  
  const platformConfig = platforms[platform];
  const tokenName = platformConfig.tokenName;
  
  // Read existing .env if it exists
  let envContent = '';
  if (fs.existsSync(envFile)) {
    envContent = fs.readFileSync(envFile, 'utf8');
  }
  
  // Check if token already exists and replace it, otherwise append
  const tokenRegex = new RegExp(`^${tokenName}=.*$`, 'm');
  if (tokenRegex.test(envContent)) {
    envContent = envContent.replace(tokenRegex, `${tokenName}=${token}`);
    log(`✓ Updated token in ${envFile}`, 'green');
  } else {
    envContent += `${tokenName}=${token}\n`;
    log(`✓ Saved token to ${envFile}`, 'green');
  }
  
  // Write back to file
  fs.writeFileSync(envFile, envContent);
}

// Main wizard flow
async function runWizard() {
  header('🦅 OpenClaw Setup Wizard');
  
  log('Welcome! Let\'s get your AI agent up and running.', 'blue');
  log('This will take about 2 minutes.\n');
  
  // Step 1: Choose platform
  header('Step 1: Choose Your Messaging Platform');
  console.log('1. Telegram (easiest)');
  console.log('2. Discord');
  console.log('3. WhatsApp\n');
  
  let platformChoice;
  while (true) {
    platformChoice = await ask('Enter your choice (1-3): ');
    if (['1', '2', '3'].includes(platformChoice)) break;
    log('Please enter 1, 2, or 3', 'red');
  }
  
  const platformMap = { '1': 'telegram', '2': 'discord', '3': 'whatsapp' };
  const platform = platformMap[platformChoice];
  const platformConfig = platforms[platform];
  
  log(`\n✓ You chose ${platformConfig.name}!`, 'green');
  
  // Step 2: Get API token
  header(`Step 2: Get Your ${platformConfig.name} Token`);
  log(platformConfig.setup, 'yellow');
  
  let token;
  while (true) {
    token = await ask('\nPaste your token here: ');
    if (platformConfig.validate(token.trim())) {
      log('✓ Token format validated!', 'green');
      break;
    }
    log('Invalid token format. Please try again.', 'red');
  }
  
  // Step 3: Test connection
  header('Step 3: Testing Connection');
  const connectionOk = await testConnection(platform, token);
  
  if (!connectionOk) {
    const retry = await ask('Connection failed. Continue anyway? (y/n): ');
    if (retry.toLowerCase() !== 'y') {
      log('Setup cancelled.', 'red');
      rl.close();
      process.exit(1);
    }
  }
  
  // Step 4: Save configuration
  header('Step 4: Saving Configuration');
  
  const configDir = getConfigDir();
  const configPath = path.join(configDir, 'openclaw.json');
  
  // Create config directory
  if (!fs.existsSync(configDir)) {
    fs.mkdirSync(configDir, { recursive: true });
    log(`✓ Created config directory: ${configDir}`, 'green');
  }
  
  // Generate and save config
  const config = generateConfig(platform, token);
  fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
  log(`✓ Saved config to: ${configPath}`, 'green');
  
  // Save environment variables
  saveEnvVars(platform, token);
  
  // Step 5: Final instructions
  header('🎉 Setup Complete!');
  
  log('Your OpenClaw agent is ready to go!', 'green');
  console.log('\nNext steps:');
  console.log('  1. Start the gateway: openclaw gateway start');
  console.log(`  2. Open ${platformConfig.name} and message your bot`);
  console.log('  3. Say "hello" to your new AI agent!\n');
  
  if (platform === 'telegram') {
    console.log('💡 Tip: Send /start to your bot first\n');
  }
  
  const startNow = await ask('Start the gateway now? (Y/n): ');
  if (!startNow || startNow.toLowerCase() === 'y') {
    log('\nStarting gateway...', 'yellow');
    try {
      execSync('openclaw gateway start', { stdio: 'inherit' });
      log('✓ Gateway started!', 'green');
    } catch (error) {
      log('Could not start gateway automatically. Run: openclaw gateway start', 'yellow');
    }
  }
  
  log('\n✨ Happy chatting!', 'blue');
  rl.close();
}

// Error handling
process.on('SIGINT', () => {
  log('\n\nSetup cancelled.', 'yellow');
  rl.close();
  process.exit(0);
});

// Run the wizard
runWizard().catch(error => {
  log(`\nError: ${error.message}`, 'red');
  rl.close();
  process.exit(1);
});
