# YouTube Content Filter Chrome Extension

## Goal
Aggregate and display only high-quality academic, project-based YouTube videos, filtering out clickbait.

## Tech Stack
- JavaScript (Vanilla)
- Chrome Extensions APIs
- YouTube Data API

## Steps

1. **Set Up Project**
   - Create `manifest.json` with permissions (e.g., `tabs`, `storage`, YouTube API)
   - Define extension name, version, and script.

2. **Content Script**
   - Inject into YouTube video pages.
   - Scrape video metadata (title, description, tags).

3. **API Integration**
   - Use YouTube Data API to fetch more metadata based on video IDs.
   - Filter results using predefined tags or keywords (e.g., "research", "open source", "academic").

4. **Display Results**
   - Create a sidebar or overlay to show filtered videos.
   - Add sorting options (e.g., by views, relevance).

5. **Storage/Settings (Optional)**
   - Allow users to save their favorite filters or keywords.
   - Store preferences in `chrome.storage`.

6. **Testing**
   - Test on different YouTube pages.
   - Ensure filtering works as expected.

7. **Deployment**
   - Package the extension.
   - Publish to Chrome Web Store.

## Notes
- Be mindful of YouTube API quotas.
- Ensure compliance with YouTube’s terms of service.
