/** Fiches techniques vehicules desincarceration */
function initRescue() {
    const brandSel = document.getElementById('rescue-brand');
    const modelSel = document.getElementById('rescue-model');

    Object.keys(RESCUE_DATABASE).sort().forEach(b => {
        brandSel.appendChild(new Option(b, b));
    });

    brandSel.addEventListener('change', () => {
        modelSel.innerHTML = '<option value="">-- Modele --</option>';
        modelSel.disabled = true;
        if (!brandSel.value) return;
        const models = RESCUE_DATABASE[brandSel.value];
        Object.keys(models).forEach(m => modelSel.appendChild(new Option(m, m)));
        modelSel.disabled = false;
    });

    document.getElementById('btn-search-rescue').addEventListener('click', showRescueSheet);
}

function showRescueSheet() {
    const brand = document.getElementById('rescue-brand').value;
    const model = document.getElementById('rescue-model').value;
    const panel = document.getElementById('rescue-result');

    if (!brand || !model) { panel.style.display = 'block'; panel.innerHTML = '<p class="error-msg">Selectionnez marque et modele.</p>'; return; }

    const v = RESCUE_DATABASE[brand][model];
    if (!v) { panel.style.display = 'block'; panel.innerHTML = '<p class="error-msg">Fiche non trouvee.</p>'; return; }

    let html = `<h3>${brand} ${model}</h3>`;

    // Energies
    html += '<div style="margin-bottom:0.6rem">';
    v.energy.forEach(e => {
        const cls = e.toLowerCase().includes('electri') ? 'energy-electrique' : e.toLowerCase().includes('hybri') ? 'energy-hybride' :
            e.toLowerCase().includes('diesel') ? 'energy-diesel' : e.toLowerCase().includes('gpl') ? 'energy-gpl' : 'energy-essence';
        html += `<span class="rescue-energy-badge ${cls}">${e}</span>`;
    });
    html += '</div>';

    // HV warning
    if (v.high_voltage) {
        html += `<div class="rescue-warning"><h4>HAUTE TENSION</h4><ul class="rescue-list">`;
        html += `<li><span class="item-label">Tension</span><span class="item-value">${v.battery.voltage}</span></li>`;
        if (v.hv_cable_color) html += `<li><span class="item-label">Cables HV</span><span class="item-value" style="color:#ff6600">Couleur ${v.hv_cable_color}</span></li>`;
        if (v.hv_disconnect) html += `<li><span class="item-label">Coupure HV</span><span class="item-value">${v.hv_disconnect}</span></li>`;
        html += '</ul></div>';
    }

    // Batterie
    html += section('Batterie 12V', [['Position', v.battery.location], ['Type', v.battery.type]]);

    // Airbags
    html += `<div class="rescue-section"><h4><span class="section-icon">💥</span> Airbags (${v.airbags.count})</h4><ul class="rescue-list">`;
    v.airbags.list.forEach(a => { html += `<li><span class="item-value">${a}</span></li>`; });
    html += '</ul></div>';

    // Pretensionneurs
    html += section('Pretensionneurs', [[`${v.pretensioners.count} pretensionneurs`, v.pretensioners.locations]]);

    // Reservoir
    html += section('Reservoir / Batterie', [['Position', v.fuel_tank.location], ['Capacite', v.fuel_tank.capacity], ['Type', v.fuel_tank.material]]);

    // Renforts
    html += `<div class="rescue-section"><h4><span class="section-icon">🛡️</span> Renforts de structure</h4><ul class="rescue-list">`;
    v.reinforcements.forEach(r => { html += `<li><span class="item-value">${r}</span></li>`; });
    html += '</ul></div>';

    // Points de coupe
    html += `<div class="rescue-section"><h4><span class="section-icon">✂️</span> Points de coupe</h4><ul class="rescue-list">`;
    v.cut_points.forEach(c => { html += `<li><span class="item-value">${c}</span></li>`; });
    html += '</ul></div>';

    // Warnings
    if (v.special_warnings && v.special_warnings.length) {
        html += `<div class="rescue-warning"><h4>⚠️ Alertes speciales</h4><ul class="rescue-list">`;
        v.special_warnings.forEach(w => { html += `<li><span class="item-value">${w}</span></li>`; });
        html += '</ul></div>';
    }

    panel.innerHTML = html;
    panel.style.display = 'block';
}

function section(title, rows) {
    let h = `<div class="rescue-section"><h4>${title}</h4><ul class="rescue-list">`;
    rows.forEach(([l,v]) => { h += `<li><span class="item-label">${l}</span><span class="item-value">${v}</span></li>`; });
    return h + '</ul></div>';
}
