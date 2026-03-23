/** Plaque immatriculation */
function initPlate() {
    document.getElementById('btn-search-plate').addEventListener('click', searchPlate);
    document.getElementById('plate-input').addEventListener('keypress', e => { if (e.key === 'Enter') searchPlate(); });
}

function searchPlate() {
    const raw = document.getElementById('plate-input').value.trim().toUpperCase();
    const panel = document.getElementById('plate-result');
    if (!raw) { panel.style.display = 'block'; panel.innerHTML = '<p class="error-msg">Saisissez une plaque.</p>'; return; }

    const plate = raw.replace(/[-\s]/g, '');
    panel.style.display = 'block';
    panel.innerHTML = '<div class="loading">Recherche</div>';

    fetch(`https://api.apiplaqueimmatriculation.com/plaque?immatriculation=${encodeURIComponent(plate)}&token=TokenDemo2026B&pays=FR`)
    .then(r => r.json()).then(res => {
        if (res.code_erreur !== 200 || !res.data || res.data.erreur) {
            panel.innerHTML = `<p class="error-msg">${res.data?.erreur || 'Non trouve'}</p>`; return;
        }
        const d = res.data;
        let html = '';
        if (d.photo_modele) html += `<img src="${d.photo_modele}" alt="${d.marque}" style="width:100%;max-height:180px;object-fit:contain;border-radius:8px;margin-bottom:0.6rem;background:#222" />`;
        html += `<h3>${d.marque} ${d.modele}</h3><div class="result-grid">`;
        [['Immat', d.immat], ['Circulation', d.date1erCir_fr], ['Energie', d.energieNGC||d.type_moteur],
         ['Puissance', d.puisFisc?d.puisFisc+' CV':''], ['Cylindree', d.ccm], ['Boite', d.boite_vitesse==='A'?'Auto':d.boite_vitesse==='M'?'Manuelle':d.boite_vitesse],
         ['Carrosserie', d.carrosserie], ['PTAC', d.ptac], ['VIN', d.vin]
        ].forEach(([l,v]) => { if (v) html += `<div class="result-item"><span class="label">${l}</span><span class="value">${v}</span></div>`; });
        html += '</div>';
        panel.innerHTML = html;
    }).catch(() => { panel.innerHTML = '<p class="error-msg">Erreur de connexion.</p>'; });
}
