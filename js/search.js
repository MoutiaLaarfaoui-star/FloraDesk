import { addCards, updateKPIs } from './state.js';
const filterbycategory = document.getElementById('category');

export function filterPlants(arr) {
   filterbycategory.addEventListener('change', () => {
        if (filterbycategory.value === 'all') {
            addCards(arr);
        } else if (filterbycategory.value === 'indoor') {
            const filteredPlants = arr.filter(plant => plant.category === "Plante d'intérieur");
            addCards(filteredPlants);
            updateKPIs(filteredPlants)
        } else if (filterbycategory.value === 'aromatic') {
            const filteredPlants = arr.filter(plant => plant.category === "Aromatique");
            addCards(filteredPlants);
            updateKPIs(filteredPlants)
        } else if (filterbycategory.value === 'fruit_tree') {
            const filteredPlants = arr.filter(plant => plant.category === "Arbre fruitier");
            addCards(filteredPlants);
            updateKPIs(filteredPlants)
        } else if (filterbycategory.value === 'succulent') {
            const filteredPlants = arr.filter(plant => plant.category === "Succulente");
            addCards(filteredPlants);
            updateKPIs(filteredPlants)
        } else if (filterbycategory.value === "ornementale") {
            const filteredPlants = arr.filter(plant => plant.category === "Plante ornementale");
            addCards(filteredPlants);
            updateKPIs(filteredPlants)
        }
   })
}

const searchInput = document.getElementById('search')
export function search(arr){
     searchInput.addEventListener('input', ()=> {
        if (searchInput.value.trim()) {
            const mot = searchInput.value.trim();
        let resolt = arr.filter(cl => {
            const nom = cl.name.toLowerCase();
            return nom.includes(mot)
        })
        addCards(resolt)
        updateKPIs(resolt)
        } else {
            return addCards(arr);
        }
     })
}

const sort = document.getElementById('sort')
export function sortby(arr){
    sort.addEventListener('change', ()=> {
        const décroissant = [...arr].sort((a,b) => b.price - a.price)
        const croissant = [...arr].sort((a,b) => a.price - b.price)
        const croissante = [...arr].sort((a,b) => b.quantity - a.quantity)
        const décroissante = [...arr].sort((a,b) => a.quantity - b.quantity)
        const AtoZ = [...arr].sort((a,b) => a.name.localeCompare(b.name))
        const ZtoA = [...arr].sort((a,b) => b.name.localeCompare(a.name))

        if (sort.value === "price-asc") {
            addCards(croissant)
        } else if (sort.value === "price-desc") {
            addCards(décroissant)
        } else if (sort.value === "qty-asc") {
            addCards(décroissante)
        } else if (sort.value === "qty-desc") {
            addCards(croissante)
        } else if (sort.value === "name-desc"){
            addCards(ZtoA)
        }else if(sort.value === "name-asc") {
           addCards(AtoZ)
        }
    })
}