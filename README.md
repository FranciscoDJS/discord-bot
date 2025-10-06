# Discord Bot

A TypeScript Discord bot that responds to messages containing "5" or "Cinco" with "Por el culo te la hinco".

## Features

- **Message Response**: Automatically responds to messages containing "5" or "Cinco" (case-insensitive)
- **Image Responses**: Send GIFs and images along with text responses
- **Misspelling Detection**: Catches 47+ variations of misspelled "cinco"
- **Bot Filtering**: Ignores messages from other bots
- **Duplicate Prevention**: Only responds once per triggering message
- **Error Handling**: Comprehensive error handling to prevent crashes
- **Extensible Architecture**: Modular structure for easy feature additions
- **TypeScript**: Full TypeScript support with type safety
- **Development Tools**: Hot reload, linting, and formatting

## Image Responses

The bot can send images along with text responses! Here's how it works:

### Current Image Responses

- **Correct spelling** (`5`, `cinco`): Text + `cinco-correcto.gif`
- **Misspelled** (47+ variations): Text + `aprende-escribir.gif`
- **Afedo** (`afedo`, `Afedo`, `AFEDO`): Text + `afedo.gif`

### Adding Your Own Images

You can use either **local files** or **direct URLs**:

#### Option 1: Direct URLs (Recommended)
Use any image URL directly in the configuration:
```typescript
imagePath: 'https://your-image-url.gif'
```

#### Option 2: Local Files
1. **Add image files** to `assets/images/`:
   - `cinco-correcto.gif` - for correct spellings
   - `aprende-escribir.gif` - for misspellings

