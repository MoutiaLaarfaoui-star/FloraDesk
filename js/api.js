export async function getPlants() {
  const response = await fetch('data/plants.json');
  const data = await response.json();
  return data.plants;
}

export async function getipa(city) {
    try {
        const res = await fetch(`https://customer-geocoding-api.open-meteo.com/v1/search?apikey=${city}&name=&count=1&language=en&format=json`)
    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }
    const data = await res.json();
    } catch (error) {
        console.error("Failed to fetch data:", error);
    }

}