import { getPlants } from './api.js';
import { RULES } from './validation.js';

export let stockcritical = 0;
export const plan = [...(await getPlants())];

let editingPlant = null;
let editingCardRefs = null;

const cardContainer = document.getElementById('card-container');
const ajout = document.getElementById('ajout');
const modifierButton = document.getElementById('modifier');

const unitTotalElement = document.getElementById('kpi-units');
const priceTotalElement = document.getElementById('kpi-value');
const stockCriticalElement = document.getElementById('kpi-critical');
const ref = document.getElementById('kpi-refs');

const nameInput = document.getElementById('name');
const scientificNameInput = document.getElementById('scientificName');
const categoryInput = document.getElementById('ca');
const quantityInput = document.getElementById('quantity');
const priceInput = document.getElementById('price');

export function updateKPIs(items) {
  const total = items.reduce(
    (acc, item) => acc + Number(item.price) * Number(item.quantity),
    0
  );
  const unittotal = items.reduce(
    (acc, item) => acc + Number(item.quantity),
    0
  );

  unitTotalElement.textContent = unittotal;
  priceTotalElement.textContent = `${total} DH`;
  stockCriticalElement.textContent = stockcritical;
  ref.textContent = items.length;
}

function syncCriticalBadge(cardInfo, quantity) {
  const existingBadge = cardInfo.querySelector('.stock-critique-badge');
  if (Number(quantity) <= 5) {
    if (!existingBadge) {
      const cardDanger = document.createElement('span');
      cardDanger.className =
        'stock-critique-badge rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-danger';
      cardDanger.textContent = 'Stock critique';
      cardInfo.appendChild(cardDanger);
    }
  } else if (existingBadge) {
    existingBadge.remove();
  }
}

export function addCards(plants) {
  cardContainer.innerHTML = '';
  stockcritical = 0;

  plants.forEach((plant) => {
    if (Number(plant.quantity) <= 5) {
      stockcritical++;
    }

    const card = document.createElement('article');
    card.className =
      'flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-forest/10';

    const cardImage = document.createElement('img');
    cardImage.src = plant.image || 'img/placeholder.svg';
    cardImage.alt = plant.name;
    cardImage.className = 'h-32 w-full bg-mint/40 object-cover';

    const cardContent = document.createElement('div');
    cardContent.className = 'flex flex-1 flex-col gap-1 p-4';

    const cardInfo = document.createElement('div');
    cardInfo.className = 'flex flex-wrap items-center gap-2';

    const cardCategory = document.createElement('span');
    cardCategory.className =
      'rounded-full bg-mint/40 px-2.5 py-0.5 text-xs font-semibold text-forest';
    cardCategory.textContent = plant.category;
    cardInfo.appendChild(cardCategory);

    syncCriticalBadge(cardInfo, plant.quantity);

    const cardTitle = document.createElement('h3');
    cardTitle.className = 'mt-1 text-lg font-semibold';
    cardTitle.textContent = plant.name;

    const cardDescription = document.createElement('p');
    cardDescription.className = 'text-sm italic text-muted';
    cardDescription.textContent = plant.scientificName || '';

    const cardStatus = document.createElement('div');
    cardStatus.className = 'mt-auto flex items-end justify-between pt-3';

    const cardStock = document.createElement('span');
    cardStock.className = 'text-sm';
    cardStock.textContent = 'Stock : ';

    const cardNumber = document.createElement('strong');
    cardNumber.textContent = plant.quantity;
    cardStock.appendChild(cardNumber);

    const cardPrice = document.createElement('strong');
    cardPrice.className = 'text-lg text-forest';
    cardPrice.textContent = `${plant.price} DH`;

    cardStatus.append(cardStock, cardPrice);
    cardContent.append(cardInfo, cardTitle, cardDescription, cardStatus);

    const cardButtons = document.createElement('div');
    cardButtons.className = 'flex gap-2 px-4 pb-4';

    const modifyBtn = document.createElement('button');
    modifyBtn.type = 'button';
    modifyBtn.className =
      'h-11 flex-1 rounded-xl border border-forest font-semibold text-forest transition hover:bg-forest hover:text-white';
    modifyBtn.textContent = 'Modifier';

    modifyBtn.addEventListener('click', () => {
      document.querySelector('#stock')?.scrollIntoView({ behavior: 'smooth' });
      const formContainer = document.getElementById('form-container');
      formContainer.classList.remove('hidden');
      modifierButton?.classList.remove('hidden');
      ajout?.classList.add('hidden');

      editingPlant = plant;
      editingCardRefs = { cardNumber, cardPrice, cardCategory, cardTitle, cardDescription, cardInfo };

      nameInput.value = plant.name;
      scientificNameInput.value = plant.scientificName || '';
      categoryInput.value = plant.category;
      quantityInput.value = plant.quantity;
      priceInput.value = plant.price;
    });

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className =
      'h-11 flex-1 rounded-xl border border-gray font-semibold text-white transition bg-gray-500 hover:text-white hidden';
    cancelBtn.textContent = 'Annuler';

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.className =
      'h-11 flex-1 rounded-xl border border-forest font-semibold text-white transition bg-red-500 hover:text-white hidden';
    confirmBtn.textContent = 'Confirmer';

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className =
      'h-11 flex-1 rounded-xl border border-danger font-semibold text-danger transition hover:bg-danger hover:text-white';
    deleteBtn.textContent = 'Supprimer';

    deleteBtn.addEventListener('click', () => {
      confirmBtn.classList.remove('hidden');
      cancelBtn.classList.remove('hidden');
      deleteBtn.classList.add('hidden');
      modifyBtn.classList.add('hidden');
    });

    confirmBtn.addEventListener('click', () => {
      const index = plan.indexOf(plant);
      if (index !== -1) {
        plan.splice(index, 1);
      }
      addCards(plan);
      updateKPIs(plan);
    });

    cancelBtn.addEventListener('click', () => {
      confirmBtn.classList.add('hidden');
      cancelBtn.classList.add('hidden');
      deleteBtn.classList.remove('hidden');
      modifyBtn.classList.remove('hidden');
    });

    cardButtons.append(modifyBtn, deleteBtn, cancelBtn, confirmBtn);
    card.append(cardImage, cardContent, cardButtons);
    cardContainer.appendChild(card);
  });

  updateKPIs(plan);
}

