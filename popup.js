const DEFAULT_TAGS = 'research,academic,study,paper,theory,analysis,lecture,course,tutorial,open source,github,opensource,free software,contribute,library,framework,project,build,make,create,implement,code,dev,programming,engineering';

document.getElementById('filterBtn').addEventListener('click', async () => {
  const tagsInput = document.getElementById('filter-tags').value;
  const tags = tagsInput.split(',').map(t => t.trim()).filter(t => t);
  
  await chrome.storage.local.set({ filterTags: tags });
  
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.tabs.sendMessage(tab.id, { action: 'filterVideos', tags });
});

chrome.storage.local.get('filterTags', (data) => {
  if (data.filterTags && data.filterTags.length > 0) {
    document.getElementById('filter-tags').value = data.filterTags.join(', ');
  } else {
    document.getElementById('filter-tags').value = DEFAULT_TAGS;
  }
});
