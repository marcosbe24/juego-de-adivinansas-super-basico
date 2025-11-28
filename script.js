//aca el juego selcciona un numero a azar entre 1 y 100
let numeroAzar  = Math.floor(Math.random() * 100) + 1;

let numeroEntrada = document.getElementById("numeroEntrada");
let mensaje = document.getElementById("mensaje");
let intentos = document.getElementById("intento");
let contadorIntentos = 0;

//esta accion se va a ejecutar cuando se toque el boton
function chequearresultado() {
    contadorIntentos ++;
    intentos.textContent = "Numero de intentos: " + contadorIntentos;
    let numeroIngresado = parseInt(numeroEntrada.value);

    if(numeroIngresado < 1 || numeroIngresado > 100 || isNaN(numeroIngresado)){
        mensaje.textContent = "introduce un valor valido entre 1 y 100 para poder jugar"  
        mensaje.style.color = "black"
        return;
    }
    if(numeroIngresado===numeroAzar){
        mensaje.textContent = "felicidades! has adivinado el numero has ganado la partida";
        mensaje.style.color = "green";
        numeroEntrada.disabled = true;
    }else if(numeroIngresado < numeroAzar){
        mensaje.textContent = "el numero es mayor al que dijiste";
        mensaje.style.color = "red";
    }else{
        mensaje.textContent = "el numero es menor al que dijiste";
        mensaje.style.color = "red";
    }
}