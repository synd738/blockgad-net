/**
 * Disable Web3Modal Completely
 * 
 * This script completely removes Web3Modal from the page.
 * All wallet connections are handled by wallet-connection-modal.js instead.
 */

(function() {
  console.log('[Web3Modal Disabler] Disabling Web3Modal');

  // Simple CSS-based approach to hide Web3Modal
  const style = document.createElement('style');
  style.textContent = `
    w3m-modal { display: none !important; }
    w3m-modal * { display: none !important; }
    [class*="w3m-modal"] { display: none !important; }
  `;
  document.head.appendChild(style);

  // Single check on document ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      const w3mModal = document.querySelector('w3m-modal');
      if (w3mModal) {
        w3mModal.style.display = 'none';
        w3mModal.style.visibility = 'hidden';
        w3mModal.style.pointerEvents = 'none';
        console.log('[Web3Modal Disabler] w3m-modal hidden');
      }
    });
  } else {
    const w3mModal = document.querySelector('w3m-modal');
    if (w3mModal) {
      w3mModal.style.display = 'none';
      w3mModal.style.visibility = 'hidden';
      w3mModal.style.pointerEvents = 'none';
      console.log('[Web3Modal Disabler] w3m-modal hidden');
    }
  }

  console.log('[Web3Modal Disabler] Web3Modal disabled');

})();
