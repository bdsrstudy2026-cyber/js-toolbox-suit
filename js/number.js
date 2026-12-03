let boton = document.getElementById('calcular');
let respuesta = document.getElementById('respuesta');

boton.addEventListener('click', sacarNumero);

function sacarNumero(){
    let inputVal = document.getElementById('numero').value;

    // Validar que el campo no esté vacío o contenga letras
    if (inputVal.trim() === "" || isNaN(inputVal)) {
        respuesta.innerHTML = "Por favor, ingresa un número válido.";
        return;
    }

    let numero = parseInt(inputVal);

    if (numero % 2 === 0) {
        respuesta.innerHTML = `El número ${numero} es par`;
    } else {
        respuesta.innerHTML = `El número ${numero} es impar`;
    }
}