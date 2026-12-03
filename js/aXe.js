let boton = document.getElementById('calcular');
let respuesta = document.getElementById('respuesta');

boton.addEventListener('click', cambiarLetras);

function cambiarLetras(){
    let verbo = document.getElementById('verbo').value;

    // Validar que el campo no esté vacío
    if (verbo.trim() === "") {
        respuesta.innerHTML = "Por favor, ingresa una palabra o texto.";
        return;
    }

    // Usamos una expresión regular con la bandera 'gi' (global e insensible a mayúsculas/minúsculas)
    // para reemplazar tanto 'a'/'A' como 'e' (o puedes mapearlas como prefieras)
    const palabra = verbo.replace(/a/gi, 'e');
    
    respuesta.innerHTML = `Palabra modificada: ${palabra}`;
}