document.getElementById("botonColor").addEventListener("click", function() {
    const colores = ["#FFB6C1", "#87CEFA", "#98FB98", "#FFD700", "#FF7F50"];
    const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
    document.body.style.backgroundColor = colorAleatorio;
});
