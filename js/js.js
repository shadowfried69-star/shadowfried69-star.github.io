// --- BASE DE DATOS DE PRECIOS ---
const catalogoVidrios = {
    "Vidrio Semi-Doble": { multiplicador: 4 },
    "Vidrio Doble": { multiplicador: 5 },
    "Vidrio Catedral Blanco": { multiplicador: 4 },
    "Vidrio Catedrales Colores": { multiplicador: 5 },
    "Vidrio Espejo Simple": { multiplicador: 5 },
    "Vidrio Espejo Semi-Doble": { multiplicador: 6.5 },
    "Vidrio Triple": { multiplicador: 6.5 },
    "Transparente de 6mm": { multiplicador: 6.5 },
    "Vidrio Bronce de 6mm": { multiplicador: 6.5 },
    "Vidrio Gris de 6mm": { multiplicador: 6.5 }, // Este es el que pediste (Factor 6.5)
    "Vidrio Reflejante Petroleo de 6mm": { multiplicador: 7 },
    "Vidrio Reflejante azul chillon de 6mm": { multiplicador: 7 },
    "Verde natural 5.5mm": { multiplicador: 6.5 },
    "Azul cielo 5.5mm": { multiplicador: 6.5 },
    "Bronce de 8mm": { multiplicador: 8 },
    "Gris de 8mm": { multiplicador: 8 },
    "Transparente de 8mm": { multiplicador: 8 },
    "Transparente de 10mm": { multiplicador: 12 }
};

// --- ELEMENTOS DEL DOM ---
const inputVidrio = document.getElementById('buscador-vidrio');
const listaCustom = document.getElementById('lista-opciones');
const arrayVidrios = Object.keys(catalogoVidrios); 

// --- FUNCIÓN PARA DIBUJAR LA LISTA ---
function renderizarLista(filtro = "") {
    listaCustom.innerHTML = ""; 
    
    const opcionesFiltradas = arrayVidrios.filter(vidrio => 
        vidrio.toLowerCase().includes(filtro.toLowerCase())
    );

    if (opcionesFiltradas.length === 0) {
        const li = document.createElement('li');
        li.textContent = "No encontrado...";
        li.style.color = "#999";
        li.style.cursor = "default";
        listaCustom.appendChild(li);
        return;
    }

    opcionesFiltradas.forEach(vidrio => {
        const li = document.createElement('li');
        li.textContent = vidrio;
        
        // Evento al tocar una opción
        li.addEventListener('mousedown', function() { 
            inputVidrio.value = vidrio;      
            memoriaVidrio = vidrio;          
            listaCustom.classList.remove('activo'); 
        });
        
        listaCustom.appendChild(li);
    });
}

// --- LÓGICA DEL BUSCADOR ---
let memoriaVidrio = "";

// 1. Al tocar: Mostrar lista completa
inputVidrio.addEventListener('focus', function() {
    memoriaVidrio = this.value; 
    this.value = '';            
    renderizarLista();          
    listaCustom.classList.add('activo'); 
});

// 2. Al escribir: Filtrar
inputVidrio.addEventListener('input', function() {
    renderizarLista(this.value); 
    listaCustom.classList.add('activo'); 
});

// 3. Al salir: Ocultar
inputVidrio.addEventListener('blur', function() {
    setTimeout(() => {
        listaCustom.classList.remove('activo'); 
        if (this.value.trim() === '') {
            this.value = memoriaVidrio;
        }
    }, 200);
});


// --- LÓGICA DE CÁLCULO ---
document.getElementById('btn-calcular').addEventListener('click', function() {
    
    const inputAlto = document.getElementById('alto');
    const inputAncho = document.getElementById('ancho');
    const inputCantidad = document.getElementById('cantidad');
    const cajaResultado = document.getElementById('resultado');

    let altoCm = parseFloat(inputAlto.value);
    let anchoCm = parseFloat(inputAncho.value);
    let cantidad = parseFloat(inputCantidad.value);

    // Validar Cantidad
    if (isNaN(cantidad) || cantidad < 1) {
        cantidad = 1;
        inputCantidad.value = 1;
    }

    const nombreVidrio = inputVidrio.value;

    // Validaciones
    if (isNaN(altoCm) || isNaN(anchoCm) || altoCm <= 0 || anchoCm <= 0) {
        alert("Por favor ingresa medidas válidas en centímetros.");
        return;
    }

    if (!catalogoVidrios[nombreVidrio]) {
        alert("El vidrio seleccionado no es válido. Por favor elige uno de la lista.");
        return;
    }

    // CÁLCULO FINAL
    let factorPrecio = catalogoVidrios[nombreVidrio].multiplicador;
    let precioUnitario = ((altoCm * anchoCm) / 900) * factorPrecio;
    let precioTotal = precioUnitario * cantidad;

    // Mostrar Precio
    let precioFinal = precioTotal.toLocaleString('en-US', {
        minimumFractionDigits: 2, maximumFractionDigits: 2
    });

    document.getElementById('precio-final').innerText = "S/. " + precioFinal;
    
    // Mostrar Área
    let areaM2 = ((altoCm * anchoCm) / 10000) * cantidad;
    document.getElementById('area-total').innerText = areaM2.toLocaleString('en-US', {
        minimumFractionDigits: 2, maximumFractionDigits: 2
    });
    
    cajaResultado.classList.remove('oculto');
});

// Lógica para cantidad (Limpieza automática)
const inputCantidad = document.getElementById('cantidad');
inputCantidad.addEventListener('focus', function() {
    if (this.value == '1') this.value = '';
});
inputCantidad.addEventListener('blur', function() {
    if (this.value === '') this.value = '1';
});