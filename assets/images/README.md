# Images for Discord Bot

This folder is for local image files, but the bot now primarily uses **direct URLs** for images.

## Current Configuration (URL-based)

The bot is currently configured to use these GIPHY URLs:

### Correct "5"/"cinco" Response
- **URL**: `https://media0.giphy.com/media/.../giphy.gif`
- **Purpose**: Celebration GIF for correct spelling

### Misspelled "cinco" Response
- **Local file**: `aprende-escribir.gif` (optional)
- **Purpose**: Facepalm GIF for spelling corrections

### "Afedo" Response
- **URL**: `https://media4.giphy.com/media/.../giphy.gif`
- **Purpose**: Dog GIF for "Afedo" mentions

## Using Direct URLs (Recommended)

Instead of storing files locally, you can use direct image URLs:

1. **Find GIFs** on GIPHY, Tenor, or other sites
2. **Copy the direct URL** (usually ends with .gif)
3. **Paste in configuration**:
   ```typescript
   imagePath: 'https://your-direct-gif-url.gif'
   ```

## Using Local Files (Alternative)

If you prefer local files:

1. **Save images** in this folder with exact names from `src/config/responses.ts`
2. **Supported formats**: GIF, PNG, JPG, JPEG, WebP
3. **Size limit**: 8MB per file

## Finding Images

- **GIPHY**: https://giphy.com (copy direct links)
- **Tenor**: https://tenor.com (copy direct links)
- **Imgur**: https://imgur.com (upload and get direct links)
- **Reddit**: https://reddit.com/r/gifs (download and re-host)

## Testing

1. **Restart bot**: `npm run dev`
2. **Test triggers**:
   - Send: `"5"` → Gets text + GIPHY image
   - Send: `"sinco"` → Gets text + local image (if exists)
   - Send: `"Afedo"` → Gets text + GIPHY image

## Benefits of URL Method

✅ **No file storage needed**
✅ **Always available** (no missing files)
✅ **Easy to change** (just update URL)
✅ **No size limits** (hosting service handles it)
✅ **Works immediately** (no downloads required)