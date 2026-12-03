let boton = document.getElementById('calcular');
let respuesta = document.getElementById('respuesta');

boton.addEventListener('click', cop);

function cop(){
    let inputVal = document.getElementById('dolares').value;

    // Validar que el campo no esté vacío o contenga letras
    if (inputVal.trim() === "" || isNaN(inputVal)) {
        respuesta.innerHTML = "Por favor, ingresa una cantidad válida.";
        return;
    }

    let dolares = parseFloat(inputVal);
    let precioDolar = 4700;
    let pesoCol = precioDolar * dolares;

    // .toLocaleString('es-CO') ayuda a formatear el número con puntos de miles
    respuesta.innerHTML = `La conversión es: $${pesoCol.toLocaleString('es-CO')} COP`;
}