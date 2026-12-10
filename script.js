// Pantalla de carga
const carga = document.getElementById('carga');
setTimeout(function () {
    carga.style.display = 'none';
}, 1000);

// Cambiar entre modo dia y modo noche
function cambiarTema() {
    const boton = document.getElementById('btn-tema');
    document.body.classList.toggle('oscuro');

    if (document.body.classList.contains('oscuro')) {
        boton.textContent = '☀️ Modo día';
    } else {
        boton.textContent = '🌙 Modo noche';
    }
}

// Menu en celular
function toggleMenu() {
    const menu = document.getElementById('menu');
    menu.classList.toggle('mostrar');
}

function cerrarMenu() {
    const menu = document.getElementById('menu');
    menu.classList.remove('mostrar');
}

// Filtros
function filtrarHabilidades(categoria, boton) {
    const tarjetas = document.getElementsByClassName('tarjeta-habilidad');

    for (let i = 0; i < tarjetas.length; i++) {
        if (categoria === 'todas' || tarjetas[i].classList.contains(categoria)) {
            tarjetas[i].style.display = '';
        } else {
            tarjetas[i].style.display = 'none';
        }
    }

    const botones = document.getElementsByClassName('btn-filtro');
    for (let i = 0; i < botones.length; i++) {
        botones[i].classList.remove('activo');
    }
    boton.classList.add('activo');
}

// Contador 
const totalProyectos = document.getElementsByClassName('tarjeta-proyecto').length;
document.getElementById('contador-proyectos').textContent = 'Mostrando ' + totalProyectos + ' proyectos';
