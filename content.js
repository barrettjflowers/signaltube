function extractVideoData() {
  const videos = [];
  const videoElements = document.querySelectorAll(
    'ytd-grid-video-renderer, ytd-video-renderer, ytd-rich-grid-slim-media, ytd-rich-item-renderer, ytd-video-with-context-renderer, a[href*="/watch?v="]'
  );
  
  console.log('SignalTube: Found', videoElements.length, 'potential video elements');
  
  const seen = new Set();
  
  videoElements.forEach(el => {
    let title, channel, link, thumbnail, videoId;
    
    const anchor = el.tagName === 'A' ? el : el.querySelector('a');
    link = anchor?.href || '';
    
    videoIdMatch = link.match(/v=([a-zA-Z0-9_-]{11})/);
    videoId = videoIdMatch ? videoIdMatch[1] : '';
    
    if (!videoId || seen.has(videoId)) return;
    seen.add(videoId);
    
    const titleEl = el.querySelector('#title, #video-title, [title]') || el;
    title = titleEl.textContent?.trim() || titleEl.getAttribute('title') || '';
    
    const channelEl = el.querySelector('#channel-name, #channel-name a, [aria-label*="channel"]');
    channel = channelEl?.textContent?.trim() || '';
    
    const imgEl = el.querySelector('img');
    thumbnail = imgEl?.src || '';
    
    if (videoId && title) {
      videos.push({ title, channel, link, thumbnail, videoId });
    }
  });
  
  console.log('SignalTube: Extracted', videos.length, 'videos');
  return videos;
}

function scoreVideo(video, tags) {
  let score = 0;
  const text = `${video.title} ${video.channel}`.toLowerCase();
  
  tags.forEach(tag => {
    const tagLower = tag.toLowerCase();
    if (text.includes(tagLower)) {
      score += 1;
    }
  });
  
  return score;
}

function highlightVideos(videos, tags) {
  videos.forEach(video => {
    const score = scoreVideo(video, tags);
    const el = document.querySelector(`a[href*="${video.videoId}"]`)?.closest('ytd-grid-video-renderer, ytd-video-renderer');
    if (el) {
      if (score > 0) {
        el.style.border = '2px solid #4CAF50';
        el.style.opacity = '1';
      } else {
        el.style.opacity = '0.3';
      }
    }
  });
}

function createOverlay(videos, tags) {
  const existing = document.getElementById('signaltube-overlay');
  if (existing) existing.remove();
  
  const overlay = document.createElement('div');
  overlay.id = 'signaltube-overlay';
  overlay.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    width: 320px;
    max-height: 500px;
    overflow-y: auto;
    background: white;
    border: 1px solid #ccc;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 9999;
    padding: 15px;
    font-family: Arial, sans-serif;
  `;
  
  const filtered = videos
    .filter(v => scoreVideo(v, tags) > 0)
    .sort((a, b) => scoreVideo(b, tags) - scoreVideo(a, tags));
  
  if (filtered.length === 0) {
    overlay.innerHTML = '<p style="color:#666;">No matching videos found.</p>';
  } else {
    overlay.innerHTML = `
      <h3 style="margin:0 0 10px 0;font-size:14px;">SignalTube Results (${filtered.length})</h3>
      ${filtered.map(v => `
        <div style="margin:8px 0;padding:8px;background:#f5f5f5;border-radius:4px;">
          <a href="${v.link}" target="_blank" style="color:#1a73e8;text-decoration:none;font-size:13px;">${v.title}</a>
          <div style="color:#666;font-size:11px;margin-top:4px;">${v.channel}</div>
        </div>
      `).join('')}
    `;
  }
  
  document.body.appendChild(overlay);
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'filterVideos') {
    const videos = extractVideoData();
    highlightVideos(videos, message.tags);
    createOverlay(videos, message.tags);
    sendResponse({ success: true, count: videos.length });
  }
});

console.log('SignalTube content script loaded');
