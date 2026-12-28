# 🛒 Marketplace Masivo

Marketplace multi-vendedor para venta de productos de muchos sectores. Versión estática (HTML/CSS/JS) lista para probar y escalar a backend + base de datos.

## 📦 Estructura del proyecto

```
marketplace-masivo/
├── index.html                      # Inicio con sectores y tiendas destacadas
├── categoria.html                  # Listado por sector y/o vendedor
├── producto.html                   # Detalle de producto con su vendedor
├── carrito.html                    # Carrito agrupado por vendedor
├── checkout.html                   # Pago con PayPal
├── pago-exitoso.html               # Confirmación de compra
├── pago-cancelado.html             # Pago cancelado
├── css/
│   └── style.css                   # Diseño responsivo
└── js/
    ├── data.js                     # 6 vendedores, 100 productos y esquema BD futuro
    ├── app.js                      # Lógica del marketplace y carrito
    └── pagos.js                    # PayPal (ahora) + Stripe (preparado para backend)
```

## 🚀 Cómo usar

1. Clona o descarga este repositorio.
2. Abre `index.html` en tu navegador.
3. Navega por los sectores, agrega productos al carrito y prueba el flujo de compra.

No necesita servidor ni instalación de dependencias para funcionar como frontend estático.

## 💳 Pagos reales (PayPal)

Para activar pagos reales:

1. Crea una cuenta en [PayPal Developer](https://developer.paypal.com).
2. Crea una aplicación y obtén tu **Client ID** (usa *Sandbox* para pruebas, *Live* para producción).
3. Abre `js/pagos.js` y reemplaza:

   ```javascript
   const PAYPAL_CLIENT_ID = "TU_PAYPAL_CLIENT_ID_AQUI";
   ```

4. Prueba el flujo completo en `checkout.html`.

> ⚠️ En archivos estáticos el pago se procesa directamente en el navegador. Para entornos de producción con división automática de pagos entre vendedores, se recomienda migrar a **Stripe Connect** con backend.

## 🗺️ Roadmap hacia versión "masiva"

- [ ] Backend (Node.js / Python / PHP)
- [ ] Base de datos (PostgreSQL, MySQL o MongoDB)
- [ ] Autenticación de compradores y vendedores
- [ ] Panel de vendedor para gestionar productos y ventas
- [ ] Stripe Connect para pagos divididos y comisiones
- [ ] Historial de órdenes y facturación
- [ ] App móvil o PWA

## 🛠️ Tecnologías

- HTML5 + CSS3 (responsivo)
- JavaScript ES6+
- PayPal Smart Buttons
- `localStorage` para carrito (frontend)

## 📄 Licencia

MIT
