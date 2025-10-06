import { Client, GatewayIntentBits, Events } from 'discord.js';
import { validateConfig, botConfig } from './config/config';
import { MessageHandler } from './handlers/MessageHandler';
import { setupErrorHandling } from './utils/errorHandler';

class DiscordBot {
  private client: Client;
  private messageHandler: MessageHandler;

  constructor() {
    this.client = new Client({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
      ],
    });

    this.messageHandler = new MessageHandler();
    this.setupEventHandlers();
    setupErrorHandling();
  }

  private setupEventHandlers(): void {
    this.client.once(Events.ClientReady, (readyClient) => {
      console.log(`Bot is ready! Logged in as ${readyClient.user.tag}`);
    });

    this.client.on(Events.MessageCreate, async (message) => {
      try {
        await this.messageHandler.handleMessage(message);
      } catch (error) {
        console.error('Error handling message:', error);
      }
    });

    this.client.on(Events.InteractionCreate, async (interaction) => {
      // Handle slash commands here if needed in the future
      console.log('Interaction received:', interaction);
    });
  }

  public async start(): Promise<void> {
    try {
      validateConfig();
      await this.client.login(botConfig.token);
    } catch (error) {
      console.error('Failed to start bot:', error);
      process.exit(1);
    }
  }

  public getClient(): Client {
    return this.client;
  }
}

// Start the bot
const bot = new DiscordBot();
bot.start().catch((error) => {
  console.error('Unhandled error starting bot:', error);
  process.exit(1);
});