# Productos Manipulables - Documentación

## Estructura de Carpetas

```
productos-manipulables/
├── sacos/
│   ├── sacos.html
│   ├── sacos.css
│   └── sacos.js
├── cajas/
│   ├── cajas.html
│   ├── cajas.css
│   └── (usa productos-manipulables.js)
├── baldes/
│   ├── baldes.html
│   └── (usa CSS y JS compartidos)
├── planchas/
│   ├── planchas.html
│   └── (usa CSS y JS compartidos)
├── kegs/
│   ├── kegs.html
│   └── (usa CSS y JS compartidos)
├── equipaje/
│   ├── equipaje.html
│   └── (usa CSS y JS compartidos)
├── productos-manipulables.css (CSS compartido)
└── productos-manipulables.js (JS compartido)
```

## Productos Incluidos

Los 6 productos corresponden a la sección "Tipos de Productos que Manejamos" en `manipuladores-ergonomicos.html`:

1. **Sacos** - Sacos de cualquier volumen sin daños al contenido
2. **Cajas** - Paletizado y embalaje de cajas de cartón, plástico y madera
3. **Baldes** - Contenedores de distintos tamaños para química, alimentaria y servicios
4. **Planchas** - Láminas de metal, vidrio o compuestos con máxima precisión
5. **Kegs** - Barriles y toneles para industria cervecera, alimentaria y bebidas
6. **Equipaje** - Soluciones para manipulación en aeropuertos y puertos marítimos

## Cómo Agregar un Nuevo Producto

1. **Crear carpeta**: `mkdir <nombre-producto>`

2. **Crear HTML** desde el template de cualquier producto existente y adaptar:
   - Cambiar título, subtítulo y descripción
   - Ajustar características principales (4 items)
   - Modificar especificaciones técnicas
   - Actualizar enlaces a otros productos

3. **CSS Específico** (opcional):
   - Si necesita estilos únicos, crear `<nombre>.css`
   - Si reutiliza estilos compartidos, solo referenciar `productos-manipulables.css`

4. **Sin JS específico necesario**:
   - Todos usan el `productos-manipulables.js` compartido
   - Se incluye automáticamente con rutas relativas correctas

## Rutas Relativas en HTML

Cada página está anidada 2 niveles desde la raíz:
- `productos-manipulables/<producto>/<producto>.html`

Se usa este patrón para las rutas:
```html
<link rel="stylesheet" href="../../../../styles.css">
<link rel="stylesheet" href="../../productos-manipulables.css">
<script src="../../../../js/global.js"></script>
<script src="../../productos-manipulables.js"></script>
```

## Colores de Accento por Producto

Cada producto tiene un `--accent-color` identificable:

- **Sacos**: #8B4513 (Marrón)
- **Cajas**: #007AFF (Azul)
- **Baldes**: #FF9500 (Naranja)
- **Planchas**: #50C878 (Verde)
- **Kegs**: #D4A574 (Oro)
- **Equipaje**: #6366F1 (Índigo)

Se define en cada página HTML dentro de la sección `.blog-hero`:
```html
<section class="blog-hero" style="--accent-color: #007AFF;">
```

## Enlazando desde Otras Páginas

Desde `manipuladores-ergonomicos.html` o cualquier otra página:
```html
<a href="manipuladores-ergonomicos/productos-manipulables/sacos/sacos.html">Ver Sacos</a>
```

## Características Reutilizables

### CSS Compartido (productos-manipulables.css)
- Estilos Hero Section
- Grid de Características
- Tabla de Especificaciones Técnicas
- Grid de Productos Relacionados
- Back Button
- Responsive Design

### JS Compartido (productos-manipulables.js)
- Back Button Handler
- Smooth Scroll
- Google Analytics Integration (if available)
- Section Tracking
- CTA Click Tracking

## Mejoras Futuras

- Integrar con sistema de búsqueda/filtrado
- Agregar carrusel de casos de éxito por producto
- Implementar comparador de especificaciones
- Agregar videos de demostración
- Integrar con sistema de cotización
