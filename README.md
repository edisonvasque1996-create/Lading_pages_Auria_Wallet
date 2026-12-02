# Auria Wallet — Sitio de presentación

Landing page interactiva que presenta el concepto de Auria Wallet y permite explorar una interfaz demostrativa para ARS, USD y EUR.

> **Alcance:** este proyecto es un prototipo frontend. Los saldos, movimientos y comprobantes son ficticios y se mantienen únicamente en el estado de la página. No crea cuentas, no procesa pagos ni mueve dinero. Las cotizaciones son valores públicos de referencia; pueden retrasarse y no constituyen una oferta financiera.

## Enlaces

- **Sitio desplegado:** _Pendiente del despliegue en Vercel._
- **URL para completar después del despliegue:** reemplaza el marcador cuando Vercel asigne el dominio:
  `https://lading-pages-auria-wallet.vercel.app/`
- **Acceso oficial de Auria Wallet:** [Iniciar sesión](https://auriawallet-frontend.vercel.app/login)

## Funcionalidades de la demo

- Presentación adaptable a dispositivos móviles y escritorio.
- Simulador de conversión entre ARS, USD y EUR.
- Tipos de cambio consultados desde servicios públicos, con proveedor alternativo.
- Prototipo de pantallas con información de ejemplo; no se conecta a cuentas ni a una base de datos.
- Cabeceras de seguridad HTTP configuradas para el despliegue en Vercel mediante `vercel.json`.

## Tecnologías

- React
- TypeScript
- Vite
- Tailwind CSS
- Oxlint
- Vercel

## Requisitos

- Node.js 22.12 o superior (también es compatible con Node.js 20.19 o superior).
- npm.

## Desarrollo local

```bash
npm ci
npm run dev
```

## Comprobaciones antes de desplegar

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` genera los archivos estáticos en `dist/`. `npm run preview` permite comprobar localmente esa compilación.

## Despliegue en Vercel

1. Importa el repositorio en Vercel.
2. Usa la carpeta raíz del proyecto como **Root Directory**.
3. Selecciona **Vite** como framework si Vercel no lo detecta automáticamente.
4. Usa `npm run build` como comando de compilación y `dist` como directorio de salida.
5. No se requieren variables de entorno para esta demo.
6. Después del despliegue, copia la URL asignada por Vercel en la sección **Enlaces** de este README.

## Seguridad y privacidad

- No ingreses contraseñas, información personal ni datos financieros en esta demostración.
- El proyecto no implementa autenticación, backend, persistencia de saldos ni procesamiento de operaciones.
- Las cotizaciones se solicitan directamente al navegador desde proveedores públicos; no se usan claves privadas.
- `vercel.json` establece una política CSP y cabeceras para reducir riesgos de contenido externo, sniffing y framing.
- Si se agregan nuevos proveedores, fuentes, integraciones o scripts, revisa y actualiza la política CSP antes del despliegue.

## Estructura principal

```text
src/
  components/   Componentes de la landing y de la interfaz demostrativa
  hooks/        Consulta de cotizaciones
  types/        Tipos de TypeScript
  utils/        Formateo de importes
vercel.json     Cabeceras HTTP para Vercel
```
