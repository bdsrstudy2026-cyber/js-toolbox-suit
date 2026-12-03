let boton = document.getElementById('calcular');
let respuesta = document.getElementById('respuesta');

boton.addEventListener('click', contarLetras);

function contarLetras(){
    let verbo = document.getElementById('verbo').value;

    // Validar que el campo no esté vacío
    if (verbo.trim() === "") {
        respuesta.innerHTML = "Por favor, ingresa una palabra o frase.";
        return;
    }

    // Cuenta todos los caracteres (ignorando espacios accidentales al inicio/final)
    const totalCaracteres = verbo.trim().length;
    
    // Opcional: Si quieres contar SOLO letras/caracteres sin espacios internos:
    // const soloLetras = verbo.replace(/\s+/g, '').length;

    respuesta.innerHTML = `El número de caracteres es: ${totalCaracteres}`;
}