# Portafolio Profesional — Sergio García Puente

Portafolio web interactivo y bilingüe (**Español / Inglés**) desarrollado para presentar mi perfil profesional como **Ingeniero en Informática**, junto con mi experiencia y proyectos en **QA Testing (funcional y automatizado), Desarrollo Web, Soporte TI y Ciberseguridad**.

## Características principales

- **Soporte Bilingüe (ES / EN):** Cambio instantáneo de idioma en toda la interfaz y descarga dinámica del currículum en PDF correspondiente (`CV` en español / `Resume` en inglés).
- **Modo Claro y Oscuro:** Alternancia de tema con contraste optimizado y diseño responsivo para escritorio y móvil.
- **Navegación con Scroll Spy:** Detección automática de la sección visible en pantalla y soporte de teclado (`Esc` para cerrar modales y menú móvil).
- **Detalle Técnico de Proyectos:** Modal interactivo con el problema resuelto, arquitectura/solución implementada, stack tecnológico y enlace directo al repositorio en GitHub.
- **Contacto Ágil:** Enlace directo de correo y botón de copiado rápido al portapapeles con confirmación visual.

## Stack Tecnológico

- **Framework:** Next.js (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Iconografía:** Lucide React
- **Despliegue:** Vercel

## Estructura del Proyecto

```text
├── public/
│   ├── cv-sergio-garcia-puente.pdf
│   └── resume-sergio-garcia-puente.pdf
└── src/
    ├── app/
    │   └── page.tsx
    └── data/
        └── portfolioData.ts
```

## Ejecución en local

1. Clona el repositorio:
   ```bash
   git clone https://github.com/sergarciap-dev/sergarciap-portfolio.git
   cd sergarciap-portfolio
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Contacto

- **LinkedIn:** [linkedin.com/in/sergiogarcia-dev](https://www.linkedin.com/in/sergiogarcia-dev)
- **GitHub:** [github.com/sergarciap-dev](https://github.com/sergarciap-dev)
- **Correo:** sergiogpuente88@gmail.com
