// CAMBIAR NOMBRE DEL DESTINATARIO

const destinatario =
document.getElementById("destinatario");

destinatario.addEventListener("input", function() {

    const nombre = this.value.trim();

    document.getElementById("nombreMostrado").textContent =
        nombre ? "Para: " + nombre + " ❤️" :
        "Para alguien especial ❤️";

});


// SUBIR FOTOGRAFIA

document.getElementById("subirImagen")
.addEventListener("change", function() {

    const archivo = this.files[0];

    if (archivo) {

        const imagen = document.getElementById("imagen");

        imagen.src = URL.createObjectURL(archivo);

        imagen.style.display = "block";

        document.getElementById("textoImagen")
        .style.display = "none";

    }

});


// GUARDAR DESEOS

function mostrarDeseos() {

    const deseos =
    document.getElementById("deseos").value.trim();

    if (deseos === "") {

        alert("Primero escribe tus deseos navideños.");

        return;

    }

    document.getElementById("deseosFinales").textContent =
        deseos;

    alert("¡Tus deseos se agregaron a la tarjeta!");

}


// SUBIR MUSICA

document.getElementById("subirMusica")
.addEventListener("change", function() {

    const archivo = this.files[0];

    if (archivo) {

        const audio = document.getElementById("audio");

        audio.src = URL.createObjectURL(archivo);

        audio.load();

        audio.play().catch(() => {

            alert("Presiona reproducir para escuchar tu canción.");

        });

    }

});


// ABRIR REGALO

function abrirRegalo() {

    const sorpresa =
    document.getElementById("sorpresa");

    const caja =
    document.getElementById("caja");

    if (sorpresa.style.display === "block") {

        sorpresa.style.display = "none";

        caja.textContent = "🎁";

    } else {

        sorpresa.style.display = "block";

        caja.textContent = "🎉";

    }

}


// CREAR COPOS DE NIEVE

function crearNieve() {

    const copo = document.createElement("span");

    copo.className = "copo";

    copo.textContent = "❄";

    copo.style.left = Math.random() * 100 + "%";

    copo.style.fontSize =
        (Math.random() * 15 + 10) + "px";

    const duracion = Math.random() * 5 + 5;

    copo.style.animationDuration = duracion + "s";

    document.getElementById("nieve").appendChild(copo);

    setTimeout(function() {

        copo.remove();

    }, duracion * 1000);

}


// INICIAR NIEVE

setInterval(crearNieve, 250);