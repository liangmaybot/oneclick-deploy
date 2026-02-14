#!/bin/bash
set -e

# OpenClaw One-Line Installer
# Makes setting up OpenClaw as easy as pie 🥧

echo "🦅 Welcome to OpenClaw Installer!"
echo "=================================="
echo ""

# Colors for pretty output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Detect OS
detect_os() {
    if [[ "$OSTYPE" == "darwin"* ]]; then
        OS="macos"
    elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
        OS="linux"
    elif [[ "$OSTYPE" == "msys" ]] || [[ "$OSTYPE" == "cygwin" ]]; then
        OS="windows"
    else
        echo -e "${RED}❌ Unsupported OS: $OSTYPE${NC}"
        exit 1
    fi
    echo -e "${GREEN}✓${NC} Detected OS: $OS"
}

# Check Node.js version
check_node() {
    echo ""
    echo "Checking Node.js..."
    
    if ! command -v node &> /dev/null; then
        echo -e "${YELLOW}⚠${NC}  Node.js not found. Installing..."
        install_node
    else
        NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
        if [ "$NODE_VERSION" -lt 22 ]; then
            echo -e "${YELLOW}⚠${NC}  Node.js version too old ($NODE_VERSION). Need 22+. Upgrading..."
            install_node
        else
            echo -e "${GREEN}✓${NC} Node.js $(node -v) installed"
        fi
    fi
}

# Install Node.js
install_node() {
    if [ "$OS" == "macos" ]; then
        if command -v brew &> /dev/null; then
            brew install node@22
        else
            echo -e "${YELLOW}Installing Homebrew first...${NC}"
            /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
            brew install node@22
        fi
    elif [ "$OS" == "linux" ]; then
        # Use NodeSource for latest Node.js
        curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
        sudo apt-get install -y nodejs
    elif [ "$OS" == "windows" ]; then
        echo -e "${YELLOW}Please install Node.js 22+ from https://nodejs.org/${NC}"
        exit 1
    fi
    echo -e "${GREEN}✓${NC} Node.js installed successfully"
}

# Install OpenClaw
install_openclaw() {
    echo ""
    echo "Installing OpenClaw..."
    
    if npm install -g openclaw; then
        echo -e "${GREEN}✓${NC} OpenClaw installed successfully"
    else
        echo -e "${RED}❌ Failed to install OpenClaw${NC}"
        echo "Try running with sudo: sudo bash -c \"\$(curl -sSL https://get.openclaw.ai)\""
        exit 1
    fi
}

# Run onboarding
run_onboard() {
    echo ""
    echo "Setting up OpenClaw daemon..."
    
    if openclaw onboard --install-daemon; then
        echo -e "${GREEN}✓${NC} Daemon setup complete"
    else
        echo -e "${YELLOW}⚠${NC}  Daemon setup had issues, but continuing..."
    fi
}

# Start gateway
start_gateway() {
    echo ""
    echo "Starting OpenClaw Gateway..."
    
    if openclaw gateway start; then
        echo -e "${GREEN}✓${NC} Gateway started successfully"
    else
        echo -e "${YELLOW}⚠${NC}  Gateway already running or needs manual start"
    fi
}

# Run wizard
run_wizard() {
    echo ""
    echo "Would you like to run the interactive setup wizard? (recommended)"
    read -p "Run wizard? [Y/n]: " -n 1 -r
    echo ""
    
    if [[ $REPLY =~ ^[Yy]$ ]] || [[ -z $REPLY ]]; then
        if [ -f "$(dirname "$0")/wizard.js" ]; then
            node "$(dirname "$0")/wizard.js"
        else
            # Download wizard if not present
            curl -sSL https://raw.githubusercontent.com/openclaw/oneclick-deploy/main/wizard.js > /tmp/openclaw-wizard.js
            node /tmp/openclaw-wizard.js
        fi
    fi
}

# Main installation flow
main() {
    detect_os
    check_node
    install_openclaw
    run_onboard
    start_gateway
    run_wizard
    
    echo ""
    echo "=================================="
    echo -e "${GREEN}🎉 OpenClaw is ready!${NC}"
    echo ""
    echo "Next steps:"
    echo "  1. Run: openclaw status"
    echo "  2. Configure your messaging channel"
    echo "  3. Start chatting with your AI agent!"
    echo ""
    echo "Need help? Visit: https://docs.openclaw.ai"
    echo "=================================="
}

main
