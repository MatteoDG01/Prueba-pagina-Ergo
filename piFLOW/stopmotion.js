// Stop Motion Animation Controller - Non-blocking
// Los fotogramas se muestran automáticamente por CSS en el orden: 4,3,2,1,5,6,7,8
if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
        console.log('Stop motion animation initialized');
    });
} else {
    setTimeout(() => {
        console.log('Stop motion animation initialized');
    }, 100);
}
