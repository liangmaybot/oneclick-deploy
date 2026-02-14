#!/bin/bash

# Validation Script for OneClick Deploy
# Checks that all deliverables are present and valid

echo "🔍 OpenClaw OneClick Deploy - Validation"
echo "========================================="
echo ""

PASSED=0
FAILED=0

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

check() {
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓${NC} $1"
        ((PASSED++))
    else
        echo -e "${RED}✗${NC} $1"
        ((FAILED++))
    fi
}

# Check core files exist
echo "📁 Checking core files..."
[ -f "install.sh" ]; check "install.sh exists"
[ -f "wizard.js" ]; check "wizard.js exists"
[ -f "docker-compose.yml" ]; check "docker-compose.yml exists"
echo ""

# Check documentation
echo "📚 Checking documentation..."
[ -f "README.md" ]; check "README.md exists"
[ -f "TROUBLESHOOTING.md" ]; check "TROUBLESHOOTING.md exists"
[ -f "TEST_RESULTS.md" ]; check "TEST_RESULTS.md exists"
[ -f "COMPLETION_SUMMARY.md" ]; check "COMPLETION_SUMMARY.md exists"
echo ""

# Check demos
echo "🎬 Checking demos..."
[ -f "demos/VIDEO_SCRIPT.md" ]; check "VIDEO_SCRIPT.md exists"
echo ""

# Check test results
echo "🧪 Checking test artifacts..."
[ -f "test-results/analysis.md" ]; check "analysis.md exists"
[ -f "test-results/wizard-test.js" ]; check "wizard-test.js exists"
echo ""

# Validate bash syntax
echo "🔍 Validating syntax..."
bash -n install.sh 2>/dev/null; check "install.sh syntax valid"
node --check wizard.js 2>/dev/null; check "wizard.js syntax valid"
node --check test-results/wizard-test.js 2>/dev/null; check "wizard-test.js syntax valid"
echo ""

# Validate YAML
echo "🐳 Validating Docker Compose..."
if command -v docker &> /dev/null; then
    docker-compose config > /dev/null 2>&1; check "docker-compose.yml valid"
else
    echo -e "${YELLOW}⚠${NC} Docker not available, skipping compose validation"
fi
echo ""

# Check file sizes (ensure they're not empty)
echo "📊 Checking file sizes..."
[ $(wc -c < "README.md") -gt 1000 ]; check "README.md has content (>1KB)"
[ $(wc -c < "TROUBLESHOOTING.md") -gt 1000 ]; check "TROUBLESHOOTING.md has content (>1KB)"
[ $(wc -c < "TEST_RESULTS.md") -gt 1000 ]; check "TEST_RESULTS.md has content (>1KB)"
echo ""

# Check for required sections in README
echo "📖 Checking README sections..."
grep -q "Quick Start" README.md; check "README has Quick Start section"
grep -q "Prerequisites" README.md; check "README has Prerequisites section"
grep -q "Troubleshooting" README.md; check "README has Troubleshooting link"
grep -q "docker-compose" README.md; check "README mentions Docker"
echo ""

# Check TROUBLESHOOTING has common issues
echo "🛠️ Checking TROUBLESHOOTING sections..."
grep -q "Port 18789" TROUBLESHOOTING.md; check "TROUBLESHOOTING covers port issues"
grep -q "Permission denied" TROUBLESHOOTING.md; check "TROUBLESHOOTING covers permissions"
grep -q "Telegram" TROUBLESHOOTING.md; check "TROUBLESHOOTING covers Telegram"
grep -q "Discord" TROUBLESHOOTING.md; check "TROUBLESHOOTING covers Discord"
echo ""

# Summary
echo "========================================="
echo -e "Results: ${GREEN}$PASSED passed${NC}, ${RED}$FAILED failed${NC}"
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}🎉 All checks passed! Ready for deployment.${NC}"
    exit 0
else
    echo -e "${RED}❌ Some checks failed. Please review.${NC}"
    exit 1
fi
