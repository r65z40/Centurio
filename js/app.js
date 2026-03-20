/**
 * Centurio - Application d'assistance pompiers
 */

// ==========================================
// INITIALISATION
// ==========================================
let map;
let userMarker;
let userPosition;
let hydrantMarkers = [];
let routingControl;
let selectedHydrant = null;

document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initMap();
    initADR();
    initPlate();
});

// ==========================================
// NAVIGATION PAR ONGLETS
// ==========================================
function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            const target = document.getElementById('tab-' + tab.dataset.tab);
            target.classList.add('active');
            if (tab.dataset.tab === 'map' && map) {
                map.invalidateSize();
            }
        });
    });
}

// ==========================================
// CARTE & HYDRANTS
// ==========================================
function initMap() {
    // Initialiser la carte centree sur la France
    map = L.map('map').setView([46.603354, 1.888334], 6);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19
    }).addTo(map);

    // Bouton geolocalisation
    document.getElementById('btn-locate').addEventListener('click', geolocateUser);
    document.getElementById('btn-clear-route').addEventListener('click', clearRoute);
    document.getElementById('btn-navigate').addEventListener('click', navigateToHydrant);
    document.getElementById('btn-close-info').addEventListener('click', closeHydrantInfo);

    // Tenter la geolocalisation automatiquement
    geolocateUser();
}

function geolocateUser() {
    const btn = document.getElementById('btn-locate');
    btn.textContent = 'Localisation...';
    btn.disabled = true;

    if (!navigator.geolocation) {
        btn.textContent = 'Non supporte';
        btn.disabled = false;
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            userPosition = [lat, lng];

            // Placer le marqueur utilisateur
            if (userMarker) {
                userMarker.setLatLng(userPosition);
            } else {
                userMarker = L.marker(userPosition, {
                    icon: L.divIcon({
                        className: 'user-marker',
                        html: '<div style="background:#3498db;width:16px;height:16px;border-radius:50%;border:3px solid white;box-shadow:0 0 8px rgba(52,152,219,0.8);"></div>',
                        iconSize: [16, 16],
                        iconAnchor: [8, 8]
                    })
                }).addTo(map).bindPopup('<b>Ma position</b>');
            }

            map.setView(userPosition, 15);
            btn.textContent = 'Ma position';
            btn.disabled = false;

            // Charger les hydrants autour
            loadHydrants(lat, lng);
        },
        (error) => {
            btn.textContent = 'Ma position';
            btn.disabled = false;
            alert('Impossible de vous localiser : ' + error.message);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
    );
}

function loadHydrants(lat, lng) {
    // Nettoyer les anciens marqueurs
    hydrantMarkers.forEach(m => map.removeLayer(m));
    hydrantMarkers = [];

    const countEl = document.getElementById('hydrant-count');
    countEl.textContent = 'Chargement...';

    // Requete Overpass API pour les poteaux incendie dans un rayon de 2km
    const radius = 2000;
    const query = `
        [out:json][timeout:25];
        (
            node["emergency"="fire_hydrant"](around:${radius},${lat},${lng});
        );
        out body;
    `;

    fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        body: 'data=' + encodeURIComponent(query)
    })
    .then(res => res.json())
    .then(data => {
        const hydrants = data.elements || [];
        countEl.textContent = hydrants.length + ' hydrants';

        hydrants.forEach(h => {
            const hydrantIcon = L.divIcon({
                className: 'hydrant-icon',
                html: '<div style="background:#e74c3c;width:12px;height:12px;border-radius:50%;border:2px solid #c0392b;box-shadow:0 0 4px rgba(231,76,60,0.6);"></div>',
                iconSize: [12, 12],
                iconAnchor: [6, 6]
            });

            const marker = L.marker([h.lat, h.lon], { icon: hydrantIcon })
                .addTo(map)
                .on('click', () => showHydrantInfo(h));

            hydrantMarkers.push(marker);
        });
    })
    .catch(err => {
        console.error('Erreur chargement hydrants:', err);
        countEl.textContent = 'Erreur chargement';
    });
}

