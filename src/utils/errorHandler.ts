import { botConfig } from '../config/config';

export function setupErrorHandling(): void {
  // Handle uncaught exceptions
  process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
    if (botConfig.environment === 'production') {
      process.exit(1);
    }
  });

  // Handle unhandled promise rejections
  process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    if (botConfig.environment === 'production') {
      process.exit(1);
    }
  });

  // Handle warnings
  process.on('warning', (warning) => {
    console.warn('Warning:', warning);
  });

  // Graceful shutdown
  process.on('SIGINT', () => {
    console.log('Received SIGINT. Gracefully shutting down...');
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    console.log('Received SIGTERM. Gracefully shutting down...');
    process.exit(0);
  });
}

export function logError(error: Error, context?: string): void {
  const timestamp = new Date().toISOString();
  const errorMessage = context ? `[${context}] ${error.message}` : error.message;
  console.error(`[${timestamp}] ERROR: ${errorMessage}`);
  console.error(error.stack);
}

export function logInfo(message: string): void {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] INFO: ${message}`);
}