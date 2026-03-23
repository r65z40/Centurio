/** Carte & Hydrants */
let _map, _userMarker, _userPos, _hydrantMarkers = [], _routeCtrl, _selectedHydrant;

function initMap() {
    _map = L.map('map').setView([46.603, 1.888], 6);
    window._map = _map;
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap', maxZoom: 19
    }).addTo(_map);

    document.getElementById('btn-locate').addEventListener('click', locateUser);
    document.getElementById('btn-clear-route').addEventListener('click', clearRoute);
    document.getElementById('btn-navigate').addEventListener('click', navToHydrant);
    document.getElementById('btn-close-info').addEventListener('click', () => {
        document.getElementById('hydrant-info').style.display = 'none';
    });
    locateUser();
}

function locateUser() {
    const btn = document.getElementById('btn-locate');
    btn.textContent = 'Localisation...'; btn.disabled = true;
    geolocate().then(pos => {
        _userPos = pos;
        if (_userMarker) _userMarker.setLatLng(pos);
        else {
            _userMarker = L.marker(pos, {
                icon: L.divIcon({
                    className: 'position-icon', html: '', iconSize: [18,18], iconAnchor: [9,9]
                })
            }).addTo(_map).bindPopup('<b>Ma position</b>');
        }
        _map.setView(pos, 15);
        btn.textContent = 'Ma position'; btn.disabled = false;
        loadHydrants(pos[0], pos[1]);
    }).catch(() => { btn.textContent = 'Ma position'; btn.disabled = false; });
}

function loadHydrants(lat, lng) {
    _hydrantMarkers.forEach(m => _map.removeLayer(m));
    _hydrantMarkers = [];
    const countEl = document.getElementById('hydrant-count');
    countEl.textContent = 'Chargement...';
    const q = `[out:json][timeout:25];(node["emergency"="fire_hydrant"](around:2000,${lat},${lng}););out body;`;
    fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: 'data=' + encodeURIComponent(q) })
    .then(r => r.json()).then(data => {
        const h = data.elements || [];
        countEl.textContent = h.length + ' hydrants';
        h.forEach(hy => {
            const icon = L.divIcon({
                className: 'hydrant-icon',
                html: '<div style="background:#e74c3c;width:12px;height:12px;border-radius:50%;border:2px solid #c0392b;box-shadow:0 0 4px rgba(231,76,60,0.6)"></div>',
                iconSize: [12,12], iconAnchor: [6,6]
            });
            const m = L.marker([hy.lat, hy.lon], { icon }).addTo(_map).on('click', () => showHydrant(hy));
            _hydrantMarkers.push(m);
        });
    }).catch(() => { countEl.textContent = 'Erreur'; });
}

function showHydrant(h) {
    _selectedHydrant = h;
    const t = h.tags || {};
    const fields = [
        ['Type', t['fire_hydrant:type']||'N/A'], ['Diametre', t['fire_hydrant:diameter'] ? t['fire_hydrant:diameter']+' mm':'N/A'],
        ['Pression', t['fire_hydrant:pressure'] ? t['fire_hydrant:pressure']+' bar':'N/A'], ['Ref', t['ref']||'N/A']
    ];
    if (_userPos) { const d = getDistance(_userPos[0],_userPos[1],h.lat,h.lon); fields.push(['Distance', d<1000?Math.round(d)+' m':(d/1000).toFixed(1)+' km']); }
    document.getElementById('hydrant-details').innerHTML = fields.map(f => `<div class="detail-row"><span class="detail-label">${f[0]}</span><span>${f[1]}</span></div>`).join('');
    document.getElementById('hydrant-info').style.display = 'block';
}

function navToHydrant() {
    if (!_selectedHydrant || !_userPos) return;
    clearRoute();
    _routeCtrl = L.Routing.control({
        waypoints: [L.latLng(_userPos[0],_userPos[1]), L.latLng(_selectedHydrant.lat,_selectedHydrant.lon)],
        routeWhileDragging: false, addWaypoints: false,
        lineOptions: { styles: [{ color: '#e67e22', weight: 5, opacity: 0.8 }] },
        createMarker: () => null
    }).addTo(_map);
    document.getElementById('btn-clear-route').style.display = 'inline-block';
    document.getElementById('hydrant-info').style.display = 'none';
}

function clearRoute() {
    if (_routeCtrl) { _map.removeControl(_routeCtrl); _routeCtrl = null; }
    document.getElementById('btn-clear-route').style.display = 'none';
}
