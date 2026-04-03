chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'filterVideos') {
    console.log('Filter request received:', message.filters);
    chrome.storage.local.set({ lastFilters: message.filters });
  }
});