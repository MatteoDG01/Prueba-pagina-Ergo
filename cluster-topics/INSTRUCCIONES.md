# 📋 GUÍA PARA CREAR CLUSTER TOPICS

## Estructura de Carpetas

```
/cluster-topics/
├── template-cluster.html       ← Plantilla HTML para copiar
├── template-cluster.css        ← Plantilla CSS para copiar
├── template-cluster.js         ← Plantilla JS para copiar
├── /sanitario/
│   ├── sanitario.html          ← Copia template-cluster.html y personaliza
│   ├── sanitario.css           ← Copia template-cluster.css
│   └── sanitario.js            ← Copia template-cluster.js
├── /farmaceutico/
│   ├── farmaceutico.html
│   ├── farmaceutico.css
│   └── farmaceutico.js
├── /alimentario/
│   ├── alimentario.html
│   ├── alimentario.css
│   └── alimentario.js
├── /quimico/
│   ├── quimico.html
│   ├── quimico.css
│   └── quimico.js
├── /cosmetica/
│   ├── cosmetica.html
│   ├── cosmetica.css
│   └── cosmetica.js
├── /industrial/
│   ├── industrial.html
│   ├── industrial.css
│   └── industrial.js
└── /customizado/
    ├── customizado.html
    ├── customizado.css
    └── customizado.js
```

## Pasos para Crear un Nuevo Cluster Topic

### 1️⃣ CREAR LA CARPETA
```
/cluster-topics/[NOMBRE]/
```

### 2️⃣ COPIAR ARCHIVOS DE PLANTILLA
- `template-cluster.html` → `[NOMBRE].html`
- `template-cluster.css` → `[NOMBRE].css`
- `template-cluster.js` → `[NOMBRE].js`

Ejemplo:
```bash
cp template-cluster.html /cluster-topics/farmaceutico/farmaceutico.html
cp template-cluster.css /cluster-topics/farmaceutico/farmaceutico.css
cp template-cluster.js /cluster-topics/farmaceutico/farmaceutico.js
```

### 3️⃣ PERSONALIZAR index.html

**Reemplazar estos placeholders en [NOMBRE].html:**

```html
<!-- Línea ~8: Cambiar título de página -->
<title>piFLOW [NOMBRE] - piFLOW ERGOSISTEM</title>

<!-- Línea ~11: Cambiar nombre de archivo CSS (IMPORTANTE: debe ser [NOMBRE].css) -->
<link rel="stylesheet" href="[NOMBRE].css">

<!-- Línea ~26: Cambiar título del hero -->
<h1 class="cluster-hero__title">piFLOW [NOMBRE]</h1>

<!-- Línea ~27: Cambiar subtítulo -->
<p class="cluster-hero__subtitle">Solución especializada para [INDUSTRIA]</p>

<!-- Línea ~28: Cambiar descripción -->
<p class="cluster-hero__description">
    [DESCRIPCIÓN GENERAL DEL PRODUCTO - 2-3 líneas]
</p>

<!-- Línea ~33: Cambiar imagen del hero -->
<img src="../../imagenes/piflow/[IMAGEN].avif" alt="piFLOW [NOMBRE]">

<!-- Línea ~40-50: Cambiar problema y solución -->
<div class="problema-item">
    <h3>El Problema</h3>
    <p>[DESCRIBIR EL PROBLEMA]</p>
</div>

<!-- Línea ~55-100: Cambiar características (max 4) -->
<div class="caracteristica-card">
    <div class="caracteristica-icon">⚡</div>
    <h3>Característica 1</h3>
    <p>[DESCRIPCIÓN]</p>
</div>

<!-- Línea ~105-130: Cambiar especificaciones técnicas -->
<table>
    <tr><td>Capacidad</td><td>[VALOR] kg/h</td></tr>
    <tr><td>Presión</td><td>[VALOR] bar</td></tr>
    <!-- etc -->
</table>

<!-- Línea ~145-200: Cambiar casos de éxito (3 recomendados) -->
<div class="case-card">
    <h3>Caso 1: [NOMBRE EMPRESA]</h3>
    <p class="case-industry">Industria: [INDUSTRIA]</p>
    <p class="case-description">[DESCRIPCIÓN DETALLADA]</p>
    <div class="case-results">
        <span class="result-badge">+[X]% Eficiencia</span>
        <span class="result-badge">-[X]% Costos</span>
    </div>
</div>

<!-- Línea ~210-220: Cambiar imágenes de galería (3 imágenes) -->
<img src="../../imagenes/piflow/[IMAGEN1].avif" alt="Vista 1">
<img src="../../imagenes/piflow/[IMAGEN2].avif" alt="Vista 2">
<img src="../../imagenes/piflow/[IMAGEN3].avif" alt="Vista 3">

<!-- Línea ~225-230: Cambiar texto de CTA -->
<h2>¿Listo para transformar tu proceso?</h2>
<p>Nuestro equipo de expertos está disponible para ayudarte</p>
```

