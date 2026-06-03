#!/bin/bash

# Nomic Research Synthesis CLI - Setup Script
# This script handles all configuration and installation

set -e

echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║  🧠 Nomic Research Synthesis CLI - Setup Wizard              ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Helper functions
print_status() {
    echo -e "${BLUE}ℹ${NC} $1"
}

print_success() {
    echo -e "${GREEN}✓${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

# Step 1: Check prerequisites
echo ""
echo "${BLUE}Step 1: Checking prerequisites...${NC}"
echo ""

if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi
print_success "Node.js $(node --version) found"

if ! command -v npm &> /dev/null; then
    print_error "npm is not installed"
    exit 1
fi
print_success "npm $(npm --version) found"

# Step 2: Create directories
echo ""
echo "${BLUE}Step 2: Creating directories...${NC}"
echo ""

mkdir -p data
print_success "Created data/ directory"

mkdir -p workspace/threads
print_success "Created workspace/threads directory"

mkdir -p workspace/reports
print_success "Created workspace/reports directory"

mkdir -p workspace/sessions
print_success "Created workspace/sessions directory"

# Step 3: Get Nomic API Key
echo ""
echo "${BLUE}Step 3: Configuration${NC}"
echo ""

if [ -f .env ]; then
    print_warning ".env file already exists"
    read -p "Do you want to reconfigure? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        print_status "Keeping existing .env configuration"
        SKIP_ENV=true
    fi
fi

if [ "$SKIP_ENV" != "true" ]; then
    echo ""
    echo "${YELLOW}Enter your Nomic AI API Key${NC}"
    echo "Get one from: https://atlas.nomic.ai/"
    echo ""
    read -s -p "Nomic API Key: " NOMIC_API_KEY
    echo ""
    
    if [ -z "$NOMIC_API_KEY" ]; then
        print_warning "No API key provided. You can add it later to .env"
        NOMIC_API_KEY="your_api_key_here"
    else
        print_success "API key saved"
    fi
    
    echo ""
    read -p "Enter log level (info/debug) [info]: " LOG_LEVEL
    LOG_LEVEL=${LOG_LEVEL:-info}
    
    read -p "Enable debug mode? (y/n) [n]: " DEBUG_MODE
    DEBUG=${DEBUG_MODE:-false}
    if [[ $DEBUG_MODE =~ ^[Yy]$ ]]; then
        DEBUG=true
    fi
    
    # Create .env file
    cat > .env << EOF
# Nomic AI Configuration
NOMIC_API_KEY=$NOMIC_API_KEY

# Data paths
DISSERTATIONS_PATH=./data/dissertations.json
TRANSLATIONS_PATH=./data/translations.json
EVENTS_PATH=./data/events.json

# Workspace
WORKSPACE_DIR=./workspace
SESSIONS_DIR=./workspace/sessions
THREADS_DIR=./workspace/threads
REPORTS_DIR=./workspace/reports

# Logging
LOG_LEVEL=$LOG_LEVEL
DEBUG=$DEBUG

# Application
APP_PORT=3000
MAX_RESULTS=50
BATCH_SIZE=100
EOF
    
    print_success ".env file created"
fi

# Step 4: Install dependencies
echo ""
echo "${BLUE}Step 4: Installing dependencies...${NC}"
echo ""
echo "This may take a few minutes..."
echo ""

# Increase npm timeout for slower connections
npm config set fetch-timeout 120000
npm config set fetch-retry-mintimeout 20000
npm config set fetch-retry-maxtimeout 120000

if npm install; then
    print_success "Dependencies installed"
else
    print_error "Failed to install dependencies"
    echo ""
    print_status "Troubleshooting tips:"
    echo "  1. Check your internet connection"
    echo "  2. Try: npm install --legacy-peer-deps"
    echo "  3. Clear npm cache: npm cache clean --force"
    echo ""
    exit 1
fi

# Step 5: Build project
echo ""
echo "${BLUE}Step 5: Building project...${NC}"
echo ""

if npm run build; then
    print_success "Project built successfully"
else
    print_error "Build failed"
    exit 1
fi

# Step 6: Create sample data file
echo ""
echo "${BLUE}Step 6: Creating sample data structure...${NC}"
echo ""

if [ ! -f data/dissertations.json ]; then
    cat > data/dissertations.json << 'EOF'
[
  {
    "id": "sample-1",
    "title": "Sample Dissertation",
    "author": "Sample Author",
    "year": 2024,
    "abstract": "This is a sample dissertation to get you started.",
    "keywords": ["sample", "research"],
    "content": "Add your dissertation content here."
  }
]
EOF
    print_success "Created sample dissertations.json"
fi

if [ ! -f data/translations.json ]; then
    cat > data/translations.json << 'EOF'
[
  {
    "id": "trans-1",
    "source_lang": "ko",
    "target_lang": "en",
    "source_text": "Sample Korean text",
    "target_text": "Sample English translation",
    "domain": "social_science"
  }
]
EOF
    print_success "Created sample translations.json"
fi

if [ ! -f data/events.json ]; then
    cat > data/events.json << 'EOF'
[]
EOF
    print_success "Created empty events.json"
fi

# Step 7: Summary
echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║  ${GREEN}✓ Setup Complete!${NC}                                          ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

echo "${GREEN}Next steps:${NC}"
echo ""
echo "1. Add your data files to the data/ directory:"
echo "   - data/dissertations.json"
echo "   - data/translations.json"
echo "   - data/events.json (optional)"
echo ""
echo "2. Start the CLI:"
echo "   ${BLUE}npm run dev${NC}"
echo ""
echo "3. Once running, type ${BLUE}/${NC} to open the command menu"
echo ""
echo "Documentation:"
echo "   - README.md - Overview and features"
echo "   - .env - Configuration file"
echo ""
echo "${YELLOW}Quick Commands:${NC}"
echo "   npm run dev      - Run in development mode"
echo "   npm run build    - Recompile TypeScript"
echo "   npm start        - Run compiled version"
echo ""

read -p "Start the CLI now? (y/n) [n]: " START_CLI
if [[ $START_CLI =~ ^[Yy]$ ]]; then
    echo ""
    print_status "Starting CLI..."
    npm run dev
else
    print_success "Setup complete! Run 'npm run dev' when ready."
fi

echo ""
