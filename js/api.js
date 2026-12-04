export async function getPlants() {
  const response = await fetch('data/plants.json');
  const data = await response.json();
  return data.plants;
}

export async function getLatitude(city) {
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr&format=json`
    );

    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }

    const data = await res.json();

    if (!data.results || data.results.length === 0) {
      throw new Error("Ville introuvable");
    }

    const latitude = Number(data.results[0].latitude);
    return latitude;
  } catch (error) {
    console.error("Failed to get coordinates:", error);
    return null;
  }
}

export async function getLongitude(city) {
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr&format=json`
    );

    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }

    const data = await res.json();
    
    if (!data.results || data.results.length === 0) {
      throw new Error("Ville introuvable");
    }
    
    const longitude = Number(data.results[0].longitude);
    return longitude;
  } catch (error) {
    const ville = document.getElementById('ville-error')
    console.error("Failed to get coordinates:", error);
    ville.classList.remove('hidden') 
    return null;
  }
}

export async function getMethieo(lat, long){
    
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,precipitation,wind_speed_10m`)
    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }
    const data = await res.json();
    return data;
}

export async function getcity(city) {
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr&format=json`
    );

    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }

    const data = await res.json();
    
    if (!data.results || data.results.length === 0) {
      throw new Error("Ville introuvable");
    }
    
   
    return data.results[0];
  } catch (error) {
    console.error("Failed to get coordinates:", error);
    return null;
  }
}