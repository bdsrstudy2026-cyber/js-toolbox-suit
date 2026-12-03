let boton = document.getElementById('calcular');
let respuesta = document.getElementById('respuesta');

boton.addEventListener('click', sacarHipotenusa);

function sacarHipotenusa(){
    let inputCA = document.getElementById('CA').value;
    let inputCB = document.getElementById('CB').value;

    // Validar que no estén vacíos, que sean números y no sean negativos
    if (inputCA.trim() === "" || inputCB.trim() === "" || isNaN(inputCA) || isNaN(inputCB)) {
        respuesta.innerHTML = "Por favor, ingresa valores numéricos válidos en ambos catetos.";
        return;
    }

    let CA = parseFloat(inputCA);
    let CB = parseFloat(inputCB);

    if (CA < 0 || CB < 0) {
        respuesta.innerHTML = "Los catetos no pueden ser negativos.";
        return;
    }

    // Cálculo usando parseFloat para conservar la precisión decimal
    let hipotenusa = Math.sqrt(Math.pow(CA, 2) + Math.pow(CB, 2));

    respuesta.innerHTML = `La hipotenusa es ${hipotenusa.toFixed(2)}`;
}