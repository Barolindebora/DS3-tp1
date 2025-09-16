function validarFechaVuelo(fechaVuelo) {
 //objeto con la fecha de hoy 
  const hoy = new Date();
console.log (hoy); //date tiene los parentesis vacios es la fecha actual
  

  const fechaIngresada = new Date(fechaVuelo);

  // Comparamos: si la fecha ingresada es menor que hoy
  if (fechaIngresada < hoy) {
    return "Fecha de Vuelo debe ser Mayor a la Fecha Actual";
  }

  // Si no es menor, entonces la fecha es válida
  return true;
  
}

console.log (validarFechaVuelo("2023-06-15")); // Fecha pasada
console.log(validarFechaVuelo("2026-12-25")); // Fecha futura