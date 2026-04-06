function calculeaza() {
    let brut = Number(document.getElementById('sumaBruta').value);
    let cas = brut * 0.25;
    let casss = brut * 0.10;
    let impozit = (brut - cas - casss) * 0.10;
    let net = brut - cas - casss - impozit;
    document.getElementById('rezultatCAS').innerText = "CAS (25%) este: " + cas.toFixed(2) + " RON";
    document.getElementById('rezultatCASS').innerText = "CASS (10%) este: " + casss.toFixed(2) + " RON";
    document.getElementById('rezultatImpozit').innerText = "Impozit (10%) este: " + impozit.toFixed(2) + " RON";
    document.getElementById('rezultatNet').innerText = "Salariu net este: " + net.toFixed(2) + " RON";
}

