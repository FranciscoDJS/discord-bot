import { Message, AttachmentBuilder } from 'discord.js';
import { findMatchingResponse } from '../config/responses';
import * as fs from 'fs';
import * as path from 'path';

export class MessageHandler {
  private respondedMessages: Set<string> = new Set();

  public async handleMessage(message: Message): Promise<void> {
    // Ignore messages from bots
    if (message.author.bot) {
      return;
    }

    // Find matching response configuration
    const matchingResponse = findMatchingResponse(message.content);

    if (matchingResponse) {
      // Create a unique identifier for this message to prevent duplicate responses
      const messageId = `${message.channel.id}-${message.id}-${message.author.id}`;

      // Only respond once per message
      if (this.respondedMessages.has(messageId)) {
        console.log(`Duplicate message detected, ignoring: ${messageId}`);
        return;
      }

      console.log(`Responding to message: "${message.content}" from ${message.author.username}`);
      this.respondedMessages.add(messageId);

      // Clean up old message IDs to prevent memory leaks
      if (this.respondedMessages.size > 1000) {
        const iterator = this.respondedMessages.values();
        const first = iterator.next().value;
        if (first) {
          this.respondedMessages.delete(first);
        }
      }

      try {
        // Check if there's an image to send
        if (matchingResponse.imagePath) {
          // Check if it's a URL or local file
          if (matchingResponse.imagePath.startsWith('http://') || matchingResponse.imagePath.startsWith('https://')) {
            // It's a URL - send directly
            await message.reply({
              content: matchingResponse.response,
              files: [matchingResponse.imagePath]
            });
            console.log(`Successfully responded with image URL: ${messageId}`);
          } else {
            // It's a local file path
            const imagePath = path.join(process.cwd(), matchingResponse.imagePath);

            // Check if image file exists
            if (fs.existsSync(imagePath)) {
              const attachment = new AttachmentBuilder(imagePath);
              await message.reply({
                content: matchingResponse.response,
                files: [attachment]
              });
              console.log(`Successfully responded with local image: ${messageId}`);
            } else {
              // Image file doesn't exist, send text only
              await message.reply(matchingResponse.response);
              console.log(`Image not found, sent text only: ${imagePath}`);
            }
          }
        } else {
          // No image specified, send text only
          await message.reply(matchingResponse.response);
          console.log(`Successfully responded to message: ${messageId}`);
        }
      } catch (error) {
        console.error('Failed to send message:', error);
      }
    }
  }

  public clearResponseHistory(): void {
    this.respondedMessages.clear();
  }
}