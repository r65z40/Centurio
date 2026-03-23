/** Carte des risques : SEVESO + lignes HT */
let _riskMap, _sevesoLayer, _hvLayer, _riskUserMarker;

function initRiskMap() {
    _riskMap = L.map('risk-map').setView([46.603, 1.888], 6);
    window._riskMap = _riskMap;
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap', maxZoom: 19
    }).addTo(_riskMap);

    _sevesoLayer = L.layerGroup().addTo(_riskMap);
    _hvLayer = L.layerGroup().addTo(_riskMap);

    document.getElementById('btn-risk-locate').addEventListener('click', riskLocate);
    document.getElementById('toggle-seveso').addEventListener('change', e => {
        e.target.checked ? _riskMap.addLayer(_sevesoLayer) : _riskMap.removeLayer(_sevesoLayer);
    });
    document.getElementById('toggle-hv').addEventListener('change', e => {
        e.target.checked ? _riskMap.addLayer(_hvLayer) : _riskMap.removeLayer(_hvLayer);
    });
}

function riskLocate() {
    const btn = document.getElementById('btn-risk-locate');
    btn.textContent = 'Localisation...'; btn.disabled = true;
    geolocate().then(pos => {
        if (_riskUserMarker) _riskUserMarker.setLatLng(pos);
        else {
            _riskUserMarker = L.marker(pos, {
                icon: L.divIcon({ className: 'position-icon', html: '', iconSize: [18,18], iconAnchor: [9,9] })
            }).addTo(_riskMap);
        }
        _riskMap.setView(pos, 12);
        btn.textContent = 'Ma position'; btn.disabled = false;
        loadSeveso(pos[0], pos[1]);
        loadHighVoltage(pos[0], pos[1]);
    }).catch(() => { btn.textContent = 'Ma position'; btn.disabled = false; });
}

function loadSeveso(lat, lng) {
    _sevesoLayer.clearLayers();
    // Overpass: industrial sites tagged SEVESO or major_hazard
    const q = `[out:json][timeout:30];(
        node["industrial"="chemical"](around:20000,${lat},${lng});
        way["industrial"="chemical"](around:20000,${lat},${lng});
        node["hazard"="yes"](around:20000,${lat},${lng});
        way["hazard"="yes"](around:20000,${lat},${lng});
        node["name"~"SEVESO",i](around:20000,${lat},${lng});
        way["name"~"SEVESO",i](around:20000,${lat},${lng});
        node["industrial"="oil"](around:20000,${lat},${lng});
        way["industrial"="oil"](around:20000,${lat},${lng});
        node["industrial"="gas"](around:20000,${lat},${lng});
        way["industrial"="gas"](around:20000,${lat},${lng});
        node["man_made"="petroleum_well"](around:20000,${lat},${lng});
        node["man_made"="storage_tank"]["content"~"gas|fuel|chemical",i](around:20000,${lat},${lng});
    );out center;`;

    fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: 'data=' + encodeURIComponent(q) })
    .then(r => r.json()).then(data => {
        (data.elements || []).forEach(el => {
            const lt = el.lat || (el.center && el.center.lat);
            const ln = el.lon || (el.center && el.center.lon);
            if (!lt || !ln) return;
            const t = el.tags || {};
            const name = t.name || t.operator || 'Site industriel';
            const isHigh = (t.hazard === 'major' || (t.name && t.name.toUpperCase().includes('SEVESO')));
            const icon = L.divIcon({
                className: isHigh ? 'seveso-icon-high' : 'seveso-icon-low',
                html: '', iconSize: isHigh ? [14,14] : [12,12], iconAnchor: isHigh ? [7,7] : [6,6]
            });
            L.marker([lt, ln], { icon }).addTo(_sevesoLayer)
                .bindPopup(`<b>${name}</b><br>${t.industrial||t['man_made']||'Zone a risque'}<br>${isHigh?'<span style="color:#e74c3c;font-weight:700">SEVESO seuil haut</span>':'<span style="color:#f39c12;font-weight:700">Site industriel / SEVESO seuil bas</span>'}`);
        });
    }).catch(e => console.error('SEVESO load error:', e));
}

function loadHighVoltage(lat, lng) {
    _hvLayer.clearLayers();
    const q = `[out:json][timeout:30];(
        way["power"="line"]["voltage"~"[0-9]{5,}"](around:15000,${lat},${lng});
        node["power"="tower"](around:15000,${lat},${lng});
        node["power"="sub_station"](around:15000,${lat},${lng});
        way["power"="substation"](around:15000,${lat},${lng});
    );out geom;`;

    fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: 'data=' + encodeURIComponent(q) })
    .then(r => r.json()).then(data => {
        (data.elements || []).forEach(el => {
            if (el.type === 'way' && el.geometry) {
                const coords = el.geometry.map(p => [p.lat, p.lon]);
                const t = el.tags || {};
                const voltage = t.voltage ? (parseInt(t.voltage)/1000) + ' kV' : 'HT';
                L.polyline(coords, { color: '#8e44ad', weight: 3, opacity: 0.7, dashArray: '8,4' })
                    .addTo(_hvLayer)
                    .bindPopup(`<b>Ligne haute tension</b><br>${voltage}<br>Operateur: ${t.operator||'N/A'}`);
            } else if (el.type === 'node' && el.tags && el.tags.power === 'sub_station') {
                L.circleMarker([el.lat, el.lon], { radius: 6, color: '#8e44ad', fillColor: '#9b59b6', fillOpacity: 0.7 })
                    .addTo(_hvLayer)
                    .bindPopup(`<b>Poste electrique</b><br>${el.tags.name||''}`);
            }
        });
    }).catch(e => console.error('HV load error:', e));
}
