// Получаем элементы
const audio = document.getElementById('trollAudio');
const btnReload = document.getElementById('reload');
const imgDino  = document.getElementById('dino');
const loader   = document.getElementById('loader');

// Главная функция троллинга
function triggerTroll() {
  // Запускаем звук
  audio.volume = 1;
  audio.play().catch(() => {
    // если автозапуск блокирован
    alert("Ошибка загрузки. Попробуйте позже.");
  });

  // Показываем лоадер и блокируем кнопку
  loader.style.display = 'block';
  btnReload.disabled = true;

  // Меняем текст кнопки
  btnReload.textContent = 'Перезагрузка...';

  // Через 5 секунд возвращаем всё обратно
  setTimeout(() => {
    loader.style.display = 'none';
    btnReload.disabled = false;
    btnReload.textContent = 'Перезагрузить';
  }, 5000);
}

// Привязываем обработчики
document.addEventListener('DOMContentLoaded', () => {
  imgDino.addEventListener('click', triggerTroll);
  btnReload.addEventListener('click', triggerTroll);
});
