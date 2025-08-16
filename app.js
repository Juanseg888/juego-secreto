let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10
let numeroMaximoDeJuegos = 5

function asignarElementoTexto(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
  let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    if (numeroSecreto === numeroDeUsuario) {
      asignarElementoTexto ('p', `¡Correcto! Acertaste el número en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}.`);
      document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
      if (numeroDeUsuario > numeroSecreto) {
        asignarElementoTexto ('p', 'El número secreto es menor.');
      } else {
        asignarElementoTexto ('p', 'El número secreto es mayor.');
      }
      intentos++;
      limpiarCaja();
    }
    return;
}

function limpiarCaja () {
  document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
  let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

console.log(numeroGenerado);
console.log(listaNumerosSorteados);

if (listaNumerosSorteados.length == numeroMaximo) {
  asignarElementoTexto('p', 'Ya se sortearon todos los números posibles.')
} else if (listaNumerosSorteados.length == numeroMaximoDeJuegos) {
asignarElementoTexto('p', 'Número máximo de juegos alcanzado.')
  } else {

    if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
    } else {
      listaNumerosSorteados.push(numeroGenerado);
      return numeroGenerado;
    }
  }
}
function condicionesIniciales(){
  asignarElementoTexto('h1', 'Juego del número secreto');
  asignarElementoTexto('p', `Digita un número del 1 al ${numeroMaximo}:`);
  numeroSecreto = generarNumeroSecreto();
  intentos = 1;
}

function reiniciarJuego () {
  limpiarCaja();
  condicionesIniciales();
  document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

condicionesIniciales();




