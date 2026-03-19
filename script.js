// ⏳ CONTADOR
function actualizarContador() {
    const inicio = new Date(2024, 11, 29, 0, 0, 0);
    const ahora = new Date();

    let años = ahora.getFullYear() - inicio.getFullYear();
    let meses = ahora.getMonth() - inicio.getMonth();
    let dias = ahora.getDate() - inicio.getDate();

    let horas = ahora.getHours();
    let minutos = ahora.getMinutes();
    let segundos = ahora.getSeconds();

    if (dias < 0) {
        meses--;
        const ultimoMes = new Date(ahora.getFullYear(), ahora.getMonth(), 0);
        dias += ultimoMes.getDate();
    }

    if (meses < 0) {
        años--;
        meses += 12;
    }

    const contador = document.getElementById("contadorAmor");
    if (contador) {
        contador.innerHTML = `
        ${años} años, ${meses} meses, ${dias} días<br>
        ${horas} horas, ${minutos} minutos, y ${segundos} segundos
        `;
    }
}

setInterval(actualizarContador, 1000);
actualizarContador();


// GENERAR FLORES
function generarFlores() {
    const copa = document.getElementById("copa");
    if (!copa) return;

    const totalFlores = 120;

    for (let i = 0; i < totalFlores; i++) {
        const flor = document.createElement("div");
        flor.classList.add("flor");
        flor.textContent = Math.random() > 0.2 ? "🌻" : "💛";

        let x, y;
        do {
            x = Math.random() * 240;
            y = Math.random() * 240;
        } while (Math.sqrt((x - 99) ** 2 + (y - 110) ** 2) > 100);

        flor.style.left = `${x}px`;
        flor.style.top = `${y}px`;

        //profundidad (tamaños distintos)
        const size = Math.random() * 14 + 18;
        flor.style.fontSize = `${size}px`;

        //animación variada
        flor.style.animationDuration = `${2 + Math.random() * 2}s`;
        flor.style.animationDelay = `${Math.random() * 3}s`;

        // aparecen poco a poco
        setTimeout(() => {
            copa.appendChild(flor);
        }, i * 25);
    }
}
generarFlores();

//PARTÍCULAS
function generarParticulas() {
    const copa = document.getElementById("copa");
    if (!copa) return;

    setInterval(() => {
        const p = document.createElement("div");
        p.classList.add("particula");

        // 🌻 nacen desde abajo
        const x = Math.random() * 220;
        p.style.left = x + "px";
        p.style.bottom = "0px";

        // 🎯 variación natural
        p.style.animationDuration = (3 + Math.random() * 2) + "s";

        // 🌬️ leve movimiento lateral
        const drift = (Math.random() - 0.5) * 50;
        p.style.transform = `translateX(${drift}px)`;

        copa.appendChild(p);

        // 🧹 eliminar después
        setTimeout(() => {
            p.remove();
        }, 5000);

    }, 200);
};

generarParticulas();

const regalo = document.getElementById("regalo");
const pantalla = document.getElementById("pantallaInicio");
const contenido = document.getElementById("contenido");
const musica = document.getElementById("musica");

regalo.addEventListener("click", () => {
    // 🎁 animación
    regalo.classList.add("abrir");

    // 🎵 música
    musica.volume = 0.1;
    musica.play();

    // 🌻 mostrar contenido
    setTimeout(() => {
        pantalla.style.display = "none";
        contenido.style.display = "block";
    }, 600);
});
