document.addEventListener('DOMContentLoaded', function() {
  const toggleButton = document.getElementById('navToggle');
  const menu = document.getElementById('mobileMenu');
  
  toggleButton.addEventListener('click', () => {
    const isOpen = menu.style.display === 'block';
    menu.style.display = isOpen ? 'none' : 'block';
    toggleButton.textContent = isOpen ? '☰' : '×'; // toggle icon
  });
});
