const form = document.getElementById('bookingForm');
const list = document.getElementById('bookingList');
const count = document.getElementById('count');
const message = document.getElementById('message');
const dateInput = document.getElementById('date');
const STORAGE_KEY = 'ddxFitnessBookings';

dateInput.min = new Date().toISOString().slice(0, 10);

function getBookings() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}
function saveBookings(bookings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}
function renderBookings() {
  const bookings = getBookings();
  count.textContent = `${bookings.length} записей`;
  if (!bookings.length) {
    list.innerHTML = '<p class="empty">Пока нет записей.</p>';
    return;
  }
  list.innerHTML = '';
  bookings.forEach(item => {
    const card = document.createElement('div');
    card.className = 'booking-card';
    const info = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = item.workout;
    const details = document.createElement('p');
    details.textContent = `${item.date} в ${item.time} · ${item.name}`;
    const phone = document.createElement('p');
    phone.textContent = item.phone;
    info.append(title, details, phone);
    const cancel = document.createElement('button');
    cancel.className = 'cancel';
    cancel.textContent = 'Отменить';
    cancel.addEventListener('click', () => {
      saveBookings(getBookings().filter(b => b.id !== item.id));
      renderBookings();
    });
    card.append(info, cancel);
    list.append(card);
  });
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const booking = {
    id: Date.now(),
    name: document.getElementById('name').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    workout: document.getElementById('workout').value,
    date: dateInput.value,
    time: document.getElementById('time').value
  };
  if (!booking.name || !booking.phone || !booking.workout || !booking.date || !booking.time) {
    message.textContent = 'Заполните все обязательные поля.';
    return;
  }
  if (booking.date < new Date().toISOString().slice(0, 10)) {
    message.textContent = 'Нельзя выбрать прошедшую дату.';
    return;
  }
  const bookings = getBookings();
  bookings.push(booking);
  saveBookings(bookings);
  form.reset();
  dateInput.min = new Date().toISOString().slice(0, 10);
  message.textContent = 'Вы успешно записались на тренировку!';
  renderBookings();
});
renderBookings();