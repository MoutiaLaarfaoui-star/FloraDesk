import { addCards, plan, updateKPIs } from './state.js';
import { RULES } from './validation.js';
import { initFilters } from './search.js';
import { getLatitude, getMethieo, getLongitude, getcity } from './api.js';

initFilters(plan)
addCards(plan)
updateKPIs(plan)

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
const nameInput = document.getElementById('name');
const scientificNameInput = document.getElementById('scientificName');
const categoryInput = document.getElementById('ca');
const quantityInput = document.getElementById('quantity');
const priceInput = document.getElementById('price');

cancelButton.addEventListener('click', () => {
  formContainer.classList.add('hidden');
  nameInput.value = '';
  scientificNameInput.value = '';
  categoryInput.value = '';
  quantityInput.value = '';
  priceInput.value = '';
});

console.log(RULES.name.regex.test('Rg'));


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
const wind = document.getElementById('meteo-wind')
const rain = document.getElementById('meteo-rain')
const temp = document.getElementById('meteo-temp')
const ville = document.getElementById('ville')
const searchipa = document.getElementById('search-ipa')
const villeError = document.getElementById('ville-error')
ville.addEventListener('input', ()=>{
  if (ville.value === '') {
     villeError.classList.add('hidden')
  }
})
searchipa.addEventListener('click', async()=> {
    const lat = (await getLatitude(ville.value.trim()))
    const long = (await getLongitude(ville.value.trim()))
    const gg = (await getMethieo(lat, long))
    const city = (await getcity(ville.value.trim()))
    const meteoCity = document.getElementById('meteo-city')
    meteoCity.textContent = await city.country + " / " + await city.name

    temp.textContent = await gg.current.temperature_2m + " °C";
    rain.textContent = await gg.current.precipitation + " mm";
    wind.textContent = await gg.current.wind_speed_10m + " km/h";
    const meteotip = document.getElementById('meteo-tip')
    if (await gg.current.temperature_2m > 6 && await gg.current.temperature_2m <=25) {
      meteotip.textContent = " Surveillez régulièrement les feuilles"
    } else if(await gg.current.temperature_2m >= 26){
      meteotip.textContent = "Arrosez tôt le matin ou tard le soir"
    } else {
      meteotip.textContent = "Réduisez l'arrosage"
    }
    ville.value = '';

})
function getplan(catygory, plants) {
  const arr = plants.filter(ele => ele.category === catygory)
  const paln = []
  for (let i = 0; i < arr.length; i++) {
    paln.push(Number(arr[i].price))
  }
  return paln.reduce((a, b) => a + Number(b) , 0) / paln.length
}
console.log(getplan("Plante d'intérieur", plan))
const a = getplan("Plante d'intérieur", plan)
const card = document.createElement('h1')
card.textContent = a
card.className = "text-white"

const cont = document.getElementById('card-cont')

cont.appendChild(card)