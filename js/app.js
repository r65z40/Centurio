/** Centurio - Main init + tabs + chrono + calls */

document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initMap();
    initADR();
    initPlate();
    initRescue();
    initWeather();
    initRiskMap();
    initLanceCalc();
    initChrono();
    initCalls();
});

// === TABS ===
function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
            if (tab.dataset.tab === 'map' && window._map) window._map.invalidateSize();
            if (tab.dataset.tab === 'risks' && window._riskMap) window._riskMap.invalidateSize();
        });
    });
}

// === CHRONO ===
let _chronoInterval = null, _chronoStart = null, _chronoRunning = false;
function initChrono() {
    document.getElementById('btn-chrono-toggle').addEventListener('click', () => {
        document.getElementById('chrono-modal').style.display = 'flex';
    });
    document.getElementById('btn-close-chrono').addEventListener('click', () => {
        document.getElementById('chrono-modal').style.display = 'none';
    });
    document.getElementById('btn-chrono-start').addEventListener('click', toggleChrono);
    document.getElementById('btn-chrono-reset').addEventListener('click', resetChrono);
    document.getElementById('chrono-float').addEventListener('click', () => {
        document.getElementById('chrono-modal').style.display = 'flex';
    });
}
function toggleChrono() {
    const btn = document.getElementById('btn-chrono-start');
    if (_chronoRunning) {
        clearInterval(_chronoInterval);
        _chronoRunning = false;
        btn.textContent = 'Reprendre';
    } else {
        if (!_chronoStart) _chronoStart = Date.now();
        else _chronoStart = Date.now() - _chronoElapsed();
        _chronoRunning = true;
        btn.textContent = 'Pause';
        document.getElementById('chrono-float').style.display = 'block';
        _chronoInterval = setInterval(updateChrono, 1000);
        updateChrono();
    }
}
function resetChrono() {
    clearInterval(_chronoInterval);
    _chronoRunning = false;
    _chronoStart = null;
    document.getElementById('btn-chrono-start').textContent = 'Demarrer';
    document.getElementById('chrono-big-display').textContent = '00:00:00';
    document.getElementById('chrono-display').textContent = '00:00:00';
    document.getElementById('chrono-float').style.display = 'none';
}
function _chronoElapsed() { return _chronoStart ? Date.now() - _chronoStart : 0; }
function updateChrono() {
    const ms = _chronoElapsed();
    const s = Math.floor(ms / 1000) % 60;
    const m = Math.floor(ms / 60000) % 60;
    const h = Math.floor(ms / 3600000);
    const t = [h, m, s].map(v => String(v).padStart(2, '0')).join(':');
    document.getElementById('chrono-big-display').textContent = t;
    document.getElementById('chrono-display').textContent = t;
}

// === APPELS RAPIDES ===
function initCalls() {
    document.getElementById('btn-calls').addEventListener('click', () => {
        document.getElementById('calls-modal').style.display = 'flex';
    });
    document.getElementById('btn-close-calls').addEventListener('click', () => {
        document.getElementById('calls-modal').style.display = 'none';
    });
}

// === UTILS ===
function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}
function geolocate() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) return reject('Geolocation non supportee');
        navigator.geolocation.getCurrentPosition(
            p => resolve([p.coords.latitude, p.coords.longitude]),
            e => reject(e.message),
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
        );
    });
}
