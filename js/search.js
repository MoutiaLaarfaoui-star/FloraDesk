

import { addCards, updateKPIs } from './state.js';

const filterByCategory = document.getElementById('category');
const searchInput = document.getElementById('search');
const sortSelect = document.getElementById('sort');

const categoryMap = {
    indoor: "Plante d'intérieur",
    aromatic: "Aromatique",
    fruit_tree: "Arbre fruitier",
    succulent: "Succulente",
    ornementale: "Plante ornementale"
};

export function initFilters(arr) {
    function applyAllFilters() {
        let result = [...arr];

        
        const selectedCategory = filterByCategory.value;
        if (selectedCategory !== 'all' && categoryMap[selectedCategory]) {
            result = result.filter(plant => plant.category === categoryMap[selectedCategory]);
        }

        
        const query = searchInput.value.trim().toLowerCase();
        if (query) {
            result = result.filter(plant => plant.name.toLowerCase().includes(query));
        }

        
        const sortValue = sortSelect.value;
        if (sortValue === "price-asc") {
            result.sort((a, b) => a.price - b.price);
        } else if (sortValue === "price-desc") {
            result.sort((a, b) => b.price - a.price);
        } else if (sortValue === "qty-asc") {
            result.sort((a, b) => a.quantity - b.quantity);
        } else if (sortValue === "qty-desc") {
            result.sort((a, b) => b.quantity - a.quantity);
        } else if (sortValue === "name-asc") {
            result.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortValue === "name-desc") {
            result.sort((a, b) => b.name.localeCompare(a.name));
        }

        
        addCards(result);
        updateKPIs(result);
    }

    
    filterByCategory.addEventListener('change', applyAllFilters);
    searchInput.addEventListener('input', applyAllFilters);
    sortSelect.addEventListener('change', applyAllFilters);
}