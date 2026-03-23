/** Meteo via Open-Meteo (gratuit, sans cle API) */
function initWeather() {
    document.getElementById('btn-weather-refresh').addEventListener('click', loadWeather);
}

const WMO_ICONS = {0:'☀️',1:'🌤️',2:'⛅',3:'☁️',45:'🌫️',48:'🌫️',51:'🌦️',53:'🌦️',55:'🌧️',61:'🌧️',63:'🌧️',65:'🌧️',66:'🌨️',67:'🌨️',71:'❄️',73:'❄️',75:'❄️',77:'❄️',80:'🌦️',81:'🌧️',82:'⛈️',85:'❄️',86:'❄️',95:'⛈️',96:'⛈️',99:'⛈️'};
const WMO_DESC = {0:'Ciel degage',1:'Peu nuageux',2:'Partiellement nuageux',3:'Couvert',45:'Brouillard',48:'Brouillard givrant',51:'Bruine legere',53:'Bruine',55:'Bruine forte',61:'Pluie legere',63:'Pluie',65:'Pluie forte',66:'Pluie verglacante',67:'Pluie verglacante forte',71:'Neige legere',73:'Neige',75:'Neige forte',77:'Grains de neige',80:'Averses legeres',81:'Averses',82:'Averses violentes',85:'Averses de neige',86:'Averses de neige fortes',95:'Orage',96:'Orage avec grele',99:'Orage violent avec grele'};

function loadWeather() {
    const panel = document.getElementById('weather-result');
    panel.style.display = 'block';
    panel.innerHTML = '<div class="loading">Localisation et meteo</div>';

    geolocate().then(pos => {
        const [lat, lon] = pos;
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_gusts_10m,weather_code,apparent_temperature,precipitation&hourly=temperature_2m,weather_code,wind_speed_10m&forecast_days=1&timezone=auto`;
        return fetch(url).then(r => r.json());
    }).then(data => {
        const c = data.current;
        const wc = c.weather_code;
        let html = '<div class="weather-current">';
        html += `<span class="weather-icon">${WMO_ICONS[wc]||'🌡️'}</span>`;
        html += `<div><span class="weather-temp">${Math.round(c.temperature_2m)}°C</span><br><span class="weather-desc">${WMO_DESC[wc]||'Inconnu'}</span></div>`;
        html += '</div>';

        html += '<div class="weather-details">';
        html += detailItem('Ressenti', Math.round(c.apparent_temperature) + '°C');
        html += detailItem('Humidite', c.relative_humidity_2m + '%');
        html += detailItem('Vent', Math.round(c.wind_speed_10m) + ' km/h');
        html += detailItem('Rafales', Math.round(c.wind_gusts_10m) + ' km/h');
        html += detailItem('Precipitation', c.precipitation + ' mm');
        html += '</div>';

        // Alerte vent
        if (c.wind_gusts_10m > 60) {
            html += `<div class="wind-alert">⚠️ ALERTE VENT : rafales a ${Math.round(c.wind_gusts_10m)} km/h - Risque pour interventions en hauteur et feux de foret</div>`;
        }
        if (c.wind_speed_10m > 40) {
            html += `<div class="wind-alert">⚠️ Vent soutenu ${Math.round(c.wind_speed_10m)} km/h - Adapter la strategie d'attaque feu</div>`;
        }

        // Previsions horaires
        if (data.hourly) {
            const now = new Date();
            const nowH = now.getHours();
            html += '<h4 style="margin-top:0.8rem;color:var(--orange)">Previsions</h4>';
            html += '<div class="weather-forecast">';
            for (let i = 0; i < data.hourly.time.length && i < 12; i++) {
                const h = new Date(data.hourly.time[i]).getHours();
                if (h < nowH) continue;
                const wci = data.hourly.weather_code[i];
                html += `<div class="forecast-item"><div class="fc-time">${String(h).padStart(2,'0')}h</div><div class="fc-icon">${WMO_ICONS[wci]||'🌡️'}</div><div class="fc-temp">${Math.round(data.hourly.temperature_2m[i])}°</div></div>`;
            }
            html += '</div>';
        }

        panel.innerHTML = html;
    }).catch(err => {
        panel.innerHTML = `<p class="error-msg">Erreur meteo : ${err}</p>`;
    });
}

function detailItem(label, value) {
    return `<div class="weather-detail-item"><div class="wd-label">${label}</div><div class="wd-value">${value}</div></div>`;
}
