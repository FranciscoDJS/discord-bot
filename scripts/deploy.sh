#!/bin/bash

# Discord Bot Deployment Script
# Usage: ./scripts/deploy.sh [environment]

set -e

ENVIRONMENT=${1:-production}
PROJECT_NAME="discord-bot"

echo "🚀 Starting deployment for $PROJECT_NAME to $ENVIRONMENT environment..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm ci --production=false

# Run linting
echo "🔍 Running linter..."
npm run lint

# Build the project
echo "🔨 Building project..."
npm run build

# Run tests if they exist
if [ -f "src/**/*.test.ts" ]; then
    echo "🧪 Running tests..."
    npm test
fi

# Create deployment package
echo "📦 Creating deployment package..."
DEPLOY_DIR="deploy"
mkdir -p $DEPLOY_DIR

# Copy necessary files
cp -r dist/ $DEPLOY_DIR/
cp package.json $DEPLOY_DIR/
cp .env.$ENVIRONMENT $DEPLOY_DIR/.env 2>/dev/null || echo "⚠️  Warning: .env.$ENVIRONMENT not found"

# Create startup script
cat > $DEPLOY_DIR/start.sh << 'EOF'
#!/bin/bash
cd "$(dirname "$0")"
npm start
EOF

chmod +x $DEPLOY_DIR/start.sh

echo "✅ Deployment package created in $DEPLOY_DIR/"
echo "📋 To deploy:"
echo "   1. Copy the $DEPLOY_DIR/ folder to your server"
echo "   2. Run: cd $DEPLOY_DIR && ./start.sh"
echo ""
echo "🎉 Deployment completed successfully!"