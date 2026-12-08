
// Mensaje de bienvenida
console.log("Bienvenidos al Acuario Nacional");

// Efecto al seleccionar una opción del menú
const enlaces = document.querySelectorAll("nav a");

enlaces.forEach(enlace => {
    enlace.addEventListener("click", function() {
        console.log("Visitando sección: " + this.textContent);
    });
});

// Mensaje al cargar la página
window.addEventListener("load", function() {
    console.log("Página del Acuario Nacional cargada correctamente");
});
