const popup = document.querySelector('.popup');
const editButton = document.querySelector('.profile__edit');
const closeButton = popup.querySelector('.popup__close');
const form = popup.querySelector('.popup__form');
const nameInput = form.elements.username;
const aboutInput = form.elements.about;
const profileName = document.querySelector('.profile__name');
const profileAbout = document.querySelector('.profile__about');
const likeButtons = document.querySelectorAll('.card__like');
const background = document.querySelectorAll('header, main, footer');

function openPopup() {
  nameInput.value = profileName.textContent;
  aboutInput.value = profileAbout.textContent;
  popup.classList.add('popup_opened');
  background.forEach((element) => {
    element.inert = true;
  });
  nameInput.focus();
}

function closePopup() {
  popup.classList.remove('popup_opened');
  background.forEach((element) => {
    element.inert = false;
  });
  editButton.focus();
}

function saveProfile(event) {
  event.preventDefault();
  const name = nameInput.value.trim();
  const about = aboutInput.value.trim();

  if (!name || !about) {
    const emptyField = !name ? nameInput : aboutInput;
    emptyField.value = '';
    emptyField.reportValidity();
    return;
  }

  profileName.textContent = name;
  profileAbout.textContent = about;
  closePopup();
}

editButton.addEventListener('click', openPopup);
closeButton.addEventListener('click', closePopup);
form.addEventListener('submit', saveProfile);
popup.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closePopup();
  }
});

likeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const isLiked = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!isLiked));
  });
});
