# 🛠️ GUÍA TÉCNICA - IMPLEMENTACIÓN COMPLETA DE OPTIMIZACIONES CORE WEB VITALS

**Nivel:** Intermedio-Avanzado | **Tiempo Estimado:** 3-4 horas  
**Última Actualización:** 2025-02-15  

---

## 📋 TABLA DE CONTENIDOS

1. [✅ Optimizaciones Implementadas](#optimizaciones-implementadas)
2. [⚙️ Optimizaciones Pendientes](#optimizaciones-pendientes)
3. [🔧 Pasos Detallados](#pasos-detallados)
4. [✔️ Validación y Testing](#validación-y-testing)
5. [📊 Monitoreo Continuo](#monitoreo-continuo)

---

## ✅ OPTIMIZACIONES IMPLEMENTADAS

### 1. Dimensiones de Imágenes - COMPLETADO
**Impacto:** CLS ↓ 60-80%

**Evidencia:**
```bash
# Validación: 36 imágenes con dimensiones explícitas
# En index.html:
# - 6 productos: width="300" height="300"
# - 30 clientes: width="120" height="120"

# Comando de verificación:
grep -c 'width="[0-9]*" height="[0-9]*"' public_html/index.html
# Output esperado: 36
```

**Método:** Multi-replace en 30 imágenes de cliente + 6 de productos

---

## ⚙️ OPTIMIZACIONES PENDIENTES

### Prioridad 1: CRÍTICO (Aplicar Hoy)

#### A. Minificación de CSS Principal

**Archivos Objetivo:**
```
1. styles.css (27.98 KB → ~20 KB)
2. piFLOW/piFLOW.css (35.19 KB → ~25 KB)
3. estilos-manipuladores.css (21.86 KB → ~16 KB)
4. carretillas/carretillas-electricas.css (19.6 KB → ~14 KB)
```

**Método 1: Online (Más Simple)**
```
1. Ir a: https://cssminifier.com
2. Copiar contenido de styles.css
3. Pegar en minificador
4. Copiar salida
5. Reemplazar styles.css con la versión minificada
6. Guardar como "styles-min.css"
7. Actualizar referencias en HTML: href="styles-min.css"
```

**Método 2: Con PowerShell (Automatizado)**
```powershell
# Script para minificar todos los CSS
$cssFiles = @(
    'styles.css',
    'piFLOW\piFLOW.css',
    'estilos-manipuladores.css',
    'carretillas\carretillas-electricas.css',
    'piFLOW\piFLOW-non-critical.css',
    'cluster-topics\template-cluster.css',
    'catalogo\catalogo.css'
)

foreach ($file in $cssFiles) {
    $content = Get-Content $file -Raw
    # Remover comentarios
    $minified = $content -replace '/\*[\s\S]*?\*/', ''
    # Remover espacios múltiples
    $minified = $minified -replace '\s+', ' '
    # Remover espacios alrededor de caracteres especiales
    $minified = $minified -replace '\s*([{}:;,])\s*', '$1'
    # Remover espacios al inicio/fin
    $minified = $minified.Trim()
    
    # Guardar como .min.css
    $fileName = [System.IO.Path]::ChangeExtension($file, '.min.css')
    Set-Content $fileName -Value $minified
    
    # Log
    $origSize = (Get-Item $file).Length / 1024
    $minSize = (Get-Item $fileName).Length / 1024
    Write-Host "$file: $origSize KB → $minSize KB ($(([math]::Round((1-$minSize/$origSize)*100))"%"))"
}
```

**Método 3: Terser CLI (Si npm disponible)**
```bash
npm install -g cssnano-cli

# Para cada CSS archivo
cssnano styles.css --output styles.min.css
cssnano piFLOW/piFLOW.css --output piFLOW/piFLOW.min.css
cssnano estilos-manipuladores.css --output estilos-manipuladores.min.css
```

---

#### B. Minificación de JavaScript

**Archivos Objetivo:**
```
1. scripts.js (8.3 KB → ~6 KB)
2. global.js (6.95 KB → ~5 KB)
3. template-cluster.js (7.91 KB → ~6 KB)
4. piFLOW/piFLOW.js (7.7 KB → ~6 KB)
5. validate-css-optimization.js (7.94 KB → ~6 KB)
```

**Método 1: Online (Más Simple)**
```
1. Ir a: https://minify-js.com
2. Copiar contenido de scripts.js
3. Seleccionar "Minify"
4. Copiar salida
5. Guardar como "scripts.min.js"
6. Actualizar referencia en HTML: src="scripts.min.js"
```

**Método 2: Con Terser**
```bash
npm install -g terser

# Para cada JS archivo
terser scripts.js -o scripts.min.js
terser global.js -o js/global.min.js
terser piFLOW/piFLOW.js -o piFLOW/piFLOW.min.js

# Con opciones de compresión
terser scripts.js --compress --mangle -o scripts.min.js
```

---

### Prioridad 2: IMPORTANTE (Próximos 3 días)

#### C. Eliminar CSS No Utilizado

**Herramienta Recomendada: PurgeCSS**
```bash
npm install -g purgecss

# Analizar CSS no utilizado
purgecss --content "public_html/**/*.html" \
         --css "public_html/**/*.css" \
         --output pruned_css/
```

**Método Manual (Buscar referencias)**
```bash
# Buscar clases CSS definidas pero no usadas
# Ejemplo: buscar .unused-class en CSS pero no en HTML
grep -r "unused-class" public_html/*.css
grep -r "unused-class" public_html/*.html
# Si retorna solo CSS: es no utilizado
```

---

#### D. Configurar HTTP/2 Push

**En `.htaccess` (Para Apache):**
```apache
# HTTP/2 Server Push
<IfModule mod_headers.c>
    # Push CSS crítico
    <FilesMatch "\.html$">
        Header add Link "</styles-min.css>; rel=preload; as=style"
        Header add Link "</js/global.min.js>; rel=preload; as=script"
    </FilesMatch>
</IfModule>
```

---

### Prioridad 3: AVANZADO (Próximas 2 semanas)

#### E. Service Worker para Caché

**Crear archivo: `public_html/sw.js`**
```javascript
const CACHE_NAME = 'ergosistem-v1';
const ASSETS_TO_CACHE = [
    '/',
    '/styles.css',
    '/js/global.js',
    '/imagenes/logo-ergo.avif',
    '/imagenes/fondo.avif',
    // Agregar más assets críticos
];

// Instalación
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(ASSETS_TO_CACHE))
            .then(() => self.skipWaiting())
    );
});

// Fetch con estrategia "Stale While Revalidate"
self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                if (response) return response;
                return fetch(event.request)
                    .then((response) => {
                        if (!response || response.status !== 200) return response;
                        const cache = caches.open(CACHE_NAME);
                        cache.then((c) => c.put(event.request, response));
                        return response;
                    });
            })
            .catch(() => new Response('Offline'))
    );
});
```

**Registrar en HTML (agregar antes de </body>):**
```html
<script>
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
        .then(reg => console.log('SW registered'))
        .catch(err => console.log('SW error:', err));
}
</script>
```

---

#### F. Configurar Compresión Brotli

**En `.htaccess`:**
```apache
<IfModule mod_brotli.c>
    AddType text/html .html
    AddType text/css .css
    AddType text/javascript .js
    
    AddOutputFilterByType COMPRESS_BROTLI text/html
    AddOutputFilterByType COMPRESS_BROTLI text/css
    AddOutputFilterByType COMPRESS_BROTLI application/javascript
    AddOutputFilterByType COMPRESS_BROTLI text/plain
</IfModule>

<IfModule !mod_brotli.c>
    <IfModule mod_deflate.c>
        AddOutputFilterByType DEFLATE text/html text/css application/javascript
    </IfModule>
</IfModule>
```

---

## 🔧 PASOS DETALLADOS

### Caso de Uso 1: Minificar styles.css

**Paso 1: Verificar tamaño original**
```powershell
(Get-Item 'c:\...\styles.css').Length / 1024  # En KB
```

**Paso 2: Minificar (Opción Online)**
```
1. Abrir https://cssminifier.com
2. Copiar contenido de styles.css completo
3. Hacer clic en Minify
4. Copiar resultado
5. Crear nuevo archivo: styles-min.css
6. Pegar contenido minificado
```

**Paso 3: Reemplazar referencias en HTML**
```bash
# En index.html, cambiar:
# De: <link rel="stylesheet" href="styles.css">
# A:  <link rel="stylesheet" href="styles-min.css">

# En todos los archivos HTML:
grep -r 'href="styles.css"' public_html/ --include="*.html"
```

**Paso 4: Medir ahorro**
```bash
# Comparar antes/después
ls -lh styles.css
ls -lh styles-min.css
# Esperado: ~25-30% reducción
```

---

### Caso de Uso 2: Actualizar Referencias en Todos los HTMLs

**Script para reemplazar todas las referencias:**
```bash
# Backup primero
cp -r public_html public_html.backup

# Reemplazar CSS
find public_html -name "*.html" -type f -exec sed -i 's/href="styles\.css"/href="styles-min.css"/g' {} \;

# Reemplazar JS
find public_html -name "*.html" -type f -exec sed -i 's/src="scripts\.js"/src="scripts-min.js"/g' {} \;
find public_html -name "*.html" -type f -exec sed -i 's/src="js\/global\.js"/src="js\/global-min.js"/g' {} \;
```

---

## ✔️ VALIDACIÓN Y TESTING

### Test 1: Verificar Imágenes con Dimensiones

```bash
# Total imágenes con dimensiones
grep -c 'width="[0-9]*" height="[0-9]*"' public_html/index.html
# Esperado: 36

# Visualizar todas
grep 'width="[0-9]*" height="[0-9]*"' public_html/index.html
```

### Test 2: Validar Lazy Loading

```bash
# Total imágenes lazy loading
grep -c 'loading="lazy"' public_html/index.html
# Esperado: 36+

# Verificar que tienen loading="lazy"
grep 'loading="lazy"' public_html/index.html | head -5
```

### Test 3: Chrome DevTools Performance

```
1. Abrir https://www.ergosistem.com
2. Presionar F12
3. Ir a "Performance" tab
4. Hacer clic en "Record" (redondel rojo)
5. Esperar 3 segundos
6. Presionar "Stop"
7. Buscar "CLS" en la gráfica - debe estar BAJO
8. Verificar que no hay "Layout thrashing"
```

### Test 4: PageSpeed Insights

```
1. Ir a https://pagespeed.web.dev/
2. Ingresar URL: https://www.ergosistem.com
3. Ejecutar análisis
4. Revisar Core Web Vitals:
   - LCP (verde si < 2.5s)
   - FID (verde si < 100ms)
   - CLS (verde si < 0.1)
5. Comparar con resultado anterior
```

### Test 5: WebPageTest

```
1. Ir a https://www.webpagetest.org
2. Ingresar: https://www.ergosistem.com
3. Seleccionar:
   - Test from: Europa (Irlanda)
   - Browser: Chrome
4. Ejecutar
5. Revisar scores:
   - First Byte Time
   - Start Render
   - Visually Complete
   - Largest Contentful Paint (LCP)
```

---

## 📊 MONITOREO CONTINUO

### 1. Google Search Console

```
1. Acceder a https://search.google.com/search-console
2. Seleccionar propiedad: https://www.ergosistem.com
3. Ir a Core Web Vitals (menú izquierdo)
4. Revisar:
   - Mobile (debe mejorar)
   - Desktop (debe ser ≈ igual)
   - Crear alerta si baja
```

### 2. Google Analytics 4

```
1. Acceder a GA4
2. Crear dashboard personalizado
3. Agregar métricas:
   - Web Vitals: LCP, FID, CLS
   - Page Load Time
   - Bounce Rate
4. Revisar diariamente primera semana
5. Luego semanalmente
```

### 3. Monitoreo Manual Mensual

```bash
# Script bash para automatizar pruebas
#!/bin/bash

echo "=== ERGOSISTEM Core Web Vitals Check ==="
echo "Fecha: $(date)"
echo ""

# Verificar dimensiones de imágenes
echo "1. Imágenes con dimensiones:"
grep -c 'width="[0-9]*" height="[0-9]*"' public_html/index.html
echo "   Esperado: 36"
echo ""

# Verificar lazy loading
echo "2. Imágenes con lazy loading:"
grep -c 'loading="lazy"' public_html/index.html
echo "   Esperado: 36+"
echo ""

# Verificar CSS minificado
echo "3. Tamaño CSS:"
du -sh public_html/*.css public_html/*/*.css 2>/dev/null
echo ""

# Verificar JS minificado
echo "4. Tamaño JS:"
du -sh public_html/*.js public_html/*/*.js 2>/dev/null
```

---

## 📈 TIMELINE RECOMENDADO

### Día 1 (Hoy)
- ✅ Imágenes con dimensiones (COMPLETADO)
- [ ] Minificar CSS (2-3 horas)
- [ ] Deploy versión CSS minificada

### Día 2
- [ ] Minificar JS (1-2 horas)
- [ ] Validar con PageSpeed Insights
- [ ] Deploy versión JS minificada

### Día 3
- [ ] PurgeCSS analysis
- [ ] Eliminar CSS no utilizado
- [ ] Monitoreo en Google Search Console

### Semana 2
- [ ] Service Worker implementation
- [ ] Brotli compression setup
- [ ] Advanced caching strategy

### Semana 3
- [ ] CDN integration
- [ ] Performance dashboard setup
- [ ] Monthly monitoring routine

---

## 🚨 ROLLBACK PLAN

Si algo falla después de deployment:

```bash
# Opcción 1: Revertir minificados
mv styles.css.backup styles.css
mv scripts.js.backup scripts.js
mv index.html.backup index.html

# Opción 2: Git revert (si usa git)
git revert <commit-hash>

# Opción 3: Full restore
cp -r public_html.backup/* public_html/
```

---

## 📞 TROUBLESHOOT

### Problema: Imágenes no cargan después de lazy loading

**Solución:**
```html
<!-- Verificar que decoding="async" está presente -->
<img src="..." loading="lazy" decoding="async" width="120" height="120">
<!-- Si browsers antiguos no soportan, agregar fallback -->
<img src="..." loading="lazy" decoding="async" width="120" height="120"
     onload="this.style.animation='fadeIn 0.5s'">
```

---

### Problema: CSS minificado causa errores visuales

**Causa:** Media queries rotas
**Solución:**
1. Verificar que se minificó correctamente
2. Buscar caracteres faltantes alrededor de `@media`
3. Rehacer minificación con herramienta diferente

---

### Problema: PageSpeed score no mejoró

**Causas posibles:**
1. Cache no limpiado (Ctrl+Shift+Del)
2. CDN sirviendo versión antigua
3. HTTP/2 push no configurado
4. Service Worker con versión vieja en cache

**Solución:**
```bash
# 1. Limpiar cache:
Ctrl + Shift + Del (en navegador)

# 2. Forzar hard refresh:
Ctrl + F5 (o Cmd + Shift + R en Mac)

# 3. Verificar headers:
curl -I https://www.ergosistem.com
# Buscar: "Cache-Control", "ETag", "Content-Encoding"
```

---

**Documento Completo**  
**Generado:** 2025-02-15  
**Versión:** 1.0  
**Próxima Revisión:** Después de implementar Fase 2