### 4️⃣ PERSONALIZAR styles.css

**Cambiar referencias en [NOMBRE].css:**

```css
/* Línea 1: Actualizar importación al template base */
@import url('../../cluster-topics/template-cluster.css');

/* El resto del archivo puedes personalizarlo */
```

**Cambiar tipografía si es necesario:**

```css
/* Línea ~10: Cambiar font-size según contenido */
.cluster-hero__title {
    font-size: 52px; /* Aumentar a 56px si título es muy largo */
}
```

### 5️⃣ PERSONALIZAR script.js

**No requiere cambios** - El script detecta automáticamente:
- El nombre del cluster desde el archivo [NOMBRE].js
- El título de la página desde el H1
- Cargar componentes dinámicos (header, footer, etc.)

**Si deseas agregar tracking personalizado:**

```javascript
// Al final del archivo, agregar eventos personalizados
document.addEventListener('DOMContentLoaded', function() {
    // Evento personalizado para este cluster específico
    window.clusterTracking.trackEvent('custom_event', {
        'cluster_type': 'sanitario',
        'custom_param': 'value'
    });
});
```

## 📊 Imágenes Recomendadas

**Disponibles en `/imagenes/piflow/`:**
- `caso1.avif`, `caso2.avif` - Para case studies
- `sanitary1.avif`, `sanitary2.avif`, `sanitary3.avif` - Ejemplos sanitario
- `piflow-intro-background.avif` - Hero background
- `piflowf.avif`, `piflowfc.avif`, `piflowi.avif`, `piflowp.avif`, `piflowt.avif`, `piflowsmart.avif` - Variantes del producto

**Crear nuevas imágenes:**
1. Tomar capturas del producto
2. Exportar como AVIF (optimizado)
3. Guardar en `/imagenes/piflow/[NOMBRE].avif`
4. Referenciar en template

## ✅ CHECKLIST POR CLUSTER

### Sanitario
- [ ] Copiar archivos template
- [ ] Personalizar contenido sanitario
- [ ] Agregar imágenes sanitarias
- [ ] Probar responsivo en móvil
- [ ] Verificar links en GA4
- [ ] Publicar en `/cluster-topics/sanitario/`

### Farmacéutico
- [ ] Copiar archivos template
- [ ] Personalizar contenido farmacéutico
- [ ] Agregar imágenes farmacéuticas
- [ ] Probar responsivo en móvil
- [ ] Verificar links en GA4
- [ ] Publicar en `/cluster-topics/farmaceutico/`

### Alimentario
- [ ] Copiar archivos template
- [ ] Personalizar contenido alimentario
- [ ] Agregar imágenes alimentarias
- [ ] Probar responsivo en móvil
- [ ] Verificar links en GA4
- [ ] Publicar en `/cluster-topics/alimentario/`

*(Repetir para Químico, Cosmética, Industrial, Customizado)*

## 🔗 ENLACES INTERNOS

Asegurar que todos los links sean correctos:

```html
<!-- Link a catálogo -->
<a href="../../catalogo/catalogo.html">Volver al Catálogo</a>

<!-- Link a home -->
<a href="../../">Inicio</a>

<!-- Link a contacto -->
<a href="../../contacto/">Solicitar Cotización</a>

<!-- Link a otros cluster topics -->
<a href="../sanitario/sanitario.html">piFLOW Sanitario</a>
<a href="../farmaceutico/farmaceutico.html">piFLOW Farmacéutico</a>
```

## 📱 TESTING

Después de crear cada cluster topic, verificar:

1. **Desktop (1920px)**
   - Layout correcto de 2 columnas en hero
   - Grid de características se muestra bien
   - Tabla de especificaciones legible

2. **Tablet (768px)**
   - Hero cambia a 1 columna
   - Grid de características: 2 columnas
   - Tabla sigue siendo responsive

3. **Mobile (480px)**
   - Hero: 1 columna vertical
   - Grid: 1 columna
   - Texto legible sin zoom
   - Botones clickeables

4. **GA4**
   - Verificar que trackea page_view del cluster
   - Verificar scroll depth tracking
   - Verificar CTA clicks

## 🎯 ORDEN RECOMENDADO

1. **Sanitario** - Más demanda, fotos de caso más claras
2. **Farmacéutico** - Necesidades bien definidas
3. **Alimentario** - Casos de uso variados
4. **Industrial** - Más genérico
5. **Químico** - Especificaciones técnicas complejas
6. **Cosmética** - Nicho más pequeño
7. **Customizado** - Flexible, menos contenido predefinido

---

**Tiempo estimado por cluster:** 2-3 horas (contenido + imágenes + testing)

**Total para 7 clusters:** 14-21 horas
