let boton = document.getElementById('calcular');
let respuesta = document.getElementById('respuesta');

boton.addEventListener('click', sacarArea);

function sacarArea(){
    let inputVal = document.getElementById('RA').value;

    // Validar que no esté vacío, sea un número y no sea negativo
    if (inputVal.trim() === "" || isNaN(inputVal) || parseFloat(inputVal) < 0) {
        respuesta.innerHTML = "Por favor, ingresa un radio válido.";
        return;
    }

    let radio = parseFloat(inputVal);
    let area = Math.PI * Math.pow(radio, 2);
    
    // .toFixed(2) limita a 2 decimales para mejor lectura
    respuesta.innerHTML = `El área del círculo es ${area.toFixed(2)}`;
}