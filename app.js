// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

function agregarAmigo() {
    let amigoInput = document.getElementById('amigo');
    let nombre = amigoInput.value.trim();
    
    if (nombre === '') {
        alert('Por favor, ingrese un nombre.');
        return;
    }

    amigos.push(nombre);
    amigoInput.value = ''; 

    mostrarListaAmigos();
}

function mostrarListaAmigos() {
    let listaAmigos = document.getElementById('listaAmigos');
    listaAmigos.innerHTML = ''; 

    amigos.forEach(amigo => {
        let li = document.createElement('li');
        li.textContent = amigo;
        listaAmigos.appendChild(li);
    });
}

function sortearAmigo() {
    let resultado = document.getElementById('resultado');

    if (amigos.length < 2) {
        alert('Se necesitan al menos dos amigos para realizar el sorteo.');
        return;
    }

    let amigoSorteado = amigos[Math.floor(Math.random() * amigos.length)];
    
    resultado.textContent = `¡El amigo sorteado es: ${amigoSorteado}!`;
}
function limpiarLista() {
    amigos = []; 
    mostrarListaAmigos(); 

    let resultado = document.getElementById('resultado');
    resultado.textContent = '';
}
