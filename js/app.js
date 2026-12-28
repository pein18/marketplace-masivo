/* ============================================================
   MARKETPLACE MULTI-VENDEDOR — LÓGICA PRINCIPAL
   ============================================================ */

/* Estado del carrito: cada item conoce su vendedor_id */
let carrito = JSON.parse(localStorage.getItem("mkplace_carrito")) || [];

function guardarCarrito() {
  localStorage.setItem("mkplace_carrito", JSON.stringify(carrito));
  actualizarContadorCarrito();
}

function actualizarContadorCarrito() {
  const total = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  document.querySelectorAll(".contador-carrito").forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? "inline-block" : "none";
  });
}

function agregarAlCarrito(id, cantidad = 1) {
  const producto = PRODUCTOS.find(p => p.id === id);
  if (!producto) return;

  const existente = carrito.find(i => i.id === id);
  if (existente) {
    existente.cantidad += cantidad;
  } else {
    carrito.push({
      id: producto.id,
      vendedor_id: producto.vendedor_id,
      nombre: producto.nombre,
      precio: producto.precio,
      imagen: producto.imagen,
      cantidad: cantidad,
    });
  }
  guardarCarrito();
  alert(`${producto.nombre} agregado al carrito`);
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter(i => i.id !== id);
  guardarCarrito();
  if (document.getElementById("items-carrito")) renderizarCarrito();
}

function cambiarCantidad(id, delta) {
  const item = carrito.find(i => i.id === id);
  if (!item) return;
  item.cantidad += delta;
  if (item.cantidad <= 0) eliminarDelCarrito(id);
  else {
    guardarCarrito();
    if (document.getElementById("items-carrito")) renderizarCarrito();
  }
}

function totalCarrito() {
  return carrito.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
}

/* Agrupar items del carrito por vendedor (para checkout por vendedor) */
function agruparPorVendedor() {
  const grupos = {};
  carrito.forEach(item => {
    if (!grupos[item.vendedor_id]) grupos[item.vendedor_id] = { vendedor: getVendedor(item.vendedor_id), items: [] };
    grupos[item.vendedor_id].items.push(item);
  });
  return grupos;
}

