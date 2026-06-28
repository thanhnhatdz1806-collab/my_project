export function calculateTotals(cartItems) {
  const subtotal = cartItems.reduce((acc, item) => acc + (item.salePrice * item.qty), 0);
  const shipFee = subtotal >= 499000 || subtotal === 0 ? 0 : 30000;
  const total = subtotal + shipFee;
  return { subtotal, shipFee, total };
}

export function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = '✨';
  if (type === 'success') icon = '✓';
  if (type === 'error') icon = '✕';
  if (type === 'info') icon = 'ℹ';
  if (type === 'cart') icon = '🛒';
  
  toast.innerHTML = `
    <span class="toast-icon" style="font-weight:bold; color:var(--orange);">${icon}</span>
    <span class="toast-msg">${message}</span>
  `;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => {
      toast.remove();
      const leftOver = document.getElementById('toast-container');
      if (leftOver && leftOver.children.length === 0) {
        leftOver.remove();
      }
    });
  }, 2500);
}