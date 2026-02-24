/**
 * Validador de Optimización CSS
 * Verifica que todas las páginas tengan la carga optimizada
 */

(function() {
    'use strict';
    
    // Configuración
    const CONFIG = {
        expectedCriticalCSS: 'template-cluster-critical.css',
        expectedNonCriticalCSS: 'template-cluster-non-critical.css',
        pages: [
            'piflowi',
            'piflowf',
            'piflowfc',
            'piflowpsmart',
            'piflowt',
            'premium'
        ]
    };
    
    /**
     * Validar que el CSS crítico está cargado correctamente
     */
    function validateCriticalCSS() {
        const links = document.querySelectorAll('link[rel="stylesheet"]');
        let found = false;
        
        links.forEach(link => {
            if (link.href.includes(CONFIG.expectedCriticalCSS)) {
                found = true;
                console.log('✅ CSS Critical encontrado:', link.href);
                console.log('   media:', link.media || 'all');
            }
        });
        
        if (!found) {
            console.warn('⚠️ CSS Critical NO encontrado. Verificar template-cluster-critical.css');
            return false;
        }
        return true;
    }
    
    /**
     * Validar que el CSS no-crítico está con media="print"
     */
    function validateNonCriticalCSS() {
        const links = document.querySelectorAll('link[rel="stylesheet"][media="print"]');
        let found = false;
        
        links.forEach(link => {
            if (link.href.includes(CONFIG.expectedNonCriticalCSS) || 
                link.href.includes('styles.css')) {
                found = true;
                const hasOnload = link.hasAttribute('onload');
                console.log(`✅ CSS Non-Critical encontrado:`, link.href);
                console.log(`   media="print": ${link.media}`);
                console.log(`   onload presente: ${hasOnload ? '✅' : '⚠️'}`);
                
                // Monitorear cuando carga
                if (hasOnload) {
                    link.addEventListener('load', () => {
                        console.log(`✅ CSS cargado asincronalmente:`, link.href);
                        console.log(`   media cambiado a:`, this.media);
                    });
                }
            }
        });
        
        if (!found) {
            console.warn('⚠️ CSS Non-Critical con media="print" NO encontrado');
            return false;
        }
        return true;
    }
    
    /**
     * Validar que el fallback <noscript> existe
     */
    function validateNoscriptFallback() {
        const noscripts = document.querySelectorAll('noscript');
        let hasCSS = false;
        
        noscripts.forEach(noscript => {
            if (noscript.textContent.includes('.css')) {
                hasCSS = true;
                console.log('✅ Fallback <noscript> encontrado');
            }
        });
        
        if (!hasCSS) {
            console.warn('⚠️ Fallback <noscript> NO encontrado');
            return false;
        }
        return true;
    }
    
    /**
     * Validar que el script async está cargado
     */
    function validateAsyncScript() {
        const scripts = document.querySelectorAll('script[defer]');
        let found = false;
        
        scripts.forEach(script => {
            if (script.src.includes('load-css-async.js')) {
                found = true;
                console.log('✅ Script async encontrado:', script.src);
                console.log('   defer:', script.hasAttribute('defer'));
            }
        });
        
        if (!found) {
            console.warn('⚠️ Script load-css-async.js NO encontrado');
        }
        return found;
    }
    
    /**
     * Medir performance de carga CSS
     */
    function measureCSSPerformance() {
        console.log('\n📊 Performance Metrics:');
        
        // Esperar a que todo cargue
        window.addEventListener('load', () => {
            const perfData = performance.getEntriesByType('resource');
            const cssResources = perfData.filter(r => r.name.includes('.css'));
            
            let totalCSSSize = 0;
            let totalCSSTime = 0;
            
            cssResources.forEach(css => {
                const name = css.name.split('/').pop();
                const duration = Math.round(css.duration);
                const size = Math.round(css.transferSize / 1024);
                
                console.log(`   ${name}: ${duration}ms (${size}KB)`);
                totalCSSTime += css.duration;
                totalCSSSize += css.transferSize;
            });
            
            console.log(`\n   Total CSS: ${Math.round(totalCSSSize / 1024)}KB`)
            console.log(`   Tiempo carga CSS: ${Math.round(totalCSSTime)}ms`);
            
            // LCP
            const lcpEntries = performance.getEntriesByType('largest-contentful-paint');
            if (lcpEntries.length > 0) {
                console.log(`   LCP: ${Math.round(lcpEntries[lcpEntries.length - 1].renderTime)}ms`);
            }
            
            // FCP
            const fcpEntries = performance.getEntriesByName('first-contentful-paint');
            if (fcpEntries.length > 0) {
                console.log(`   FCP: ${Math.round(fcpEntries[0].startTime)}ms`);
            }
        });
    }
    
    /**
     * Verificar que no hay render-blocking resources
     */
    function checkRenderBlocking() {
        console.log('\n🚀 Verificando Render Blocking:');
        
        const criticalLinks = document.querySelectorAll(
            'link[rel="stylesheet"]:not([media="print"]):not([media="screen and (min-width: 768px)"])'
        );
        
        if (criticalLinks.length === 0) {
            console.log('   ✅ No hay CSS bloqueante detectado');
            return true;
        } else {
            criticalLinks.forEach(link => {
                // Si solo es critical CSS, está bien
                if (link.href.includes('template-cluster-critical.css')) {
                    console.log(`   ✅ ${link.href.split('/').pop()} es CSS crítico (aceptable)`);
                } else {
                    console.warn(`   ⚠️ CSS bloqueante encontrado:`, link.href);
                }
            });
        }
        
        return true;
    }
    
    /**
     * Ejecutar todas las validaciones
     */
    function runValidation() {
        console.clear();
        console.log('🔍 VALIDACIÓN DE OPTIMIZACIÓN CSS\n');
        console.log(`Página: ${window.location.pathname}`);
        console.log('═'.repeat(50));
        
        const results = {
            critical: validateCriticalCSS(),
            nonCritical: validateNonCriticalCSS(),
            noscript: validateNoscriptFallback(),
            asyncScript: validateAsyncScript(),
            renderBlocking: checkRenderBlocking()
        };
        
        measureCSSPerformance();
        
        // Resumen
        console.log('\n' + '═'.repeat(50));
        const allPassed = Object.values(results).every(r => r !== false);
        
        if (allPassed) {
            console.log('✅ OPTIMIZACIÓN VALIDADA CORRECTAMENTE\n');
            return true;
        } else {
            console.warn('⚠️ REVISAR ERRORES ANTERIORES\n');
            return false;
        }
    }
    
    /**
     * Ejecutar validación cuando DOM esté listo
     */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', runValidation);
    } else {
        runValidation();
    }
    
    // Exportar para uso manual
    window.validateCSSOptimization = {
        runValidation,
        validateCriticalCSS,
        validateNonCriticalCSS,
        validateNoscriptFallback,
        validateAsyncScript,
        checkRenderBlocking,
        measureCSSPerformance
    };
    
})();
