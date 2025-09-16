const form = document.querySelector("form");
const origenSelect = document.getElementById("origen");
const destinoSelect = document.getElementById("destino");
const fechaInput = document.getElementById("fecha");

// Validar fecha al enviar formulario
form.addEventListener("submit", function (event) {
  const fechaVuelo = new Date(fechaInput.value);
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0); // quitar horas para comparar solo fechas

  if (fechaVuelo < hoy) {
    event.preventDefault();
    alert("Fecha de Vuelo debe ser Mayor a la Fecha Actual");
    return;
  }

  if (origenSelect.value === destinoSelect.value) {
    event.preventDefault();
    alert("El origen y el destino no pueden ser iguales");
    return;
  }
});

// Al cambiar origen, eliminar esa opción de destino
origenSelect.addEventListener("change", function () {
  const origenSeleccionado = origenSelect.value;

  // Restaurar todas las opciones en destino
  const opciones = ["Seleccione un destino", "Córdoba", "Mendoza", "Tucumán"];
  destinoSelect.innerHTML = ""; // limpiar

  opciones.forEach((opcion) => {
    // Evitar duplicar origen en destino
    if (opcion.toLowerCase() !== origenSeleccionado) {
      const optionElement = document.createElement("option");
      optionElement.value = opcion.toLowerCase();
      optionElement.textContent = opcion;
      destinoSelect.appendChild(optionElement);
    }
  });
});