/* --- Renderizado --- */
function renderizarProductos(lista, contenedorId) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;
  contenedor.innerHTML = "";

  if (lista.length === 0) {
    contenedor.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#666;">No se encontraron productos.</p>';
    return;
  }

  lista.forEach(p => {
    const v = getVendedor(p.vendedor_id);
    const card = document.createElement("article");
    card.className = "producto-card";
    card.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}" class="producto-img">
      <div class="producto-info">
        <div class="producto-vendedor" style="font-size:.75rem;color:#666;margin-bottom:.4rem;">${v ? v.nombre : "Vendedor"}</div>
        <h3 class="producto-titulo">${p.nombre}</h3>
        <p class="producto-precio">$${p.precio.toLocaleString()}</p>
        <button class="btn-agregar" data-id="${p.id}">Agregar al carrito</button>
      </div>
    `;
    contenedor.appendChild(card);
  });

  contenedor.querySelectorAll(".btn-agregar").forEach(btn => {
    btn.addEventListener("click", () => agregarAlCarrito(parseInt(btn.dataset.id, 10)));
  });
}

/* Inicio */
function renderizarInicio() {
  renderizarProductos(PRODUCTOS.slice(0, 12), "productos-destacados");

  const grid = document.getElementById("sectores-grid");
  if (grid) {
    grid.innerHTML = "";
    SECTORES.forEach(s => {
      const a = document.createElement("a");
      a.href = `categoria.html?sector=${s.id}`;
      a.className = "sector-card";
      a.innerHTML = `<div class="sector-icono">${s.icono}</div><span class="sector-nombre">${s.nombre}</span>`;
      grid.appendChild(a);
    });
  }

  const vGrid = document.getElementById("vendedores-destacados");
  if (vGrid) {
    vGrid.innerHTML = "";
    VENDEDORES.forEach(v => {
      const card = document.createElement("div");
      card.className = "vendedor-card";
      card.innerHTML = `
        <h4>${v.nombre}</h4>
        <p>${v.categoria}</p>
        <span>★ ${v.rating} • ${v.ventas} ventas</span>
        <a href="categoria.html?vendedor=${v.id}" class="btn-ver">Ver tienda</a>
      `;
      vGrid.appendChild(card);
    });
  }
}

/* Categoría (por sector y/o vendedor) */
function renderizarCategoria() {
  const params = new URLSearchParams(window.location.search);
  const sectorId = params.get("sector");
  const vendedorId = params.get("vendedor");
  const titulo = document.getElementById("categoria-titulo");
  const contenedor = document.getElementById("productos-categoria");

  let lista = PRODUCTOS;
  let nombreTitulo = "Todos los productos";

  if (sectorId) {
    lista = lista.filter(p => p.sector === sectorId);
    const s = getSector(sectorId);
    nombreTitulo = s ? s.nombre : "Sector";
  }
  if (vendedorId) {
    lista = lista.filter(p => p.vendedor_id === vendedorId);
    const v = getVendedor(vendedorId);
    nombreTitulo = v ? `Tienda de ${v.nombre}` : "Vendedor";
  }

  if (titulo) titulo.textContent = nombreTitulo;
  renderizarProductos(lista, "productos-categoria");
}

/* Detalle de producto */
function renderizarProducto() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"), 10);
  const producto = PRODUCTOS.find(p => p.id === id);
  if (!producto) {
    document.body.innerHTML = '<h1>Producto no encontrado</h1><a href="index.html">Volver</a>';
    return;
  }
  const vendedor = getVendedor(producto.vendedor_id);

  document.getElementById("producto-imagen").src = producto.imagen;
  document.getElementById("producto-nombre").textContent = producto.nombre;
  document.getElementById("producto-vendedor").textContent = vendedor ? vendedor.nombre : "";
  document.getElementById("producto-precio").textContent = `$${producto.precio.toLocaleString()}`;
  document.getElementById("producto-descripcion").textContent = producto.descripcion;
  document.getElementById("producto-sku").textContent = producto.sku;
  document.getElementById("producto-stock").textContent = producto.stock > 0 ? `Disponible (${producto.stock})` : "Agotado";

  const btn = document.getElementById("btn-agregar-detalle");
  if (btn) btn.addEventListener("click", () => agregarAlCarrito(producto.id, 1));
}

/* Carrito */
function renderizarCarrito() {
  const contenedor = document.getElementById("items-carrito");
  const totalEl = document.getElementById("total-carrito");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  if (carrito.length === 0) {
    contenedor.innerHTML = '<p style="grid-column:1/-1;text-align:center;">Tu carrito está vacío.</p>';
    if (totalEl) totalEl.textContent = "$0.00";
    return;
  }

  const grupos = agruparPorVendedor();
  Object.values(grupos).forEach(g => {
    const sec = document.createElement("section");
    sec.className = "carrito-grupo";
    sec.innerHTML = `
      <div class="carrito-grupo-header">
        <strong>Vendedor:</strong> ${g.vendedor.nombre}
        <span class="carrito-grupo-subtotal">Subtotal: $${g.items.reduce((a,i)=>a+i.precio*i.cantidad,0).toLocaleString()}</span>
      </div>
      <div class="carrito-items-lista"></div>
    `;
    const lista = sec.querySelector(".carrito-items-lista");
    g.items.forEach(item => {
      const fila = document.createElement("div");
      fila.className = "carrito-item";
      fila.innerHTML = `
        <img src="${item.imagen}" alt="${item.nombre}" class="carrito-img">
        <div class="carrito-datos">
          <div class="carrito-nombre">${item.nombre}</div>
          <div class="carrito-precio">$${item.precio.toLocaleString()}</div>
        </div>
        <div class="carrito-cantidad">
          <button class="btn-cant" data-id="${item.id}" data-delta="-1">−</button>
          <span>${item.cantidad}</span>
          <button class="btn-cant" data-id="${item.id}" data-delta="1">+</button>
        </div>
        <button class="btn-eliminar" data-id="${item.id}">Eliminar</button>
      `;
      lista.appendChild(fila);
    });
    contenedor.appendChild(sec);

    sec.querySelectorAll(".btn-cant").forEach(btn => {
      btn.addEventListener("click", () => cambiarCantidad(parseInt(btn.dataset.id), parseInt(btn.dataset.delta)));
    });
    sec.querySelectorAll(".btn-eliminar").forEach(btn => {
      btn.addEventListener("click", () => eliminarDelCarrito(parseInt(btn.dataset.id)));
    });
  });

  if (totalEl) totalEl.textContent = `$${totalCarrito().toLocaleString()}`;
}

/* Checkout */
function renderizarCheckout() {
  const itemsEl = document.getElementById("checkout-items");
  const totalEl = document.getElementById("checkout-total");
  const gruposContainer = document.getElementById("checkout-grupos");
  const form = document.getElementById("form-checkout");

  if (itemsEl) {
    if (carrito.length === 0) itemsEl.innerHTML = '<p>Tu carrito está vacío.</p>';
    else {
      itemsEl.innerHTML = carrito.map(i => `
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:.9rem;">
          <span>${i.nombre} x${i.cantidad}</span>
          <span>$${(i.precio*i.cantidad).toLocaleString()}</span>
        </div>`).join("");
    }
  }
  if (totalEl) totalEl.textContent = `$${totalCarrito().toLocaleString()}`;

  if (gruposContainer) {
    const grupos = agruparPorVendedor();
    gruposContainer.innerHTML = "";
    Object.values(grupos).forEach(g => {
      const div = document.createElement("div");
      div.className = "checkout-grupo";
      div.innerHTML = `
        <strong>${g.vendedor.nombre}</strong>
        <ul>${g.items.map(i=>`<li>${i.nombre} x${i.cantidad} — $${(i.precio*i.cantidad).toLocaleString()}</li>`).join("")}</li>
        <div style="margin-top:6px;font-weight:700;">Subtotal: $${g.items.reduce((a,i)=>a+i.precio*i.cantidad,0).toLocaleString()}</div>
      `;
      gruposContainer.appendChild(div);
    });
  }

  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      /* Aquí se conecta con pasarela de pago real (ver js/pagos.js) */
      window.pagoIniciado = true;
      const btn = form.querySelector("button[type=submit]");
      btn.textContent = "Procesando pago...";
      btn.disabled = true;
      setTimeout(() => {
        carrito = [];
        guardarCarrito();
        window.location.href = "pago-exitoso.html";
      }, 1500);
    });
  }
}

/* --- Init --- */
document.addEventListener("DOMContentLoaded", () => {
  actualizarContadorCarrito();
  if (document.getElementById("productos-destacados")) renderizarInicio();
  if (document.getElementById("productos-categoria")) renderizarCategoria();
  if (document.getElementById("producto-nombre")) renderizarProducto();
  if (document.getElementById("items-carrito")) renderizarCarrito();
  if (document.getElementById("checkout-items")) renderizarCheckout();
});
