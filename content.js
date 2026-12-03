(() => {
  const key = 'lztOldStyleEnabled';

  const apply = (enabled) => document.documentElement.classList.toggle('lzt-old-style', enabled);
  let changed = false;
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'sync' && changes[key]) {
      changed = true;
      apply(changes[key].newValue ?? true);
    }
  });
  chrome.storage.sync.get({ [key]: true }, (value) => {
    if (!changed) apply(value[key]);
  });
})();
