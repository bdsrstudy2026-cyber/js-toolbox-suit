let boton = document.getElementById('calcular');
let respuesta = document.getElementById('respuesta');

boton.addEventListener('click', sacarArea);

function sacarArea(){
    let inputBase = document.getElementById('base').value;
    let inputAltura = document.getElementById('altura').value;

    // Validar que no estén vacíos, que sean números y no sean negativos
    if (inputBase.trim() === "" || inputAltura.trim() === "" || isNaN(inputBase) || isNaN(inputAltura)) {
        respuesta.innerHTML = "Por favor, ingresa valores numéricos válidos en ambos campos.";
        return;
    }

    let base = parseFloat(inputBase);
    let altura = parseFloat(inputAltura);

    if (base <= 0 || altura <= 0) {
        respuesta.innerHTML = "La base y la altura deben ser mayores a cero.";
        return;
    }

    let area = (base * altura) / 2;

    respuesta.innerHTML = `El área del triángulo es ${area.toFixed(2)}`;
}