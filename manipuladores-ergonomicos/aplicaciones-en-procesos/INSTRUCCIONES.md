# 📚 APLICACIONES EN PROCESOS - Estructura y Guía

## 🏗️ Arquitectura del Proyecto

```
aplicaciones-en-procesos/
├── aplicaciones-global.css        # Estilos compartidos para todas las páginas
├── componentes-loader.js          # Script para cargar header, footer, etc.
│
├── paletizado/
│   ├── paletizado.html            # Página principal
│   └── estilos-paletizado.css     # Estilos específicos (color azul #2563eb)
│
├── despaletizado/
│   ├── despaletizado.html
│   └── estilos-despaletizado.css  # Estilos específicos (color naranja #f97316)
│
├── final-linea/
│   ├── final-linea.html
│   └── estilos-final-linea.css    # Estilos específicos (color verde #059669)
│
├── alimentacion-liquidos/
│   ├── alimentacion-liquidos.html
│   └── estilos-alimentacion-liquidos.css  # Estilos específicos (color cyan #0891b2)
│
├── alimentacion-polvo/
│   ├── alimentacion-polvo.html
│   └── estilos-alimentacion-polvo.css  # Estilos específicos (color púrpura #a855f7)
│
└── seguridad-inocuidad/
    ├── seguridad-inocuidad.html
    └── estilos-seguridad-inocuidad.css  # Estilos específicos (color rojo #dc2626)
```

## 🎨 Sistema de Colores

Cada aplicación tiene su propio color de acento para diferenciación visual:

- **Paletizado**: Azul `#2563eb`
- **Despaletizado**: Naranja `#f97316`
- **Final de Línea**: Verde `#059669`
- **Alimentación Líquidos**: Cyan `#0891b2`
- **Alimentación Polvo**: Púrpura `#a855f7`
- **Seguridad e Inocuidad**: Rojo `#dc2626`

Los colores se aplican automáticamente a:
- Títulos principales
- Bordes de secciones
- Botones y CTAs
- Tablas (encabezados y hover)
- Listas de beneficios

## 🔗 URL de Acceso

```
/aplicaciones-en-procesos/paletizado/paletizado.html
/aplicaciones-en-procesos/despaletizado/despaletizado.html
/aplicaciones-en-procesos/final-linea/final-linea.html
/aplicaciones-en-procesos/alimentacion-liquidos/alimentacion-liquidos.html
/aplicaciones-en-procesos/alimentacion-polvo/alimentacion-polvo.html
/aplicaciones-en-procesos/seguridad-inocuidad/seguridad-inocuidad.html
```

## 📋 Estructura HTML de Cada Página

Todas las páginas siguen el mismo patrón:

```html
<body>
  <!-- Back Button (personalizado para volver a manipuladores-ergonomicos.html) -->
  <div class="back-button-container"></div>

  <!-- Header cargado dinámicamente -->
  <div id="header"></div>

  <main>
    <div class="aplicaciones-container">
      <!-- Hero Section -->
      <section class="aplicaciones-hero">
        <h1>Título</h1>
        <p class="aplicaciones-hero__date">Fecha</p>
        <img src="...">
      </section>

      <!-- Introducción -->
      <section class="aplicaciones-intro">...</section>

      <!-- Secciones de contenido -->
      <section class="aplicaciones-section">...</section>

      <!-- Imágenes intercaladas -->
      <section class="aplicaciones-image-section left">...</section>

      <!-- Tabla de resultados -->
      <table class="resultados-tabla">...</table>

      <!-- Preguntas Frecuentes -->
      <section class="aplicaciones-qa">...</section>

      <!-- Call to Action -->
      <section class="aplicaciones-cta">...</section>
    </div>
  </main>

  <!-- WhatsApp Container -->
  <div id="whatsapp-container"></div>

  <!-- Footer cargado dinámicamente -->
  <div id="footer"></div>
</body>
```

## 🎯 Componentes Inyectados Dinámicamente

El archivo `componentes-loader.js` se encarga de cargar automáticamente:

1. **Header** → `../../components/header.html`
2. **Back Button** → `../../components/back-button.html` (personalizado para ir a manipuladores-ergonomicos.html)
3. **WhatsApp** → `../../components/whatsapp-logo.html`
4. **Footer** → `../../components/footer.html`

## 🛠️ Cómo Agregar Nuevas Aplicaciones

1. Crear carpeta en `aplicaciones-en-procesos/nombre-aplicacion/`
2. Crear `nombre-aplicacion.html` basado en el template existente
3. Crear `estilos-nombre-aplicacion.css` con nuevos colores de acento
4. Reemplazar:
   - Título h1
   - Fecha de publicación
   - Imágenes (rutas correctas)
   - Contenido específico
   - Color de acento en CSS

## 📱 Responsive

Todas las páginas son completamente responsive:

- **Desktop**: Layout completo con imágenes laterales
- **Tablet (768px)**: Ajustes de espaciado y fuentes
- **Mobile (480px)**: Secuencia vertical, imágenes a ancho completo

## 🔄 Ciclo de Carga

1. HTML carga `/js/global.js` (scripts globales)
2. HTML carga `componentes-loader.js` (defer)
3. Cuando DOM está listo → `loadComponents()` inicia
4. Se cargan dinámicamente: header, back-button, footer, whatsapp

## 📝 Edición de Contenido

Para editar una página:

1. Abrir archivo `nombre-aplicacion.html`
2. Localizar la sección a editar
3. Cambiar contenido (mantener estructura HTML)
4. Si necesitas nuevo color de acento → modificar `estilos-nombre-aplicacion.css`

## ⚠️ Notas Importantes

- **No modificar `aplicaciones-global.css`** a menos que quieras cambiar diseño global
- **Mantener estructura de carpetas** para que los paths relativos funcionen correctamente
- **Siempre mantener `componentes-loader.js`** en la raíz de `aplicaciones-en-procesos/`
- **Imágenes**: Crear subcarpeta `/imagenes/manipuladores-ergonomicos/` si no existe
- **Back Button**: Automáticamente redirige a `manipuladores-ergonomicos.html` (no requiere configuración)

## 🎬 Animaciones Incluidas

- **Entrada de secciones**: Slide up con delay progresivo
- **Hover en beneficios**: Lift effect con sombra
- **Botones**: Transformación de escala y color
- **Tablas**: Highlight en hover

## 🔍 SEO

Cada página tiene:
- Meta description único
- Title tag descriptivo
- Headings jerárquicos (h1, h2, h3)
- URLs amigables sin "cluster"
- Canonical eventual (agregar si es necesario)

---

**Creado**: 18/02/2026  
**Versión**: 1.0  
**Status**: Listo para producción
