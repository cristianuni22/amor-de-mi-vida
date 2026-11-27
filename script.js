
const canvas = document.getElementById("espacio");
const ctx = canvas.getContext("2d");

let ancho, alto;
let estrellas = [];
let particulasCorazon = [];
let particulasGalaxia = [];

const TOTAL_ESTRELLAS = 120;
const TOTAL_CORAZON = 360;
const TOTAL_GALAXIA = 1100;

let ultimoFrame = 0;
const FPS = 30;
const INTERVALO = 1000 / FPS;

// Ajustar pantalla
function ajustarPantalla() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    ancho = window.innerWidth;
    alto = window.innerHeight;

    canvas.width = ancho * dpr;
    canvas.height = alto * dpr;

    canvas.style.width = ancho + "px";
    canvas.style.height = alto + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    crearEstrellas();
    crearCorazon();
    crearGalaxia();
}

// Crear estrellas
function crearEstrellas() {
    estrellas = [];

    for (let i = 0; i < TOTAL_ESTRELLAS; i++) {
        estrellas.push({
            x: Math.random() * ancho,
            y: Math.random() * alto,
            radio: Math.random() * 1.5 + 0.4,
            fase: Math.random() * Math.PI * 2
        });
    }
}

// Crear corazón verde
function crearCorazon() {
    particulasCorazon = [];

    for (let i = 0; i < TOTAL_CORAZON; i++) {
        const t = Math.random() * Math.PI * 2;
        const profundidad = Math.sqrt(Math.random());

        const x = 16 * Math.pow(Math.sin(t), 3);

        const y = -(13 * Math.cos(t)
            - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t)
            - Math.cos(4 * t));

        particulasCorazon.push({
            x: x * profundidad,
            y: y * profundidad,
            radio: Math.random() * 1.8 + 0.7,
            fase: Math.random() * Math.PI * 2,
            color: Math.random()
        });
    }
}

// Crear galaxia espiral verde
function crearGalaxia() {
    particulasGalaxia = [];

    const BRAZOS = 4;

    for (let i = 0; i < TOTAL_GALAXIA; i++) {
        const brazo = Math.floor(Math.random() * BRAZOS);
        const distancia = Math.sqrt(Math.random()) * 1.2;
        const dispersion = (Math.random() - 0.5) * 0.65;

        const angulo =
            distancia * 5.5 +
            brazo * (Math.PI * 2 / BRAZOS) +
            dispersion;

        particulasGalaxia.push({
            distancia,
            angulo,
            tamano: Math.random() * 1.8 + 0.4,
            brillo: Math.random(),
            fase: Math.random() * Math.PI * 2
        });
    }
}

