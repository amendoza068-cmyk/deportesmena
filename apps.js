// ======================= app.js =======================
// Lógica del "Hacer pedido" para playeras.
// Lee el formulario, calcula total (modelo * cantidad + extras + envío)
// y muestra un resumen en pantalla.

/** Utilidad: formatea a moneda MXN */
function toMXN(num) {
    return Number(num || 0).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
}

/** Utilidad: toma precio desde data-precio (en selects/checks) o value */
function getPrecioFromElement(el) {
    if (!el) return 0;

    // Primero intentar desde data-precio (para checkboxes y <option> seleccionada)
    let rawPrice = el.dataset?.precio;

    // Si no está en data-precio, intentar desde el 'value' (para <select>)
    if (typeof rawPrice === 'undefined') {
        rawPrice = el.value;
    }

    // Convertir a número
    const price = Number(rawPrice);
    return isNaN(price) ? 0 : price;
}

// =====================================================
// === INICIO DE LA LÓGICA PRINCIPAL ===
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
    // Referencias a elementos
    const form = document.getElementById('formPedido');
    const outNombre = document.getElementById('outNombre');
    const outLista = document.getElementById('outLista');
    const outTotal = document.getElementById('outTotal');
    const resumenPedido = document.getElementById('resumenPedido');

    // Banner promo
    const btnPromo = document.getElementById('btnPromo');
    const banner = document.getElementById('banner');

    // === Mostrar/Ocultar banner ===
    if (btnPromo && banner) {
        btnPromo.addEventListener('click', () => {
            const visible = banner.style.display !== 'none';
            banner.style.display = visible ? 'none' : 'block';
            btnPromo.textContent = visible ? 'Mostrar Promo' : 'Ocultar Promo';
        });
    }

    // === Lógica del formulario ===
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Evita recargar la página

            // 1) Leemos campos base
            const nombre = document.getElementById('nombreCliente').value.trim();
            const selModelo = document.getElementById('selModelo');
            const selTalla = document.getElementById('selTalla');
            const selColor = document.getElementById('selColor');
            const cantidad = Number(document.getElementById('inpCantidad').value || 0);

            // Validación mínima
            if (!nombre || !selModelo.value || !selTalla.value || !selColor.value || cantidad < 1) {
                alert('Completa nombre, modelo, talla, color y cantidad (mínimo 1).');
                return;
            }

            // 2) Precios base
            const optModelo = selModelo.options[selModelo.selectedIndex];
            const precioModelo = getPrecioFromElement(optModelo);
            let total = precioModelo * cantidad;

            // Lista para el resumen
            const listaResumen = [];
            listaResumen.push(`
        <li class="list-group-item d-flex justify-content-between">
          <span>${cantidad}x ${optModelo.text}</span>
          <span>${toMXN(precioModelo * cantidad)}</span>
        </li>
      `);

            // 3) Extras / personalización
            const chkNombreNumero = document.getElementById('chkNombreNumero');
            const chkParcheLiga = document.getElementById('chkParcheLiga');

            if (chkNombreNumero && chkNombreNumero.checked) {
                const precioExtra = getPrecioFromElement(chkNombreNumero);
                total += precioExtra;
                listaResumen.push(`
          <li class="list-group-item d-flex justify-content-between">
            <span>Personalización (Nombre/Número)</span>
            <span>+${toMXN(precioExtra)}</span>
          </li>
        `);
            }

            if (chkParcheLiga && chkParcheLiga.checked) {
                const precioExtra = getPrecioFromElement(chkParcheLiga);
                total += precioExtra;
                listaResumen.push(`
          <li class="list-group-item d-flex justify-content-between">
            <span>Parche de Liga</span>
            <span>+${toMXN(precioExtra)}</span>
          </li>
        `);
            }