function showHydrantInfo(hydrant) {
    selectedHydrant = hydrant;
    const details = document.getElementById('hydrant-details');
    const tags = hydrant.tags || {};

    let html = '';
    const fields = [
        { label: 'Type', value: tags['fire_hydrant:type'] || 'Non renseigne' },
        { label: 'Diametre', value: tags['fire_hydrant:diameter'] ? tags['fire_hydrant:diameter'] + ' mm' : 'Non renseigne' },
        { label: 'Pression', value: tags['fire_hydrant:pressure'] ? tags['fire_hydrant:pressure'] + ' bar' : 'Non renseigne' },
        { label: 'Position', value: tags['fire_hydrant:position'] || 'Non renseigne' },
        { label: 'Ref', value: tags['ref'] || 'Non renseigne' },
        { label: 'Operateur', value: tags['operator'] || 'Non renseigne' }
    ];

    fields.forEach(f => {
        html += `<div class="detail-row"><span class="detail-label">${f.label}</span><span>${f.value}</span></div>`;
    });

    // Distance si on a la position utilisateur
    if (userPosition) {
        const dist = getDistance(userPosition[0], userPosition[1], hydrant.lat, hydrant.lon);
        html += `<div class="detail-row"><span class="detail-label">Distance</span><span>${dist < 1000 ? Math.round(dist) + ' m' : (dist / 1000).toFixed(1) + ' km'}</span></div>`;
    }

    details.innerHTML = html;
    document.getElementById('hydrant-info').style.display = 'block';
}

function closeHydrantInfo() {
    document.getElementById('hydrant-info').style.display = 'none';
    selectedHydrant = null;
}

function navigateToHydrant() {
    if (!selectedHydrant || !userPosition) {
        alert('Position utilisateur ou hydrant non disponible');
        return;
    }

    clearRoute();

    routingControl = L.Routing.control({
        waypoints: [
            L.latLng(userPosition[0], userPosition[1]),
            L.latLng(selectedHydrant.lat, selectedHydrant.lon)
        ],
        routeWhileDragging: false,
        addWaypoints: false,
        lineOptions: {
            styles: [{ color: '#e67e22', weight: 5, opacity: 0.8 }]
        },
        show: true,
        createMarker: () => null
    }).addTo(map);

    document.getElementById('btn-clear-route').style.display = 'inline-block';
    closeHydrantInfo();
}

function clearRoute() {
    if (routingControl) {
        map.removeControl(routingControl);
        routingControl = null;
    }
    document.getElementById('btn-clear-route').style.display = 'none';
}

function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ==========================================
// CODES ADR / N° ONU
// ==========================================
function initADR() {
    document.getElementById('btn-search-adr').addEventListener('click', searchADR);
    document.getElementById('onu-number').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchADR();
    });
}

function searchADR() {
    const adrCode = document.getElementById('adr-code').value;
    const onuNumber = document.getElementById('onu-number').value.trim();
    const resultPanel = document.getElementById('adr-result');

    if (!adrCode && !onuNumber) {
        resultPanel.style.display = 'block';
        resultPanel.innerHTML = '<p class="error-msg">Veuillez saisir un code ADR ou un numero ONU.</p>';
        return;
    }

    let html = '';

    // Recherche par N° ONU
    if (onuNumber) {
        const onu = ONU_DATABASE[onuNumber];
        if (onu) {
            const classInfo = ADR_CLASSES[onu.class];
            const dangerClass = onu.class.split('.')[0];
            html += `
                <h3>N&deg; ONU ${onuNumber}</h3>
                <div class="result-grid">
                    <div class="result-item result-full">
                        <span class="label">Matiere</span>
                        <span class="value">${onu.name}</span>
                    </div>
                    <div class="result-item">
                        <span class="label">Classe ADR</span>
                        <span class="value"><span class="danger-badge danger-${dangerClass}">${onu.class}</span></span>
                    </div>
                    <div class="result-item">
                        <span class="label">Danger</span>
                        <span class="value">${onu.danger}</span>
                    </div>
                </div>
            `;
            if (classInfo) {
                html += buildPrecautions(classInfo);
            }
        } else {
            html += `<p class="error-msg">Numero ONU ${onuNumber} non trouve dans la base de donnees.</p>`;
        }
    }

    // Recherche par classe ADR
    if (adrCode) {
        const classInfo = ADR_CLASSES[adrCode];
        if (classInfo) {
            const dangerClass = adrCode.split('.')[0];
            html += `
                <h3><span class="danger-badge danger-${dangerClass}">Classe ${adrCode}</span> ${classInfo.name}</h3>
                <p style="margin: 0.5rem 0; color: var(--text-muted); font-size: 0.9rem;">${classInfo.description}</p>
            `;
            html += buildPrecautions(classInfo);
        }
    }

    resultPanel.innerHTML = html;
    resultPanel.style.display = 'block';
}

