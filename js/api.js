export async function getPlants() {
  const response = await fetch('data/plants.json');
  const data = await response.json();
  return data.plants;
}

console.log(getPlants());