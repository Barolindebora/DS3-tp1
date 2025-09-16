// Función constructora para crear objetos de tipo Reserva
function Reserva(destino, origen, fecha, hora, nombre, dni, nacimiento, sexo, clase, ubicacion) {
  this.destino = destino;
  this.origen = origen;
  this.fecha = fecha;
  this.hora = hora;
  this.nombre = nombre;
  this.dni = dni;
  this.nacimiento = nacimiento;
  this.sexo = sexo;
  this.clase = clase;
  this.ubicacion = ubicacion;
}

// Array donde vamos a guardar todas las reservas
const reservas = [];

// Función para agregar una reserva al array
function agregarReserva(reserva) {
  reservas.push(reserva);
}

// --- Crear reservas de prueba ---
const reserva1 = new Reserva("Buenos Aires", "Córdoba", "2025-09-20", "10:00", "Juan Pérez", "12345678", "1990-05-10", "M", "Económica", "Ventana");
const reserva2 = new Reserva("Mendoza", "Buenos Aires", "2025-09-21", "15:30", "María López", "87654321", "1985-08-20", "F", "Ejecutiva", "Pasillo");
const reserva3 = new Reserva("Salta", "Rosario", "2025-09-22", "20:00", "Carlos Gómez", "11223344", "2000-03-15", "M", "Económica", "Centro");
const reserva4 = new Reserva("Bariloche", "Neuquén", "2025-09-23", "09:00", "Ana Fernández", "44332211", "1995-12-05", "F", "Ejecutiva", "Ventana");
const reserva5 = new Reserva("Córdoba", "Mendoza", "2025-09-24", "14:00", "Luis Martínez", "55667788", "1988-07-25", "M", "Económica", "Pasillo");
// --- Guardarlas en el array ---
agregarReserva(reserva1);
agregarReserva(reserva2);
agregarReserva(reserva3);
agregarReserva(reserva4);
agregarReserva(reserva5);

// --- Mostrar reservas en la tabla ---
const tabla = document.getElementById("tabla-reservas").querySelector("tbody");

// Recorremos todas las reservas y las insertamos en la tabla
reservas.forEach(reserva => {
  const fila = document.createElement("tr");

  // Creamos las celdas con datos importantes
  const celdaNombre = document.createElement("td");
  celdaNombre.textContent = reserva.nombre;

  const celdaDestino = document.createElement("td");
  celdaDestino.textContent = reserva.destino;

  const celdaClase = document.createElement("td");
  celdaClase.textContent = reserva.clase;

  // Insertamos las celdas en la fila
  fila.appendChild(celdaNombre);
  fila.appendChild(celdaDestino);
  fila.appendChild(celdaClase);

  // Insertamos la fila en la tabla
  tabla.appendChild(fila);
});