import '../scss/style.scss'
// Элементы
const burger = document.getElementById('burger');
const sidebar = document.getElementById('sidebar');
const sidebarClose = document.getElementById('sidebarClose');
const body = document.body;

// открытие сайдбара
function openSidebar() {
  sidebar.classList.add('sidebar--open');
  burger.classList.add('burger--active');
  body.classList.add('sidebar-open');
}

// закрытие сайдбара
function closeSidebar() {
  sidebar.classList.remove('sidebar--open');
  burger.classList.remove('burger--active');
  body.classList.remove('sidebar-open');
}


burger.addEventListener('click', () => {
  const isOpen = sidebar.classList.contains('sidebar--open');
  isOpen ? closeSidebar() : openSidebar();
});

sidebarClose.addEventListener('click', closeSidebar);


// Закрытие по клавише Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sidebar.classList.contains('sidebar--open')) {
    closeSidebar();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 992) {
    closeSidebar();
  }
});
document.addEventListener('click', (e) => {
  if (
    sidebar.classList.contains('sidebar--open') &&
    !sidebar.contains(e.target) &&
    !burger.contains(e.target)
  ) {
    closeSidebar();
  }
});
// скрытие последней строки
function hideIncompleteRow() {
  const grid = document.querySelector('.cards-grid');
  if (!grid) return;
  
  const cards = Array.from(grid.querySelectorAll('.card'));
  

  const gridStyle = getComputedStyle(grid);
  const gridTemplateColumns = gridStyle.gridTemplateColumns;
  

  const columns = gridTemplateColumns.split(' ').length;
  

  const remainder = cards.length % columns;
  

  if (remainder !== 0) {

    for (let i = cards.length - remainder; i < cards.length; i++) {
      cards[i].style.display = 'none';
      cards[i].classList.add('card--hidden');
    }
  } else {

    cards.forEach(card => {
      card.style.display = '';
      card.classList.remove('card--hidden');
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  hideIncompleteRow();
  

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(hideIncompleteRow, 250);
  });
});

export { hideIncompleteRow };