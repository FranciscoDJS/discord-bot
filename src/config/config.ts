import { config } from 'dotenv';

// Load environment variables
config();

export interface BotConfig {
  token: string;
  prefix: string;
  name: string;
  environment: 'development' | 'production';
  logLevel: string;
}

export const botConfig: BotConfig = {
  token: process.env.DISCORD_TOKEN || '',
  prefix: process.env.BOT_PREFIX || '!',
  name: process.env.BOT_NAME || 'DiscordBot',
  environment: (process.env.NODE_ENV as 'development' | 'production') || 'development',
  logLevel: process.env.LOG_LEVEL || 'info',
};

// Validate required configuration
export function validateConfig(): void {
  const requiredEnvVars = ['DISCORD_TOKEN'];

  for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
      throw new Error(`Missing required environment variable: ${envVar}`);
    }
  }

  if (!botConfig.token) {
    throw new Error('DISCORD_TOKEN is required but not provided');
  }
}