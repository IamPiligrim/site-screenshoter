const { version } = chrome.runtime.getManifest();
document.getElementById('version').textContent = `v${version}`;

document.getElementById('capture-btn').addEventListener('click', async () => {
  const status = document.getElementById('status');

  try {
    const dataUrl = await new Promise((resolve, reject) => {
      chrome.tabs.captureVisibleTab(null, { format: 'png' }, (result) => {
        if (chrome.runtime.lastError) reject(new Error(chrome.runtime.lastError.message));
        else resolve(result);
      });
    });

    const blob = await fetch(dataUrl).then((r) => r.blob());
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);

    status.textContent = 'Copied to clipboard!';
  } catch (err) {
    status.textContent = `Error: ${err.message}`;
  }
});