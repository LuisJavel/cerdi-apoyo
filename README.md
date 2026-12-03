# CrediApoyo · Landing page

Landing page de CrediApoyo Institución Financiera con:
- Simulador de crédito: método francés (cuota fija) y método alemán (cuota decreciente), con tabla de amortización y gráfico. Tasa por defecto: 18 % (consumo). También trae el microcrédito al 16,99 % y una tasa personalizada.
- Simulador de ahorro e inversión: plazo fijo (interés simple, base 360 días, retención opcional del 2 %) y ahorro programado (aportes mensuales, capitalización mensual).
- Menú flotante: barra tipo píldora arriba y dock inferior en el móvil. Botón flotante de WhatsApp.

## Stack
React 19 · Vite · Tailwind CSS v4 · lucide-react · pnpm

## Uso
```bash
pnpm install
pnpm dev          # desarrollo en http://localhost:5173
pnpm build        # producción en /dist
SINGLE=1 pnpm build   # un solo index.html autocontenido
```

## Personalizar
- Colores y fuentes: `src/index.css` (bloque `@theme`). Naranja `#F7941D`, gris `#6D6E71`, Montserrat + Dancing Script.
- Tasas de plazo fijo: `TASAS_PLAZO` en `src/components/SavingsSimulator.jsx`.
- Productos de crédito: `PRODUCTOS` en `src/components/CreditSimulator.jsx`.
- WhatsApp: constante `WHATSAPP` en `src/components/Contact.jsx`.
- Fórmulas: `src/lib/finance.js`.
