# ESIMGLOBALRD - listo para Netlify

Proyecto React + Vite + Tailwind preparado para desplegar en Netlify.

Incluye:
- intro animado real al entrar
- landing premium
- selector de destino
- selector de plan
- fecha de viaje obligatoria
- bloque de seguros de viaje (Sin seguro, Básico, Premium y Full)
- resumen de compra en tiempo real
- checkout con Stripe Checkout por Netlify Functions
- página success y cancel
- botón de WhatsApp con datos del pedido
- webhook de Stripe
- panel admin con pedidos + catálogo editable en `/admin/orders`
- soporte para guardar pedidos en Supabase
- correo de confirmación con Resend

## Cómo usar este ZIP en Netlify

### Opción recomendada
1. Descomprime este ZIP en tu computadora.
2. Sube la carpeta a GitHub.
3. En Netlify, elige **Add new site > Import an existing project**.
4. Conecta el repositorio.
5. Netlify leerá automáticamente `netlify.toml`.

### Build esperado
- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`

## Variables de entorno
Crea estas variables en Netlify antes de publicar:

- `SITE_URL`
- `VITE_WHATSAPP_SUPPORT_NUMBER`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `ADMIN_DASH_PASSWORD`

Usa `.env.example` como referencia.

## Base de datos
Ejecuta `sql/orders.sql` en Supabase para crear la tabla de pedidos y la tabla `store_plans` que alimenta el catálogo editable.

## Stripe
Configura un webhook en Stripe hacia:

`https://TU-SITIO.netlify.app/.netlify/functions/stripe-webhook`

Evento requerido:
- `checkout.session.completed`

## Admin
Ruta del panel:

`/admin/orders`

La protección del panel es básica y usa `ADMIN_DASH_PASSWORD`.

## Qué ya funciona
- intro animado con barras de señal
- cliente elige destino, plan y fecha
- cliente puede agregar seguro de viaje
- total se recalcula en vivo
- checkout listo para Stripe
- página de éxito con resumen
- WhatsApp prellenado post-compra
- estructura para registrar pedidos

## Qué debes conectar tú
- tus claves reales de Stripe
- tu proyecto Supabase
- tu cuenta Resend
- tu proveedor real de eSIM
- los términos reales del seguro que vayas a vender

## Nota importante
El proyecto ya es compatible con Netlify y compila correctamente. Para cobrar de verdad y guardar pedidos reales necesitas poner tus variables de entorno y conectar tus cuentas.