modifierButton?.addEventListener('click', () => {
  if (!editingPlant || !editingCardRefs) return;

  editingPlant.name = nameInput.value.trim();
  editingPlant.scientificName = scientificNameInput.value.trim();
  editingPlant.category = categoryInput.value.trim();
  editingPlant.quantity = Number(quantityInput.value);
  editingPlant.price = Number(priceInput.value);

  addCards(plan);
  updateKPIs(plan);

  nameInput.value = '';
  scientificNameInput.value = '';
  categoryInput.value = '';
  quantityInput.value = '';
  priceInput.value = '';
  editingPlant = null;
  editingCardRefs = null;

  document.getElementById('form-container')?.classList.add('hidden');
  modifierButton.classList.add('hidden');
  ajout?.classList.remove('hidden');
});

ajout.addEventListener('click', () => {
  if (
    !RULES.name.regex.test(nameInput.value) ||
    !RULES.name.regex.test(scientificNameInput.value) ||
    !RULES.category.regex.test(categoryInput.value) ||
    !RULES.quantity.regex.test(quantityInput.value) ||
    !RULES.price.regex.test(priceInput.value)
  ) {
    document.getElementById('ajout-error').classList.remove('hidden');
    return;
  }
  let index = plan.length -1;
  let currentNumber = Number(plan[index].id.split("-")[1])
  const newPlant = {
    id: `plt-${String(currentNumber+=1).padStart(3, "0")}`,
    name: nameInput.value.trim(),
    scientificName: scientificNameInput.value.trim(),
    category: categoryInput.value.trim(),
    quantity: Number(quantityInput.value),
    price: Number(priceInput.value),
  };

  plan.push(newPlant);
  addCards(plan);
  updateKPIs(plan);

  document.getElementById('ajout-error').classList.add('hidden');
  nameInput.value = '';
  scientificNameInput.value = '';
  categoryInput.value = '';
  quantityInput.value = '';
  priceInput.value = '';
});