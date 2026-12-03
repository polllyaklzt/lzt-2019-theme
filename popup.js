const key = 'lztOldStyleEnabled';
const enabled = document.getElementById('enabled');
chrome.storage.sync.get({ [key]: true }, (value) => { enabled.checked = value[key]; });
enabled.addEventListener('change', () => chrome.storage.sync.set({ [key]: enabled.checked }));
