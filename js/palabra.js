let boton = document.getElementById('calcular');
let respuesta = document.getElementById('respuesta');

boton.addEventListener('click', sacarverbo);

function sacarverbo(){
    let verbo = document.getElementById('verbo').value;

    // Validar que el campo no esté vacío
    if (verbo.trim() === "") {
        respuesta.innerHTML = "Por favor, ingresa una palabra o texto.";
        return;
    }

    const primeraLetra = verbo.substring(0, 1);
    
    respuesta.innerHTML = `La palabra es "${verbo}" y la primera letra es la "${primeraLetra}"`;
}