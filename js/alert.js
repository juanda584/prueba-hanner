function mostrarGanador(nombre) {
  const nombreGanador = nombre || "El jugador";

  Swal.fire({
    title: "¡Felicitaciones!",
    text: nombreGanador + " ganó el partido.",
    icon: "success",
    confirmButtonText: "Aceptar"
  });
}