2. **Supported formats**: GIF, PNG, JPG, JPEG, WebP
3. **Size limit**: 8MB per file (Discord's limit)

#### Finding Images
- [GIPHY](https://giphy.com) - Copy direct GIF links
- [Tenor](https://tenor.com) - Copy direct GIF links
- [Reddit](https://reddit.com/r/gifs) - Download and host yourself

### Customizing Image Responses

Edit `src/config/responses.ts` to change which images are sent:

```typescript
correctCinco: {
  triggers: ['5', 'cinco'],
  response: 'Por el culo te la hinco',
  imagePath: 'assets/images/your-image.gif' // Change this path
}
```

## Project Structure

```
discord-bot/
├── src/
│   ├── commands/          # Slash commands
│   ├── events/           # Discord event handlers
│   ├── handlers/         # Message and interaction handlers
│   ├── utils/           # Utility functions and helpers
│   ├── types/           # TypeScript type definitions
│   ├── config/          # Configuration management
│   └── index.ts         # Main entry point
├── config/              # Configuration files
├── scripts/            # Build and deployment scripts
├── .env.example        # Environment variables template
├── package.json        # Dependencies and scripts
├── tsconfig.json      # TypeScript configuration
└── README.md          # This file
```

## Prerequisites

- Node.js 18.0.0 or higher
- A Discord Bot Token (from [Discord Developer Portal](https://discord.com/developers/applications))

## Setup

1. **Clone and Install Dependencies**
   ```bash
   cd discord-bot
   npm install
   ```

2. **Environment Configuration**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your Discord bot token:
   ```
   DISCORD_TOKEN=your_discord_bot_token_here
   ```

3. **Build the Project**
   ```bash
   npm run build
   ```

4. **Run in Development Mode**
   ```bash
   npm run dev
   ```

5. **Run in Production Mode**
   ```bash
   npm start
   ```

## Development Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm run start` - Run the compiled bot
- `npm run dev` - Run in development mode with ts-node
- `npm run dev:watch` - Run with nodemon for hot reload
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors automatically
- `npm run format` - Format code with Prettier
- `npm run clean` - Remove build directory

## Bot Configuration

The bot can be configured through environment variables:

- `DISCORD_TOKEN` - Your Discord bot token (required)
- `BOT_PREFIX` - Command prefix (default: !)
- `BOT_NAME` - Bot name (default: DiscordBot)
- `NODE_ENV` - Environment (development/production)
- `LOG_LEVEL` - Logging level (error/warn/info/debug)

## Discord Bot Setup

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Go to the "Bot" section
4. Copy the bot token
5. Add the token to your `.env` file
6. Enable the following bot permissions:
   - Send Messages
   - Read Messages
   - Read Message History

## Adding New Features

### Commands
Create new slash commands in `src/commands/`

### Events
Add event handlers in `src/events/`

### Message Handlers
Extend the `MessageHandler` class in `src/handlers/MessageHandler.ts`

### Utilities
Add utility functions in `src/utils/`

## Deployment

Your bot needs to run 24/7 on a hosting service to respond to messages even when your computer is off. Here are several deployment options:

### 🚀 Quick Deploy Options (Easiest)

#### Option 1: Railway (Recommended - Free tier available)

1. **Sign up** at [Railway.app](https://railway.app)
2. **Connect GitHub**: Link your GitHub repository
3. **Add Environment Variables**:
   - `DISCORD_TOKEN` = your bot token
   - `NODE_ENV` = production
4. **Deploy**: Railway auto-deploys on every push
5. **Free tier**: 512MB RAM, enough for most Discord bots

#### Option 2: Render (Free tier available)

1. **Sign up** at [Render.com](https://render.com)
2. **Create Web Service** from your GitHub repo
3. **Configure**:
   - Runtime: Node.js
   - Build Command: `npm run build`
   - Start Command: `npm start`
4. **Add Environment Variables**:
   - `DISCORD_TOKEN` = your bot token
   - `NODE_ENV` = production
5. **Deploy**: Free tier includes 750 hours/month

#### Option 3: Heroku

1. **Install Heroku CLI** and login:
   ```bash
   npm install -g heroku
   heroku login
   ```

2. **Create Heroku app**:
   ```bash
   heroku create your-bot-name
   ```

3. **Set environment variables**:
   ```bash
   heroku config:set DISCORD_TOKEN=your_token_here
   heroku config:set NODE_ENV=production
   ```

4. **Deploy**:
   ```bash
   git push heroku main
   ```

### 🖥️ VPS/Cloud Server Options

#### DigitalOcean Droplet

1. **Create Droplet** (Ubuntu 22.04, $6/month)
2. **Connect via SSH** and install Node.js:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Clone your repository**:
   ```bash
   git clone https://github.com/yourusername/discord-bot.git
   cd discord-bot
   npm install
   ```

4. **Create .env file** with your bot token
5. **Build and run**:
   ```bash
   npm run build
   npm start
   ```

6. **Keep it running** with PM2:
   ```bash
   npm install -g pm2
   pm2 start dist/index.js --name "discord-bot"
   pm2 startup
   pm2 save
   ```

#### AWS EC2 / Google Cloud / Azure

Similar to DigitalOcean - create a VM, install Node.js, clone repo, and run with PM2.

### 🔄 Updating Your Deployed Bot

#### For Git-based deployments (Railway, Render, Heroku):

1. **Make changes** to your code locally
2. **Test locally**:
   ```bash
   npm run dev
   ```
3. **Commit and push**:
   ```bash
   git add .
   git commit -m "Add new features"
   git push origin main
   ```
4. **Auto-deploy**: Your hosting service will automatically update

#### For VPS deployments:

1. **SSH into your server**
2. **Pull latest changes**:
   ```bash
   cd discord-bot
   git pull origin main
   npm install
   npm run build
   pm2 restart discord-bot
   ```

### 📊 Monitoring Your Bot

#### Check if bot is online:
- Look for the bot's status in Discord (green dot = online)
- Check hosting service logs for errors

#### View logs:
- **Railway/Render**: Dashboard → Logs
- **Heroku**: `heroku logs --tail -a your-app-name`
- **VPS with PM2**: `pm2 logs discord-bot`

### 🛠️ Troubleshooting Deployment

#### Bot not responding after deployment:
1. **Check environment variables** are set correctly
2. **Verify bot token** is valid
3. **Check logs** for error messages
4. **Ensure bot permissions** in Discord Developer Portal

#### Memory issues:
- Free tiers have RAM limits (usually 512MB-1GB)
- If you get memory errors, consider upgrading or optimizing code

#### Connection issues:
- Make sure your hosting service allows outbound connections
- Discord bots need stable internet connection

### 💰 Cost Comparison

| Service | Free Tier | Paid Plan | Best For |
|---------|-----------|-----------|----------|
| Railway | 512MB RAM | $5/month | Simple deployments |
| Render | 750hrs/month | $7/month | Web services |
| Heroku | None | $7/month | Enterprise features |
| DigitalOcean | None | $6/month | Full control |
| AWS EC2 | None | $3.50/month | Scalability |

### 🔐 Security Best Practices

1. **Never commit** `.env` files to Git
2. **Use environment variables** for sensitive data
3. **Keep dependencies updated**: `npm audit` regularly
4. **Monitor bot permissions** in Discord
5. **Use HTTPS** for any web endpoints (if added later)

## Troubleshooting

### Bot doesn't respond
- Check if the bot token is correct
- Ensure the bot has proper permissions in the server
- Check the console for error messages

### TypeScript errors
- Run `npm run build` to check for compilation errors
- Use `npm run lint` to check code quality

### Permission errors
- Make sure the bot has "Message Content Intent" enabled in Discord Developer Portal
- Check bot permissions in your Discord server

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License - see LICENSE file for details