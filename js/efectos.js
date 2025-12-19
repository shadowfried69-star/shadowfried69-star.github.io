document.addEventListener('DOMContentLoaded', () => {

    // 1. OBTENER ELEMENTOS
    const btnCalcular = document.getElementById('btn-calcular');
    const btnTextSpan = document.getElementById('btnText');
    const inputAlto = document.getElementById('alto');
    const inputAncho = document.getElementById('ancho');
    const inputCantidad = document.getElementById('cantidad');
    const inputVidrio = document.getElementById('buscador-vidrio');
    const cajaResultado = document.getElementById('resultado');
    const elementoPrecio = document.getElementById('precio-final');
    const elementoArea = document.getElementById('area-total');

    // 2. CONFIGURACIÓN DEL EFECTO BOTÓN "HACKER"
    const originalText = btnCalcular.getAttribute('data-text') || "CALCULAR";
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&?!";

    // 3. EVENTO PRINCIPAL: CLICK EN EL BOTÓN
    btnCalcular.addEventListener('click', () => {
        
        // --- A. EFECTO VISUAL DEL BOTÓN (GLITCH) ---
        btnCalcular.classList.add('active'); // Activa el CSS glitch
        btnCalcular.style.borderColor = '#ff00ff'; // Feedback visual magenta

        let iterations = 0;
        const interval = setInterval(() => {
            btnTextSpan.innerText = btnTextSpan.innerText
                .split("")
                .map((letter, index) => {
                    if(index < iterations) return originalText[index];
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join("");
            
            if(iterations >= originalText.length){ 
                clearInterval(interval);
                btnTextSpan.innerText = originalText;
            }
            iterations += 1/3; 
        }, 30);

        // Quitar clase activa del botón después de 600ms
        setTimeout(() => {
            btnCalcular.classList.remove('active');
            btnCalcular.style.borderColor = 'rgba(255,255,255,0.2)';
        }, 600);


        // --- B. LÓGICA DE CÁLCULO (Ahora está DENTRO del click para que funcione) ---
        
        // Obtener valores actuales de los inputs
        let altoCm = parseFloat(inputAlto.value);
        let anchoCm = parseFloat(inputAncho.value);
        let cantidad = parseFloat(inputCantidad.value);
        const nombreVidrio = inputVidrio.value;

        // Validaciones básicas
        if (isNaN(cantidad) || cantidad < 1) cantidad = 1;
        if (isNaN(altoCm) || isNaN(anchoCm) || altoCm <= 0 || anchoCm <= 0) {
            alert("Por favor ingresa medidas válidas.");
            return; // Detiene la función si hay error
        }

        // Verificamos que 'catalogoVidrios' exista (de tu otro archivo)
        if (typeof catalogoVidrios === 'undefined' || !catalogoVidrios[nombreVidrio]) {
            alert("El vidrio seleccionado no es válido o no se ha cargado la base de datos.");
            return;
        }

        // FÓRMULA MATEMÁTICA
        let factorPrecio = catalogoVidrios[nombreVidrio].multiplicador;
        let precioUnitario = ((altoCm * anchoCm) / 900) * factorPrecio;
        let precioTotal = precioUnitario * cantidad;
        
        let areaM2 = ((altoCm * anchoCm) / 10000) * cantidad;


        // --- C. PREPARAR TEXTOS PARA LA ANIMACIÓN ---
        const textoPrecioFinal = "S/. " + precioTotal.toLocaleString('en-US', {
            minimumFractionDigits: 2, maximumFractionDigits: 2
        });
        
        const textoAreaFinal = areaM2.toLocaleString('en-US', {
            minimumFractionDigits: 2, maximumFractionDigits: 2
        });


        // --- D. EFECTO DE ESCRITURA (TYPEWRITER) EN EL RESULTADO ---
        
        // 1. Mostrar la caja y limpiar contenido anterior
        cajaResultado.classList.remove('oculto');
        elementoPrecio.innerText = ""; 
        elementoPrecio.classList.remove('precio-glitch-activo');

        // 2. Función recursiva para escribir letra por letra
        let i = 0;
        const velocidadEscritura = 40; // Velocidad en ms

        function escribirTexto() {
            if (i < textoPrecioFinal.length) {
                // Escribe letra + cursor parpadeante
                elementoPrecio.innerHTML = textoPrecioFinal.substring(0, i + 1) + '<span class="cursor-blink">|</span>';
                i++;
                
                // Activar el temblor (glitch) justo cuando escribe los números (después de "S/. ")
                if (i === 4) { 
                     elementoPrecio.classList.add('precio-glitch-activo');
                }
                setTimeout(escribirTexto, velocidadEscritura);
            } else {
                // Terminó de escribir: limpia el cursor
                elementoPrecio.innerHTML = textoPrecioFinal;
                
                // Quita el temblor después de un momento para que sea legible
                setTimeout(() => {
                    elementoPrecio.classList.remove('precio-glitch-activo');
                }, 600);
            }
        }

        // Iniciar animación del resultado
        escribirTexto();
        
        // El área la mostramos directa (sin animación para no sobrecargar)
        elementoArea.innerText = textoAreaFinal;

    }); // Cierre del addEventListener click
}); // Cierre del DOMContentLoaded