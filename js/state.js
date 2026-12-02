export let stockcritical = 0;

export function addCards(plants) {
  const cardContainer = document.getElementById('card-container');
  cardContainer.innerHTML = '';

  plants.forEach((plant) => {
    const card = document.createElement('article');
    card.className =
      'flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-forest/10';

    // Image + fallback
    const cardImage = document.createElement('img');
    cardImage.src = plant.image || 'img/placeholder.svg';
    cardImage.alt = plant.name;
    cardImage.className = 'h-32 w-full bg-mint/40 object-cover';

    // Contenu 
    const cardContent = document.createElement('div');
    cardContent.className = 'flex flex-1 flex-col gap-1 p-4';

    // Catégorie + badge stock critique
    const cardInfo = document.createElement('div');
    cardInfo.className = 'flex flex-wrap items-center gap-2';

    const cardCategory = document.createElement('span');
    cardCategory.className =
      'rounded-full bg-mint/40 px-2.5 py-0.5 text-xs font-semibold text-forest';
    cardCategory.textContent = plant.category;

    cardInfo.appendChild(cardCategory);

    if (plant.quantity <= 5) {
      const cardDanger = document.createElement('span');
      cardDanger.className =
        'rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-danger';
      cardDanger.textContent = 'Stock critique';
      cardInfo.appendChild(cardDanger);
        stockcritical++;
    }

    // Titre et nom scientifique
    const cardTitle = document.createElement('h3');
    cardTitle.className = 'mt-1 text-lg font-semibold';
    cardTitle.textContent = plant.name;

    const cardDescription = document.createElement('p');
    cardDescription.className = 'text-sm italic text-muted';
    cardDescription.textContent = plant.scientificName || '';

    // Stock o prix 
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

    // Modifier / Supprimer
    const cardButtons = document.createElement('div');
    cardButtons.className = 'flex gap-2 px-4 pb-4';

    const modifyBtn = document.createElement('button');
    modifyBtn.type = 'button';
    modifyBtn.className = 'h-11 flex-1 rounded-xl border border-forest font-semibold text-forest transition hover:bg-forest hover:text-white';
    modifyBtn.textContent = 'Modifier';

    modifyBtn.addEventListener('click', () => {
      document.querySelector('#stock')?.scrollIntoView({ behavior: 'smooth' });
      const formContainer = document.getElementById('form-container');
      formContainer.classList.remove('hidden');
      document.getElementById('modifier').classList.remove('hidden');
      document.getElementById('ajout').classList.add('hidden');

       const nameInput = document.getElementById('name');
       const scientificNameInput = document.getElementById('scientificName');
       const categoryInput = document.getElementById('ca');
       const quantityInput = document.getElementById('quantity');
       const priceInput = document.getElementById('price');
      nameInput.value = plant.name;
      scientificNameInput.value = plant.scientificName;
      categoryInput.value = plant.category;
      quantityInput.value = plant.quantity;
      priceInput.value = plant.price;

        const modifierButton = document.getElementById('modifier');

        modifierButton.addEventListener('click', () => {
            cardNumber.textContent = quantityInput.value;
            cardPrice.textContent = `${priceInput.value} DH`;
            cardCategory.textContent = categoryInput.value;
            cardTitle.textContent = nameInput.value;
            cardDescription.textContent = scientificNameInput.value;

            if (quantityInput.value <= 5) {
                const cardDanger = document.createElement('span');
                cardDanger.className =
                'rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-danger';
                cardDanger.textContent = 'Stock critique';
                cardInfo.appendChild(cardDanger);
                stockcritical++;
            } else { 
                const cardDanger = cardInfo.querySelector('.bg-red-100');
                if (cardDanger) {
                    cardInfo.removeChild(cardDanger);
                    stockcritical--;
                }
            }
            quantityInput.value = '';
            priceInput.value = '';
            categoryInput.value = '';
            nameInput.value = '';
            scientificNameInput.value = '';
        });
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className =
      'h-11 flex-1 rounded-xl border border-danger font-semibold text-danger transition hover:bg-danger hover:text-white';
    deleteBtn.textContent = 'Supprimer';

    cardButtons.append(modifyBtn, deleteBtn);
    card.append(cardImage, cardContent, cardButtons);
    cardContainer.appendChild(card);
  });
}

export function plantsCount(plants) {
    const count =  plants.length;
    return count;
}