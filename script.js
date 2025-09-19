const unsplashKey = 'YOUR_REAL_UNSPLASH_KEY';
const weatherKey = 'YOUR_REAL_OPENWEATHERMAP_KEY';

const form = document.getElementById('destination-form');
const input = document.getElementById('destination-input');
const photosBox = document.getElementById('photos');
const weatherBox = document.getElementById('weather');

form.onsubmit = async function(e) {
  e.preventDefault();
  const destination = input.value.trim();
  if (!destination) return;
  photosBox.innerHTML = 'Loading photos...';
  weatherBox.textContent = 'Loading weather...';
  fetchPhotos(destination);
  fetchWeather(destination);
};

async function fetchPhotos(destination) {
  try {
    const res = await fetch(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(destination)}&client_id=${unsplashKey}&per_page=6`);
    const data = await res.json();
    if (!Array.isArray(data.results) || !data.results.length) throw new Error('No photos found.');
    photosBox.innerHTML = '';
    data.results.forEach(photo => {
      const img = document.createElement('img');
      img.src = photo.urls.small;
      img.alt = destination;
      img.className = 'photo';
      photosBox.appendChild(img);
    });
  } catch (err) {
    photosBox.textContent = 'Error loading photos.';
  }
}

async function fetchWeather(destination) {
  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(destination)}&appid=${weatherKey}&units=metric`);
    const data = await res.json();
    if (data.cod !== "200" || !data.city) throw new Error(data.message);
    let html = `<b>Weather Forecast for ${data.city.name}, ${data.city.country}</b><br>`;
    data.list.slice(0, 5).forEach(item => {
      html += `${item.dt_txt.split(' ')[0]}: <b>${Math.round(item.main.temp)}°C</b>, ${item.weather[0].main}<br>`;
    });
    weatherBox.innerHTML = html;
  } catch (err) {
    weatherBox.textContent = 'Error loading weather.';
  }
}
