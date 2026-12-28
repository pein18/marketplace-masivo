/* ============================================================
   MARKETPLACE MULTI-VENDEDOR — DATOS (estático por ahora)
   Listo para migrar a backend + base de datos (PostgreSQL/MySQL/Mongo)
   ============================================================ */

/* --- Esquema sugerido de base de datos (futuro) ---
   usuarios: id, email, password, rol (comprador|vendedor|admin), creado_en
   vendedores: id, usuario_id, nombre_negocio, email, telefono, direccion, comision, activo, rating, creado_en
   categorias: id, nombre, slug, icono
   productos: id, vendedor_id, categoria_id, nombre, slug, descripcion, precio, stock, sku, imagen, activo, creado_en
   carritos: id, usuario_id, creado_en
   items_carrito: id, carrito_id, producto_id, cantidad, precio_al_momento
   ordenes: id, comprador_id, estado, total, metodo_pago, transaccion_id, creado_en
   items_orden: id, orden_id, producto_id, vendedor_id, cantidad, precio, subtotal
   pagos: id, orden_id, proveedor (stripe|paypal), pago_id, estado, monto, creado_en
---------------------------------------------------- */

const VENDEDORES = [
  { id: "v1", nombre: "TechMax Electrónica", email: "ventas@techmax.com", telefono: "+52 55 1000 0001", direccion: "Av. Insurgentes 123, CDMX", categoria: "electronica", comision: 0.08, activo: true, rating: 4.8, ventas: 1240 },
  { id: "v2", nombre: "Moda Urbana", email: "hola@modaurbana.com", telefono: "+52 55 1000 0002", direccion: "Av. Masaryk 456, CDMX", categoria: "moda", comision: 0.10, activo: true, rating: 4.6, ventas: 890 },
  { id: "v3", nombre: "Hogar & Estilo", email: "contacto@hogarestilo.com", telefono: "+52 55 1000 0003", direccion: "Av. Juárez 789, CDMX", categoria: "hogar", comision: 0.07, activo: true, rating: 4.5, ventas: 650 },
  { id: "v4", nombre: "FitSport", email: "info@fitsport.com", telefono: "+52 55 1000 0004", direccion: "Av. Revolución 101, CDMX", categoria: "deportes", comision: 0.09, activo: true, rating: 4.7, ventas: 520 },
  { id: "v5", nombre: "Belleza Natural", email: "pedidos@bellezanatural.com", telefono: "+52 55 1000 0005", direccion: "Av. Monterrey 202, CDMX", categoria: "belleza", comision: 0.12, activo: true, rating: 4.9, ventas: 310 },
  { id: "v6", nombre: "AutoParts Pro", email: "soporte@autopartspro.com", telefono: "+52 55 1000 0006", direccion: "Av. Insurgentes Sur 303, CDMX", categoria: "automotriz", comision: 0.06, activo: true, rating: 4.4, ventas: 430 },
];

const SECTORES = [
  { id: "electronica", nombre: "Electrónica", icono: "📱" },
  { id: "moda", nombre: "Moda", icono: "👕" },
  { id: "hogar", nombre: "Hogar", icono: "🏠" },
  { id: "deportes", nombre: "Deportes", icono: "⚽" },
  { id: "belleza", nombre: "Belleza", icono: "💄" },
  { id: "automotriz", nombre: "Automotriz", icono: "🚗" },
];

function getVendedor(id) { return VENDEDORES.find(v => v.id === id); }
function getSector(id) { return SECTORES.find(s => s.id === id); }

