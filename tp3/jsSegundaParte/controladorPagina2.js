document.addEventListener("DOMContentLoaded", function () {
  const claseSelect = document.getElementById("clase");
  const cantidadInput = document.getElementById("cantidad");
  const pasajerosContainer = document.createElement("div"); // contenedor dinámico
  pasajerosContainer.classList.add("mt-4");
  document.querySelector("form").appendChild(pasajerosContainer);

  function generarCamposPasajeros() {
    // limpiar campos anteriores
    pasajerosContainer.innerHTML = "";

    const cantidad = parseInt(cantidadInput.value) || 0;
    const clase = claseSelect.value;

    if (cantidad > 0 && (clase === "economica" || clase === "ejecutiva")) {
      for (let i = 1; i <= cantidad; i++) {
        const card = document.createElement("div");
        card.classList.add("card", "p-3", "mb-3", "shadow-sm");

        const titulo = document.createElement("h5");
        titulo.textContent = `Pasajero ${i}`;
        titulo.classList.add("mb-3", "fw-bold");
        card.appendChild(titulo);

        // Ubicación
        const ubicacionDiv = document.createElement("div");
        ubicacionDiv.classList.add("mb-3");
        ubicacionDiv.innerHTML = `
          <label class="form-label">Ubicación:</label>
          <select name="ubicacion${i}" class="form-select" required>
            ${
              clase === "ejecutiva"
                ? `<option value="ventanilla">Ventanilla</option>
                   <option value="pasillo">Pasillo</option>`
                : `<option value="ventanilla">Ventanilla</option>
                   <option value="centro">Centro</option>
                   <option value="pasillo">Pasillo</option>`
            }
          </select>
        `;
        card.appendChild(ubicacionDiv);

        // Número de silla
        const sillaDiv = document.createElement("div");
        sillaDiv.classList.add("mb-3");
        sillaDiv.innerHTML = `
          <label class="form-label">Número de Silla:</label>
          <input type="number" name="silla${i}" class="form-control"
            min="${clase === "ejecutiva" ? 1 : 9}" 
            max="${clase === "ejecutiva" ? 8 : 50}" required>
        `;
        card.appendChild(sillaDiv);

        // Apellido y Nombre
        const nombreDiv = document.createElement("div");
        nombreDiv.classList.add("mb-3");
        nombreDiv.innerHTML = `
          <label class="form-label">Apellido y Nombre:</label>
          <input type="text" name="nombre${i}" class="form-control" maxlength="100" required>
        `;
        card.appendChild(nombreDiv);

        // DNI
        const dniDiv = document.createElement("div");
        dniDiv.classList.add("mb-3");
        dniDiv.innerHTML = `
          <label class="form-label">DNI:</label>
          <input type="text" name="dni${i}" class="form-control" pattern="\\d{8}" maxlength="8" required>
        `;
        card.appendChild(dniDiv);

        // Fecha de nacimiento
        const nacDiv = document.createElement("div");
        nacDiv.classList.add("mb-3");
        nacDiv.innerHTML = `
          <label class="form-label">Fecha de Nacimiento:</label>
          <input type="date" name="nacimiento${i}" class="form-control">
        `;
        card.appendChild(nacDiv);

        // Sexo
        const sexoDiv = document.createElement("div");
        sexoDiv.classList.add("mb-3");
        sexoDiv.innerHTML = `
          <span class="form-label d-block">Sexo:</span>
          <div class="form-check form-check-inline">
            <input type="radio" id="sexoF${i}" name="sexo${i}" value="F" class="form-check-input" required>
            <label for="sexoF${i}" class="form-check-label">F</label>
          </div>
          <div class="form-check form-check-inline">
            <input type="radio" id="sexoM${i}" name="sexo${i}" value="M" class="form-check-input">
            <label for="sexoM${i}" class="form-check-label">M</label>
          </div>
        `;
        card.appendChild(sexoDiv);

        pasajerosContainer.appendChild(card);
      }
    }
  }

  // eventos
  claseSelect.addEventListener("change", generarCamposPasajeros);
  cantidadInput.addEventListener("input", generarCamposPasajeros);
});