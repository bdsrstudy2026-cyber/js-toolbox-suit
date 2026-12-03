let boton = document.getElementById('calcular');
let respuesta = document.getElementById('respuesta');

boton.addEventListener('click', sacarPeso);

function sacarPeso(){
    let inputVal = document.getElementById('pesodePersona').value;

    // Validar que el campo no esté vacío, contenga letras o sea un valor negativo
    if (inputVal.trim() === "" || isNaN(inputVal) || parseFloat(inputVal) <= 0) {
        respuesta.innerHTML = "Por favor, ingresa un peso válido.";
        return;
    }

    let pesodePersona = parseFloat(inputVal);
    let gravedad_tierra = 9.81;
    let gravedad_marte = 3.711;
    
    let peso = (gravedad_marte * pesodePersona) / gravedad_tierra;

    respuesta.innerHTML = `Tu peso en Marte es ${peso.toFixed(2)} kg`;
}