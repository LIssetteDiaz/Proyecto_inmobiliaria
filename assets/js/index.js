// Requerimiento 5: Mostrar solo 3 propiedades en index.html
const contenedorVentaInicio = document.getElementById('contenedor-venta-inicio');
const contenedorAlquilerInicio = document.getElementById('contenedor-alquiler-inicio');

// Función para generar el HTML de una tarjeta
function generarCardHTML(propiedad) {
    return `
    <div class="col-md-4 mb-4">
        <div class="card">
            <img src="${propiedad.src}" class="card-img-top" alt="Imagen de la propiedad" />
            <div class="card-body">
                <h5 class="card-title">${propiedad.nombre}</h5>
                <p class="card-text">${propiedad.descripcion}</p>
                <p><i class="fas fa-map-marker-alt"></i> ${propiedad.ubicacion}</p>
                <p>
                    <i class="fas fa-bed"></i> ${propiedad.habitaciones} Habitaciones |
                    <i class="fas fa-bath"></i> ${propiedad.baños} Baños
                </p>
                <p class="card-text"><i class="fas fa-dollar-sign"></i> ${propiedad.costo.toLocaleString('es-CL')}</p>
                ${propiedad.smoke 
                    ? '<p class="text-success"><i class="fas fa-smoking"></i> Permitido fumar</p>' 
                    : '<p class="text-danger"><i class="fas fa-smoking-ban"></i> No se permite fumar</p>'}
                ${propiedad.pets 
                    ? '<p class="text-success"><i class="fas fa-paw"></i> Mascotas permitidas</p>' 
                    : '<p class="text-danger"><i class="fas fa-ban"></i> No se permiten mascotas</p>'}
            </div>
        </div>
    </div>
    `;
}

// Renderizar 3 de venta
function renderizarInicioVenta() {
    let html = '';
    for (let propiedad of propiedades_venta.slice(0, 3)) {
        html += generarCardHTML(propiedad);
    }
    contenedorVentaInicio.innerHTML = html;
}

// Renderizar 3 de alquiler
function renderizarInicioAlquiler() {
    let html = '';
    for (let propiedad of propiedades_alquiler.slice(0, 3)) {
        html += generarCardHTML(propiedad);
    }
    contenedorAlquilerInicio.innerHTML = html;
}

renderizarInicioVenta();
renderizarInicioAlquiler();