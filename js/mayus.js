let boton = document.getElementById('calcular');
let respuesta = document.getElementById('respuesta');

boton.addEventListener('click', cMayus);

function cMayus(){
    let verbo = document.getElementById('verbo').value;

    // Validar que el campo no esté vacío
    if (verbo.trim() === "") {
        respuesta.innerHTML = "Por favor, ingresa un texto.";
        return;
    }

    const palabraMayus = verbo.toUpperCase();
    respuesta.innerHTML = `Texto en mayúsculas: ${palabraMayus}`;
}