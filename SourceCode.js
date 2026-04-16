const apiKey = '0491e128071a58a5e34e0ebc239859aa';
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?q=';
const searchBox = document.querySelector('.search-box');
const searchButton = document.querySelector('.search-button');
const weather = document.querySelector('.weather');
const weatherContent = document.querySelector('.weather-content');

searchBox.addEventListener('keydown', (e) => {
	if (e.key === 'Enter') {
		searchButton.click();
	}
});

searchButton.addEventListener('click', async () => { 
	searchButton.classList.add('loading');

	// validate input first
	if (!searchBox.value.trim()) {
		searchButton.classList.remove('loading');
		searchBox.placeholder = 'No city entered. Please try again.';
		searchButton.classList.add('error');
		setTimeout(() => {
			searchBox.placeholder = 'Enter City Name';
			searchButton.classList.remove('error');
		}, 2000);

		return;
	}

	try {
		if (weather.classList.contains('show')) {
		weather.classList.remove('show'); // start closing
		weather.classList.add('hide');

		await new Promise(resolve => setTimeout(resolve, 1000));

		weather.classList.remove('hide');
		}
		await getWeather(searchBox.value);
	} catch (error) {
		searchButton.classList.add('error');
		searchBox.value = '';
		searchBox.placeholder = 'City not found. Please try again.';

		setTimeout(() => {
			searchButton.classList.remove('error');
			searchBox.placeholder = 'Enter City Name';
		}, 2000);
	} finally {
		searchButton.classList.remove('loading');
	}
});


async function getWeather(city) {
	const response = await fetch(`${apiUrl}${city}&appid=${apiKey}&units=metric`);
	var data = await response.json();
	console.log(data);
	document.getElementsByClassName('temp')[0].textContent = data.main.temp + '°C';
	document.getElementsByClassName('city')[0].textContent = data.name;
	document.getElementsByClassName('humidity')[0].textContent = data.main.humidity + '%';
	document.getElementsByClassName('wind')[0].textContent = data.wind.speed + ' km/h';
	
	const weatherDesc = data.weather[0].description.toLowerCase();

	if (weatherDesc.includes('snow')) {
    document.querySelector('.weather-icon').src = 'images/snow.png';
	} 
	else if (weatherDesc.includes('rain')) {
    document.querySelector('.weather-icon').src = 'images/rain.png';
	} 
	else if (weatherDesc.includes('drizzle')) {
    document.querySelector('.weather-icon').src = 'images/drizzle.png';
	} 
	else if (weatherDesc.includes('cloud')) {
    document.querySelector('.weather-icon').src = 'images/clouds.png';
	} 
	else if (weatherDesc.includes('clear')) {
    document.querySelector('.weather-icon').src = 'images/clear.png';
	} 
	else if (weatherDesc.includes('mist')) {
    document.querySelector('.weather-icon').src = 'images/mist.png';
	}
	
	weather.classList.add('show');
}
