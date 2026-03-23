/** Calcul debit/pression lance incendie */
function initLanceCalc() {
    document.getElementById('lance-type').addEventListener('change', e => {
        document.getElementById('custom-lance-group').style.display = e.target.value === 'custom' ? 'block' : 'none';
    });
    document.getElementById('btn-calc-lance').addEventListener('click', calcLance);
}

function calcLance() {
    const panel = document.getElementById('lance-result');
    const type = document.getElementById('lance-type').value;
    const pressure = parseFloat(document.getElementById('lance-pressure').value) || 6;
    const hoseLen = parseFloat(document.getElementById('hose-length').value) || 100;
    const hoseDiam = parseInt(document.getElementById('hose-diameter').value) || 70;

    let flowRate;
    if (type === 'custom') {
        const diam = parseFloat(document.getElementById('lance-diameter').value);
        if (!diam) { panel.style.display = 'block'; panel.innerHTML = '<p class="error-msg">Saisissez le diametre.</p>'; return; }
        // Q = K * d^2 * sqrt(P) avec K ~ 0.067 pour lance standard
        flowRate = 0.067 * diam * diam * Math.sqrt(pressure);
    } else {
        flowRate = parseInt(type);
    }

    // Pertes de charge : J = (Q^2 * L) / (K * D^5)
    // Coefficients simplifies pour tuyaux SP
    const coefMap = { 45: 1600, 70: 52000, 110: 900000 };
    const K = coefMap[hoseDiam] || 52000;
    const Qm3h = flowRate * 0.06; // L/min -> m3/h
    const pdc = (Qm3h * Qm3h * hoseLen) / (K);

    // Pression a la pompe
    const pumpPressure = pressure + pdc;

    // Autonomie citerne (ex: 3000L)
    const autoMin3000 = flowRate > 0 ? Math.round(3000 / flowRate) : 0;
    const autoMin6000 = flowRate > 0 ? Math.round(6000 / flowRate) : 0;

    let html = '<h3>Resultats</h3>';
    html += '<div class="weather-details">';
    html += detailCalc('Debit lance', Math.round(flowRate) + ' L/min');
    html += detailCalc('Pression lance', pressure + ' bar');
    html += detailCalc('Pertes de charge', pdc.toFixed(1) + ' bar');
    html += detailCalc('Pression pompe', pumpPressure.toFixed(1) + ' bar');
    html += detailCalc('Autonomie 3000L', autoMin3000 + ' min');
    html += detailCalc('Autonomie 6000L', autoMin6000 + ' min');
    html += '</div>';

    if (pumpPressure > 15) {
        html += '<div class="wind-alert">⚠️ Pression pompe elevee (' + pumpPressure.toFixed(1) + ' bar) - Verifier la capacite de la pompe</div>';
    }
    if (pdc > 5) {
        html += '<div class="wind-alert">⚠️ Pertes de charge importantes - Envisager un diametre de tuyau superieur</div>';
    }

    panel.innerHTML = html;
    panel.style.display = 'block';
}

function detailCalc(label, value) {
    return `<div class="weather-detail-item"><div class="wd-label">${label}</div><div class="wd-value">${value}</div></div>`;
}
