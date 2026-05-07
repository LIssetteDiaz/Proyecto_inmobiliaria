// Requerimiento 3 y 4: Ciclos, innerHTML, interpolación y condicionales
const contenedorAlquiler = document.getElementById('contenedor-alquiler');

function renderizarPropiedadesAlquiler() {
    let html = '';
    for (let propiedad of propiedades_alquiler) {
        html += `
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
                    
                    <!-- Requerimiento 4: Condicionales para Smoke -->
                    ${propiedad.smoke 
                        ? '<p class="text-success"><i class="fas fa-smoking"></i> Permitido fumar</p>' 
                        : '<p class="text-danger"><i class="fas fa-smoking-ban"></i> No se permite fumar</p>'}
                    
                    <!-- Requerimiento 4: Condicionales para Pets -->
                    ${propiedad.pets 
                        ? '<p class="text-success"><i class="fas fa-paw"></i> Mascotas permitidas</p>' 
                        : '<p class="text-danger"><i class="fas fa-ban"></i> No se permiten mascotas</p>'}
                </div>
            </div>
        </div>
        `;
    }
    contenedorAlquiler.innerHTML = html;
}

renderizarPropiedadesAlquiler();