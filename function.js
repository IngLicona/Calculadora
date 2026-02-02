const pantalla = document.getElementById('pantalla');
const botones = document.getElementById('botones');

let operacionActual = '';
let operadorSeleccionado = null;
let primerNumero = null;
let debeResetear = false;

botones.addEventListener('click', (e) => {
    const boton = e.target;
    
    if (!boton.matches('button')) return;
    
    const valor = boton.textContent;
    const operador = boton.dataset.operador;

    if (!operador) {
        // Es un número
        agregarNumero(valor);
    } else if (operador === 'decimal') {
        agregarDecimal();
    } else if (operador === 'limpiar') {
        limpiar();
    } else if (operador === 'igual') {
        calcular();
    } else {
        // Es un operador (+, -, *, /)
        seleccionarOperador(operador, valor);
    }
});

function agregarNumero(numero) {
    if (debeResetear) {
        pantalla.textContent = numero;
        debeResetear = false;
    } else {
        pantalla.textContent = pantalla.textContent === '0' 
            ? numero 
            : pantalla.textContent + numero;
    }
    operacionActual = pantalla.textContent;
}

function agregarDecimal() {
    if (debeResetear) {
        pantalla.textContent = '0.';
        debeResetear = false;
    } else if (!pantalla.textContent.includes('.')) {
        pantalla.textContent += '.';
    }
    operacionActual = pantalla.textContent;
}

function seleccionarOperador(operador, simbolo) {
    if (operacionActual === '') return;
    
    if (primerNumero !== null && operadorSeleccionado) {
        calcular();
    }
    
    primerNumero = parseFloat(operacionActual);
    operadorSeleccionado = operador;
    debeResetear = true;
}

function calcular() {
    if (primerNumero === null || operadorSeleccionado === null) return;
    
    const segundoNumero = parseFloat(operacionActual);
    let resultado;
    
    switch (operadorSeleccionado) {
        case 'mas':
            resultado = primerNumero + segundoNumero;
            break;
        case 'menos':
            resultado = primerNumero - segundoNumero;
            break;
        case 'multiplicar':
            resultado = primerNumero * segundoNumero;
            break;
        case 'dividir':
            resultado = segundoNumero !== 0 ? primerNumero / segundoNumero : 0;
            break;
        default:
            return;
    }
    
    pantalla.textContent = resultado.toString().substring(0, 12);
    operacionActual = resultado.toString();
    primerNumero = null;
    operadorSeleccionado = null;
    debeResetear = true;
}

function limpiar() {
    pantalla.textContent = '0';
    operacionActual = '';
    operadorSeleccionado = null;
    primerNumero = null;
    debeResetear = false;
}