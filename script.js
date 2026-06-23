document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.nav-item');
  const viewSections = document.querySelectorAll('.view-section');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();

      // Remove active class from all
      navItems.forEach(nav => nav.classList.remove('active'));
      viewSections.forEach(section => section.classList.remove('active'));

      // Add active to clicked item
      item.classList.add('active');

      // Show target view
      const targetId = item.getAttribute('data-target');
      document.getElementById(targetId).classList.add('active');
    });
  });
});
