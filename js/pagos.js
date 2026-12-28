/* ============================================================
   PAGOS REALES — Marketplace
   ============================================================
   Ahora: PayPal Smart Buttons (funciona 100% en archivos estáticos)
   Futuro: Stripe Connect (requiere backend para sesiones y webhooks)
   ============================================================ */

const PAYPAL_CLIENT_ID = "TU_PAYPAL_CLIENT_ID_AQUI"; // Reemplaza con tu Client ID de PayPal Developer

function cargarPayPal() {
  return new Promise(resolve => {
    if (window.paypal) { resolve(window.paypal); return; }
    const script = document.createElement("script");
    script.src = `https://www.paypal.com/sdk/js?client-id=${PAYPAL_CLIENT_ID}&currency=USD`;
    script.onload = () => resolve(window.paypal);
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });
}

async function iniciarPagoPayPal() {
  const paypal = await cargarPayPal();
  if (!paypal) {
    alert("No se pudo cargar PayPal. Revisa tu conexión o Client ID.");
    return;
  }

  const total = totalCarrito();
  const grupos = agruparPorVendedor();

  paypal.Buttons({
    createOrder: function (data, actions) {
      return actions.order.create({
        purchase_units: Object.values(grupos).map(g => ({
          reference_id: g.vendedor.id,
          amount: {
            currency_code: "USD",
            value: g.items.reduce((a, i) => a + i.precio * i.cantidad, 0).toFixed(2),
            breakdown: {
              item_total: {
                currency_code: "USD",
                value: g.items.reduce((a, i) => a + i.precio * i.cantidad, 0).toFixed(2),
              },
            },
          },
          items: g.items.map(i => ({
            name: i.nombre,
            unit_amount: { currency_code: "USD", value: i.precio.toFixed(2) },
            quantity: i.cantidad,
            description: `Vendedor: ${g.vendedor.nombre}`,
          })),
        })),
      });
    },
    onApprove: async function (data, actions) {
      const order = await actions.order.capture();
      console.log("Pago aprobado:", order);
      alert("¡Pago realizado con éxito!");
      carrito = [];
      guardarCarrito();
      window.location.href = "pago-exitoso.html";
    },
    onError: function (err) {
      console.error(err);
      alert("Hubo un error con el pago. Intenta nuevamente.");
    },
  }).render("#paypal-button-container");
}

/* --- Stripe (preparado para backend futuro) ---
   En archivos estáticos no se puede crear PaymentIntent directamente.
   Cuando migres a backend, crea el intent en el servidor y usa:
   stripe.confirmCardPayment(clientSecret, { payment_method: {...} })
---------------------------------------------------- */
function prepararStripe() {
  /* Placeholder. Requiere:
     1. Backend que cree Stripe Checkout Session o PaymentIntent
     2. Stripe.js cargado desde https://js.stripe.com/v3/
     3. Webhooks para confirmar pagos y actualizar base de datos
  */
  console.log("Stripe listo para integrarse cuando exista backend.");
}
