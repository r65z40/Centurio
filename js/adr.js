/** ADR / Kemler / ONU search */
function initADR() {
    document.getElementById('btn-search-adr').addEventListener('click', searchADR);
    document.getElementById('danger-code').addEventListener('keypress', e => { if (e.key === 'Enter') searchADR(); });
    document.getElementById('onu-number').addEventListener('keypress', e => { if (e.key === 'Enter') searchADR(); });
}

function searchADR() {
    const dangerCode = document.getElementById('danger-code').value.trim().toUpperCase();
    const onuNum = document.getElementById('onu-number').value.trim();
    const adrCode = document.getElementById('adr-code').value;
    const panel = document.getElementById('adr-result');

    if (!dangerCode && !onuNum && !adrCode) {
        panel.style.display = 'block';
        panel.innerHTML = '<p class="error-msg">Saisissez un code Kemler, N&deg; ONU ou classe ADR.</p>';
        return;
    }

    let html = '';

    // Kemler code
    if (dangerCode && typeof KEMLER_CODES !== 'undefined') {
        const k = KEMLER_CODES[dangerCode];
        if (k) {
            html += `<div class="kemler-badge">${dangerCode}</div>`;
            html += `<p><b>${k.meaning}</b></p>`;
            if (k.digits) {
                html += '<div class="kemler-panel"><h4>Decomposition</h4><ul>';
                k.digits.forEach(d => { html += `<li>${d}</li>`; });
                html += '</ul></div>';
            }
            if (dangerCode.startsWith('X')) {
                html += '<div class="adr-precautions"><h4>Attention</h4><ul><li>X = Ne doit PAS etre mis en contact avec l\'eau</li></ul></div>';
            }
        } else {
            html += `<p class="error-msg">Code Kemler "${dangerCode}" non trouve.</p>`;
        }
    }

    // ONU
    if (onuNum && typeof ONU_DATABASE !== 'undefined') {
        const onu = ONU_DATABASE[onuNum];
        if (onu) {
            const dc = onu.class.split('.')[0];
            html += `<h3>N&deg; ONU ${onuNum}</h3>`;
            html += `<div class="result-grid">`;
            html += `<div class="result-item result-full"><span class="label">Matiere</span><span class="value">${onu.name}</span></div>`;
            html += `<div class="result-item"><span class="label">Classe</span><span class="value"><span class="danger-badge danger-${dc}">${onu.class}</span></span></div>`;
            html += `<div class="result-item"><span class="label">Danger</span><span class="value">${onu.danger}</span></div>`;
            html += '</div>';
            const ci = ADR_CLASSES[onu.class];
            if (ci) html += buildPrecautions(ci);
        } else {
            html += `<p class="error-msg">ONU ${onuNum} non trouve.</p>`;
        }
    }

    // Classe ADR
    if (adrCode) {
        const ci = ADR_CLASSES[adrCode];
        if (ci) {
            const dc = adrCode.split('.')[0];
            html += `<h3><span class="danger-badge danger-${dc}">Classe ${adrCode}</span> ${ci.name}</h3>`;
            html += `<p style="margin:0.5rem 0;color:var(--text-muted);font-size:0.9rem">${ci.description}</p>`;
            html += buildPrecautions(ci);
        }
    }

    panel.innerHTML = html;
    panel.style.display = 'block';
}

function buildPrecautions(ci) {
    let h = '<div class="adr-precautions"><h4>Precautions</h4><ul>';
    ci.precautions.forEach(p => { h += `<li>${p}</li>`; });
    return h + '</ul></div>';
}