// Dibujar estrellas
function dibujarEstrellas(tiempo) {
    ctx.shadowBlur = 0;

    estrellas.forEach(e => {
        const brillo =
            0.3 + Math.abs(Math.sin(tiempo * 0.001 + e.fase)) * 0.7;

        ctx.globalAlpha = brillo;
        ctx.fillStyle = "#ffffff";

        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radio, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.globalAlpha = 1;
}

// Dibujar corazón verde brillante
function dibujarCorazon(tiempo) {
    const escala = Math.min(ancho * 0.009, alto * 0.0065, 7);
    const centroX = ancho / 2;
    const centroY = alto * 0.34;

    // Latido del corazón
    const latido =
        1 + Math.pow(Math.sin(tiempo * 0.002), 2) * 0.055;

    // Resplandor verde exterior
    const gradiente = ctx.createRadialGradient(
        centroX, centroY, 2,
        centroX, centroY, escala * 20
    );

    gradiente.addColorStop(0, "rgba(37, 211, 102, 0.25)");
    gradiente.addColorStop(0.5, "rgba(0, 230, 118, 0.12)");
    gradiente.addColorStop(1, "rgba(0, 180, 80, 0)");

    ctx.globalAlpha = 1;
    ctx.fillStyle = gradiente;

    ctx.beginPath();
    ctx.arc(centroX, centroY, escala * 20, 0, Math.PI * 2);
    ctx.fill();

    // Colores del corazón
    const colores = [
        "#ffffff",
        "#25D366",
        "#20C997",
        "#00E676",
        "#8AFFB5",
        "#B9FFD5"
    ];

    // Dibujar partículas
    particulasCorazon.forEach(p => {
        const x = centroX + p.x * escala * latido;
        const y = centroY + p.y * escala * latido;

        const brillo =
            0.55 + Math.sin(tiempo * 0.003 + p.fase) * 0.45;

        const color =
            colores[Math.floor(p.color * colores.length)];

        ctx.globalAlpha = 0.45 + brillo * 0.55;
        ctx.fillStyle = color;

        ctx.shadowBlur = 8;
        ctx.shadowColor = "#25D366";

        ctx.beginPath();
        ctx.arc(x, y, p.radio, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
}

// Dibujar galaxia verde
function dibujarGalaxia(tiempo) {
    const centroX = ancho / 2;
    const centroY = alto * 0.56;
    const escala = Math.min(ancho * 0.23, alto * 0.19);

    // Núcleo luminoso
    const nucleo = ctx.createRadialGradient(
        centroX, centroY, 1,
        centroX, centroY, escala * 0.8
    );

    nucleo.addColorStop(0, "rgba(255,255,255,0.9)");
    nucleo.addColorStop(0.15, "rgba(37,211,102,0.4)");
    nucleo.addColorStop(0.5, "rgba(0,230,118,0.15)");
    nucleo.addColorStop(1, "rgba(0,180,80,0)");

    ctx.globalAlpha = 1;
    ctx.fillStyle = nucleo;

    ctx.beginPath();
    ctx.arc(centroX, centroY, escala * 0.8, 0, Math.PI * 2);
    ctx.fill();

    // Paleta verde
    const colores = [
        "#ffffff",
        "#25D366",
        "#20C997",
        "#00E676",
        "#8AFFB5",
        "#B9FFD5"
    ];

    // Dibujar brazos espirales
    particulasGalaxia.forEach(p => {
        const angulo = p.angulo + tiempo * 0.00018;
        const distancia = p.distancia * escala;

        const x = centroX + Math.cos(angulo) * distancia;
        const y = centroY + Math.sin(angulo) * distancia * 0.48;

        const brillo =
            0.45 + Math.sin(tiempo * 0.002 + p.fase) * 0.35;

        const color =
            colores[Math.floor(p.brillo * colores.length)];

        ctx.globalAlpha = Math.max(0.15, brillo);
        ctx.fillStyle = color;

        ctx.shadowBlur = 5;
        ctx.shadowColor = color;

        ctx.beginPath();
        ctx.arc(x, y, p.tamano, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
}

// Animación principal
function animar(tiempo) {
    requestAnimationFrame(animar);

    if (tiempo - ultimoFrame < INTERVALO) return;

    ultimoFrame = tiempo;

    ctx.clearRect(0, 0, ancho, alto);

    dibujarEstrellas(tiempo);
    dibujarGalaxia(tiempo);
    dibujarCorazon(tiempo);
}

// Movimiento de cámara
const universo = document.querySelector(".universo");
const escena = document.querySelector(".escena");

let camaraX = 0;
let camaraY = 0;
let destinoX = 0;
let destinoY = 0;

universo.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;

    const rect = universo.getBoundingClientRect();

    destinoX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    destinoY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
});

universo.addEventListener("pointerleave", () => {
    destinoX = 0;
    destinoY = 0;
});

function moverCamara() {
    camaraX += (destinoX - camaraX) * 0.045;
    camaraY += (destinoY - camaraY) * 0.045;

    escena.style.transform =
        `translate3d(${-camaraX * 35}px, ${-camaraY * 35}px, 0)
         rotateY(${camaraX * 4}deg)
         rotateX(${-camaraY * 4}deg)`;

    canvas.style.transform =
        `translate3d(${-camaraX * 18}px, ${-camaraY * 18}px, 0)`;

    requestAnimationFrame(moverCamara);
}

// Iniciar
window.addEventListener("resize", ajustarPantalla);

ajustarPantalla();
requestAnimationFrame(animar);
moverCamara();
