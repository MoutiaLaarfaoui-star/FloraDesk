import { getPlants } from './api.js';
import { addCards, plantsCount } from './state.js';

async function init() {
    const plants = await getPlants();
    addCards(plants);
}

init();

console.log(plantsCount(await getPlants()));

const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const iconOpen = document.getElementById('icon-open');
const iconClose = document.getElementById('icon-close');

burger.addEventListener('click', () => {
  menu.classList.toggle('hidden');
  iconOpen.classList.toggle('hidden');
  iconClose.classList.toggle('hidden');
});

const links = menu.querySelectorAll('a');
for (let i = 0; i < links.length; i++) {
  links[i].addEventListener('click', () => {
    menu.classList.add('hidden');
    iconOpen.classList.remove('hidden');
    iconClose.classList.add('hidden');
  });
}

const addButton = document.getElementById('add-btn');
const formContainer = document.getElementById('form-container');

addButton.addEventListener('click', () => {
  formContainer.classList.remove('hidden');
});

const cancelButton = document.getElementById('cancel');

cancelButton.addEventListener('click', () => {
  formContainer.classList.add('hidden');
});