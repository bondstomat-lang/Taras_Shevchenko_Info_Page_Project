document.addEventListener('DOMContentLoaded', () => {
  const toggler = document.querySelector('#checkbox');
  const menuLinks = document.querySelectorAll('.list-mobile-el');
  const menu = document.querySelector('.list-mobile');
  // Закриття меню при кліку на будь-яке посилання
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggler.checked = false;
    });
  });
  // Додатково: якщо користувач клікнув на фон меню (але не на елементи)
  menu.addEventListener('click', e => {
    if (e.target === menu) {
      toggler.checked = false;
    }
  });
});