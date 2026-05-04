# Calculator (Frontend)

Frontend de calculadora construido con React + TypeScript + Vite.

Las operaciones (suma, resta, multiplicación, división) se ejecutan vía un “client” de API que simula un microservicio backend (mock).

## Requisitos

- Node compatible con Vite 8 (por ejemplo `24.x` o `22.12+`).

## Scripts

- `npm run dev` — modo desarrollo
- `npm run build` — build de producción
- `npm test` — tests (Vitest)
- `npm run lint` — ESLint

## Arquitectura (resumen)

- Mock API: `src/shared/api/calculatorApi.ts`
- Feature calculadora: `src/features/calculator/*`
- App shell: `src/app/App.tsx`
