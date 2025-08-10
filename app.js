// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

document.getElementById("amigo").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        agregarAmigo();
    }
});

function agregarAmigo() {
    let amigo = document.getElementById("amigo").value.trim();

    if (amigo === "") {
        alert("Por favor ingresa un nombre válido.");
        return;
    }

    if (amigos.includes(amigo)) {
        alert("Este nombre ya está en la lista.");
        return;
    }

    amigos.push(amigo);
    console.log(amigos);

    document.getElementById("amigo").value = "";

    document.getElementById("listaAmigos").innerText = amigos.join(", ");
}

function sortearAmigo() {
    if (amigos.length === 0) {
        console.log("No hay amigos para sortear.");
        document.getElementById("resultado").innerText = "No hay amigos para sortear.";
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSeleccionado = amigos[indiceAleatorio];
    document.getElementById("resultado").innerText = "El amigo secreto es: " + amigoSeleccionado;
    console.log("El amigo secreto es: " + amigoSeleccionado);

    amigos.splice(indiceAleatorio, 1);
    document.getElementById("listaAmigos").innerText = amigos.join(", ");

}
