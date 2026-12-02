import { getPlants } from './api.js';
import { addCards, plantsCount, stockcritical } from './state.js';
import { RULES } from './validation.js';

async function init(getPlants) {
    const plants = await getPlants;
    addCards(plants);
}

init(getPlants());

const plan = await getPlants();
const priceTotal = plan.map((plant)=> {
    return plant.price * plant.quantity;
});

const total = priceTotal.reduce((price, total) => {
    return price + total;
}, 0);

const unittotal = plan.reduce((quantity, total) => {
    return quantity + total.quantity;
}, 0);

const unitTotalElement = document.getElementById('kpi-units');
unitTotalElement.textContent = unittotal;

const priceTotalElement = document.getElementById('kpi-value');
priceTotalElement.textContent = total + " DH";

const stockCriticalElement = document.getElementById('kpi-critical');
stockCriticalElement.textContent = stockcritical;

const ref = document.getElementById('kpi-refs');
ref.textContent = plantsCount(await getPlants());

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

console.log(RULES.name.regex.test('Rg'));

const nameInput = document.getElementById('name');
const scientificNameInput = document.getElementById('scientificName');
const categoryInput = document.getElementById('ca');
const quantityInput = document.getElementById('quantity');
const priceInput = document.getElementById('price');

nameInput.addEventListener('input', () => {
  const nameError = document.getElementById('name-error');
  if (RULES.name.regex.test(nameInput.value)) {
    nameError.classList.add('hidden');
  } else {
    nameError.classList.remove('hidden');
  }
});

scientificNameInput.addEventListener('input', () => {
  const scientificNameError = document.getElementById('scientificName-error');
  if (RULES.name.regex.test(scientificNameInput.value)) {
    scientificNameError.classList.add('hidden');
  } else {
    scientificNameError.classList.remove('hidden');
  }
});

categoryInput.addEventListener('input', () => {
    const categoryError = document.getElementById('category-error');
  if (RULES.category.regex.test(categoryInput.value)) {
    categoryError.classList.add('hidden');
  } else {
    categoryError.classList.remove('hidden');
  }
});

quantityInput.addEventListener('input', () => {
  const quantityError = document.getElementById('quantity-error');
  if (RULES.quantity.regex.test(quantityInput.value)) {
    quantityError.classList.add('hidden');
  } else {
    quantityError.classList.remove('hidden');
  }
});

priceInput.addEventListener('input', () => {
  const priceError = document.getElementById('price-error');
  if (RULES.price.regex.test(priceInput.value)) {
    priceError.classList.add('hidden');
  } else {
    priceError.classList.remove('hidden');
  }
});


const ajout = document.getElementById('ajout');

const arrayPlants = [];

async function plants() {
    const plants = await getPlants();
    return(plants);
}

arrayPlants.push(...await plants());

console.log(nameInput.value)

ajout.addEventListener('click', () => {
    if (!RULES.name.regex.test(nameInput.value) ||
        !RULES.name.regex.test(scientificNameInput.value) ||
        !RULES.category.regex.test(categoryInput.value) ||
        !RULES.quantity.regex.test(quantityInput.value) ||
        !RULES.price.regex.test(priceInput.value)) {
        const ajoutError = document.getElementById('ajout-error');
        ajoutError.classList.remove('hidden');
        } else {
            const plant = {
                 name: nameInput.value,
                 scientificName: scientificNameInput.value,
                 category: categoryInput.value,
                 quantity: quantityInput.value,
                 price: priceInput.value
                };
            arrayPlants.push(plant);
            init(arrayPlants);
            const ajoutError = document.getElementById('ajout-error');
            ajoutError.classList.add('hidden');
            nameInput.value = '';
            scientificNameInput.value = '';
            categoryInput.value = '';
            quantityInput.value = '';
            priceInput.value = '';
        }
});