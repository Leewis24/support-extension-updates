// ==================== CẤP QUYỀN STORAGE SESSION ====================

// Cho phép content.js truy cập chrome.storage.session
const sessionAccessReady = chrome.storage.session.setAccessLevel({
  accessLevel: 'TRUSTED_AND_UNTRUSTED_CONTEXTS'
}).then(() => {
  return true;
}).catch(error => {
  console.error('[Storage Session] Không thể cấp quyền:', error);
  return false;
});

// ==================== CẤP TAB ID ====================

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === 'getTabId') {
    sessionAccessReady.then(() => {
      sendResponse({
        tabId: sender.tab ? sender.tab.id : null
      });
    });

    return true;
  }
});