/* Genera 100 productos (aprox. 16-17 por vendedor) */
const PRODUCTOS = (function generar() {
  const p = [];
  let id = 1;

  const plantillas = {
    v1: [ // Electrónica
      ["Smartphone X1 128GB", 499.99, "Pantalla AMOLED 6.5\", 128GB, 8GB RAM, cámara 48MP."],
      ["Laptop Pro 15\"", 899.50, "Core i7, 16GB RAM, 512GB SSD, Windows 11."],
      ["Auriculares Inalámbricos", 79.90, "Cancelación de ruido, 30h batería, Bluetooth 5.3."],
      ["Monitor 27\" 4K", 399.00, "IPS, 144Hz, HDR, DisplayPort y HDMI."],
      ["Reloj Inteligente", 149.99, "Pulsómetro, GPS, resistente al agua 5ATM."],
      ["Cámara de Seguridad WiFi", 69.50, "1080p, visión nocturna, detección de movimiento."],
      ["Parlante Bluetooth Portátil", 59.90, "360º de sonido, resistente al agua IPX7."],
      ["Power Bank 20000mAh", 34.90, "Carga rápida, 2 puertos USB-C."],
    ],
    v2: [ // Moda
      ["Vestido de Verano", 59.90, "Tela ligera, estampado floral, talla S-XL."],
      ["Jeans Slim Fit", 75.00, "Denim elástico, corte ajustado, color azul medio."],
      ["Zapatos de Cuero", 129.99, "Cuero genuino, suela antideslizante, talla 40-46."],
      ["Camiseta Básica Pack 3", 29.90, "Algodón orgánico, blanco/negro/gris."],
      ["Abrigo de Invierno", 189.00, "Lana mezclilla, forro térmico, talla M-XXL."],
      ["Gorra Béisbol", 24.50, "Talla ajustable, bordado frontal."],
      ["Reloj de Pulso Elegante", 159.00, "Acero inoxidable, esfera analógica."],
      ["Bolso de Cuero", 89.90, "Tote bag amplio, cierre con cremallera."],
    ],
    v3: [ // Hogar
      ["Sofá de 3 Cuerpos", 699.00, "Tela antimanchas, color gris, capacidad 3 personas."],
      ["Juego de Sábanas Queen", 45.50, "100% algodón, hilo 300, color blanco."],
      ["Lámpara de Escritorio LED", 32.99, "Táctil, 3 niveles de intensidad, brazo ajustable."],
      ["Mesa de Comedor 6 Sillas", 849.00, "Madera roble, capacidad 6 personas."],
      ["Set de Ollas Antiadherentes", 119.00, "5 piezas, apto para inducción."],
      ["Aspiradora Robot", 299.00, "Mapeo láser, app móvil, programación semanal."],
      ["Cafetera Espresso", 149.50, "15 bares, vaporizador de leche integrada."],
      ["Alfombra Sala 2x3m", 79.90, "Pelo corto, lavable, diseño geométrico."],
    ],
    v4: [ // Deportes
      ["Zapatillas Running", 119.99, "Amortiguación avanzada, suela antideslizante, talla 38-45."],
      ["Bicicleta de Montaña", 549.00, "21 velocidades, cuadro de aluminio, freno de disco."],
      ["Mancuerna 5kg", 24.90, "Recubierta de goma, ideal para entrenamiento en casa."],
      ["Pelota de Fútbol", 29.90, "Talla 5, cuero sintético, cámara de butilo."],
      ["Colchoneta Yoga", 39.50, "TPE ecológico, antideslizante, 6mm de grosor."],
      ["Banda de Resistencia Set", 19.90, "5 niveles de resistencia, incluye guía."],
      ["Bicicleta Estática", 349.00, "Monitor LCD, resistencia magnética, asiento acolchado."],
      ["Guantes de Boxeo", 45.00, "Cuero sintético, acolchado para sparring."],
    ],
    v5: [ // Belleza
      ["Crema Facial Hidratante", 34.50, "Para todo tipo de piel, SPF 30, 50ml."],
      ["Pintalabios Mate", 18.90, "Larga duración, varios tonos disponibles."],
      ["Secador de Cabello", 59.99, "1800W, 3 temperaturas, difusor incluido."],
      ["Perfume Unisex 100ml", 89.00, "Notas cítricas y amaderadas, duración 8h."],
      ["Mascarilla Facial Arcilla", 22.50, "Limpieza profunda, piel mixta/grasa."],
      ["Esmalte de Uñas", 12.00, "Secado rápido, brillo alto, libre de tóxicos."],
      ["Cepillo Alisador Eléctrico", 49.90, "Temperatura ajustable, antiestático."],
      ["Kit Brochas Maquillaje", 35.00, "10 piezas, cerdas sintéticas, estuche incluido."],
    ],
    v6: [ // Automotriz
      ["Llantas de Aleación 17\"", 349.99, "Juego de 4, acabado negro mate, incluye tornillería."],
      ["Batería para Auto 60Ah", 119.00, "Arranque en frío 540A, libre de mantenimiento."],
      ["Aspiradora de Mano para Auto", 44.90, "12V, conector encendedor, boquilla estrecha."],
      ["Aceite de Motor 5W-30 5L", 39.90, "Sintético, para gasolina y diésel."],
      ["Kit de Luces LED Auto", 29.50, "Kit completo interior, instalación sencilla."],
      ["Cargador Portátil Batería Auto", 89.00, "Arranque instantáneo, linterna LED."],
      ["Alfombras de Caucho 4pz", 55.00, "A medida, fáciles de limpiar."],
      ["Sensor de Aparcamiento", 34.00, "Alerta sonora y visual, instalación fácil."],
    ],
  };

  const vendedorIds = ["v1","v2","v3","v4","v5","v6"];
  vendedorIds.forEach((vid, vi) => {
    const sector = VENDEDORES.find(v => v.id === vid).categoria;
    const lista = plantillas[vid];
    lista.forEach(([nombre, precio, desc]) => {
      p.push({
        id: id++,
        vendedor_id: vid,
        sector: sector,
        nombre: nombre,
        precio: precio,
        imagen: `https://placehold.co/400x400/e2e8f0/475569?text=${encodeURIComponent(nombre)}`,
        descripcion: desc,
        stock: Math.floor(Math.random() * 50) + 5,
        sku: `SKU-${vid.toUpperCase()}-${String(id).padStart(3,'0')}`,
      });
    });
  });

  return p;
})();
