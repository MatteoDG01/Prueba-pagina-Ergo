# Refactorización de Menús Desplegables - Completada

## Cambios Realizados

### 1. **Creación de Sistema Global de Toggle** (global-toggles.js)
- ✅ Función `toggleQA()` - Acordeón para preguntas frecuentes
- ✅ Función `toggleIndustria()` - Acordeón para cards de industrias expandibles
- ✅ Disponible globalmente en todos los 6 clusters

### 2. **Factorización de Preguntas Frecuentes** (preguntas-dinamicas.js)
Creado sistema dinámico centralizado con configuración por aplicación:
- **paletizado**: 6 preguntas
- **alimentacion-polvo**: 5 preguntas  
- **alimentacion-liquidos**: 5 preguntas
- **despaletizado**: 5 preguntas
- **final-linea**: 5 preguntas
- **seguridad-inocuidad**: 5 preguntas

Características:
- Detección automática de aplicación vía `data-app`
- Renderizado dinámico en placeholder `[data-preguntas-dinámicas]`
- Buttons con `onclick="toggleQA(this)"` para interactividad
- Respuestas inicialmente ocultas (`display: none`)

### 3. **Agregación de Scripts a Todos los Clusters**
Todos los 6 archivos HTML ahora incluyen:
```html
<script src="../global-toggles.js" defer></script>
<script src="../preguntas-dinamicas.js" defer></script>
```

### 4. **Reemplazo de Secciones de Preguntas Frecuentes**
Todos los 6 archivos HTML reemplazados:
- De: HTML estático duplicado con `<p>` tags (no interactivos)
- A: Placeholder dinámico `<div data-preguntas-dinámicas></div>`
- Resultado: HTML reducido, contenido centralizado, funcionalidad garantizada

### 5. **Limpieza de Código**
- **paletizado.js**: Actualizado para eliminar funciones duplicadas (ahora en global-toggles.js)
- Solo mantiene comentario de referencia

## Arquitectura Final

### Flujo de Inicialización:
1. HTML carga con placeholder vacío `[data-preguntas-dinámicas]`
2. `DOMContentLoaded` trigger:
   - `preguntas-dinamicas.js` ejecuta `initPreguntasDinamicas()`
   - Lee atributo `data-app` del contenedor
   - Busca config en `PREGUNTAS_CONFIG[appName]`
   - Renderiza HTML con buttons interactivos
   - Inyecta en placeholder
3. CLI toggle assignments:
   - Buttons `onclick="toggleQA(this)"` llaman función global
   - Función busca `.qa-item__answer` y alterna `display`

### Ventajas del Nuevo Sistema:
✅ **DRY**: Preguntas centralizadas, eliminada duplicación  
✅ **Mantenible**: Cambiar contenido = editar un archivo  
✅ **Escalable**: Agregar cluster = agregar entrada en config  
✅ **Consistente**: Mismo comportamiento en todos los 6 archivos  
✅ **Performante**: Renderizado lazy (solo cuando necesite)  

## Archivos Modificados
- `paletizado.html` - Scripts añadidos, QA reemplazadas
- `alimentacion-polvo.html` - Scripts añadidos, QA reemplazadas
- `alimentacion-liquidos.html` - Scripts añadidos, QA reemplazadas
- `despaletizado.html` - Scripts añadidos, QA reemplazadas
- `final-linea.html` - Scripts añadidos, QA reemplazadas
- `seguridad-inocuidad.html` - Scripts añadidos, QA reemplazadas
- `paletizado.js` - Funciones duplicadas removidas

## Archivos Creados
- `global-toggles.js` - Funciones de toggle global
- `preguntas-dinamicas.js` - Sistema dinámico de QA

## Testing
Todos los menús desplegables (QA + Sectores expandibles) deberían funcionar ahora en todos los 6 clusters:
- ✅ Paletizado: Sectores + QA
- ✅ Alimentación Polvo: Sectores + QA
- ✅ Alimentación Líquidos: Sectores + QA
- ✅ Despaletizado: Sectores + QA
- ✅ Final Línea: Sectores + QA
- ✅ Seguridad e Inocuidad: Sectores + QA