function buildPrecautions(classInfo) {
    let html = '<div class="adr-precautions"><h4>Precautions d\'intervention</h4><ul>';
    classInfo.precautions.forEach(p => {
        html += `<li>${p}</li>`;
    });
    html += '</ul></div>';
    return html;
}

// ==========================================
// PLAQUE D'IMMATRICULATION
// ==========================================
function initPlate() {
    document.getElementById('btn-search-plate').addEventListener('click', searchPlate);
    document.getElementById('plate-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchPlate();
    });
}

function searchPlate() {
    const plateInput = document.getElementById('plate-input').value.trim().toUpperCase();
    const resultPanel = document.getElementById('plate-result');

    if (!plateInput) {
        resultPanel.style.display = 'block';
        resultPanel.innerHTML = '<p class="error-msg">Veuillez saisir une plaque d\'immatriculation.</p>';
        return;
    }

    // Formater la plaque (enlever les tirets et espaces pour l'API)
    const plate = plateInput.replace(/[-\s]/g, '');

    resultPanel.style.display = 'block';
    resultPanel.innerHTML = '<div class="loading">Recherche en cours</div>';

    const url = `https://api.apiplaqueimmatriculation.com/plaque?immatriculation=${encodeURIComponent(plate)}&token=TokenDemo2026B&pays=FR`;

    fetch(url)
        .then(res => res.json())
        .then(response => {
            if (response.code_erreur !== 200 || !response.data || response.data.erreur) {
                resultPanel.innerHTML = `<p class="error-msg">Erreur : ${response.data?.erreur || 'Vehicule non trouve'}</p>`;
                return;
            }

            const d = response.data;
            let html = '';

            // Photo du vehicule
            if (d.photo_modele) {
                html += `<img src="${d.photo_modele}" alt="${d.marque} ${d.modele}" class="vehicle-photo" />`;
            }

            html += `<h3>${d.marque} ${d.modele}</h3>`;
            html += '<div class="result-grid">';

            const fields = [
                { label: 'Immatriculation', value: d.immat },
                { label: 'Pays', value: d.pays },
                { label: 'Version', value: d.version },
                { label: 'Mise en circulation', value: d.date1erCir_fr },
                { label: 'Energie', value: d.energieNGC || d.type_moteur },
                { label: 'Puissance fiscale', value: d.puisFisc ? d.puisFisc + ' CV' : '' },
                { label: 'Puissance reelle', value: d.puisFiscReelCH },
                { label: 'Cylindree', value: d.ccm },
                { label: 'Cylindres', value: d.cylindres },
                { label: 'Boite de vitesse', value: d.boite_vitesse === 'A' ? 'Automatique' : d.boite_vitesse === 'M' ? 'Manuelle' : d.boite_vitesse },
                { label: 'Transmission', value: d.type_transmission },
                { label: 'Carrosserie', value: d.carrosserie },
                { label: 'Genre', value: d.genreVCGNGC },
                { label: 'Passagers', value: d.nr_passagers },
                { label: 'Poids (PTAC)', value: d.ptac },
                { label: 'VIN', value: d.vin },
                { label: 'Type Mine/CNIT', value: d.type_mine },
                { label: 'Code moteur', value: d.code_moteur },
            ];

            fields.forEach(f => {
                if (f.value) {
                    html += `<div class="result-item"><span class="label">${f.label}</span><span class="value">${f.value}</span></div>`;
                }
            });

            html += '</div>';
            resultPanel.innerHTML = html;
        })
        .catch(err => {
            console.error('Erreur API plaque:', err);
            resultPanel.innerHTML = '<p class="error-msg">Erreur de connexion au service. Verifiez votre connexion internet.</p>';
        });
}
