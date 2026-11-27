// jugador 1
const nombre_jugador1 = document.getElementById("nombre-jugador-1");
const nombre_mostrado1 = document.getElementById("nombre-mostrado-jugador-1");

const sets_jugador_1 = document.getElementById("sets-jugador-1");
const juegos_jugador_1 = document.getElementById("juegos-jugador-1");
const puntos_jugador_1 = document.getElementById("puntos-jugador-1");

// jugador 2
const nombre_jugador2 = document.getElementById("nombre-jugador-2");
const nombre_mostrado2 = document.getElementById("nombre-mostrado-jugador-2");

const sets_jugador_2 = document.getElementById("sets-jugador-2");
const juegos_jugador_2 = document.getElementById("juegos-jugador-2");
const puntos_jugador_2 = document.getElementById("puntos-jugador-2");

// botones
const boton_sumar1 = document.getElementById("sumar-jugador-1");
const boton_sumar2 = document.getElementById("sumar-jugador-2");
const boton_reiniciar = document.getElementById("reiniciar");

// variables del marcador
const marcador = [0, 15, 30, 40];
let puntos1 = 0;
let puntos2 = 0;
let juegos1 = 0;
let juegos2 = 0;
let sets1 = 0;
let sets2 = 0;
let desempate = false;
let puntos_desempate1 = 0;
let puntos_desempate2 = 0;
let partidoTerminado = false;

nombre_jugador1.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter" && nombre_jugador1.value !== "") {
    nombre_mostrado1.textContent = nombre_jugador1.value;
    nombre_jugador1.value = "";
  }
});

nombre_jugador2.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter" && nombre_jugador2.value !== "") {
    nombre_mostrado2.textContent = nombre_jugador2.value;
    nombre_jugador2.value = "";
  }
});

boton_sumar1.addEventListener("click", () => {
  if (partidoTerminado) return;

  if (desempate) {
    puntos_desempate1++;
    revisarDesempate();
  } else {
    puntos1++;
    actualizarMarcador();
  }
});

boton_sumar2.addEventListener("click", () => {
  if (partidoTerminado) return;

  if (desempate) {
    puntos_desempate2++;
    revisarDesempate();
  } else {
    puntos2++;
    actualizarMarcador();
  }
});

function actualizarMarcador() {
  const ganaJuego1 = puntos1 >= 4 && puntos1 - puntos2 >= 2;
  const ganaJuego2 = puntos2 >= 4 && puntos2 - puntos1 >= 2;

  if (ganaJuego1) {
    juegos1++;
    puntos1 = 0;
    puntos2 = 0;
    revisarSet();
  }

  if (ganaJuego2) {
    juegos2++;
    puntos1 = 0;
    puntos2 = 0;
    revisarSet();
  }

  juegos_jugador_1.textContent = juegos1;
  juegos_jugador_2.textContent = juegos2;

  if (desempate) {
    puntos_jugador_1.textContent = puntos_desempate1;
    puntos_jugador_2.textContent = puntos_desempate2;
    sets_jugador_1.textContent = sets1;
    sets_jugador_2.textContent = sets2;
    return;
  }

  if (puntos1 >= 3 && puntos2 >= 3) {
    if (puntos1 === puntos2) {
      puntos_jugador_1.textContent = "iguales";
      puntos_jugador_2.textContent = "iguales";
    } else if (puntos1 === puntos2 + 1) {
      puntos_jugador_1.textContent = "ventaja";
      puntos_jugador_2.textContent = "40";
    } else if (puntos2 === puntos1 + 1) {
      puntos_jugador_1.textContent = "40";
      puntos_jugador_2.textContent = "ventaja";
    } else {
      puntos_jugador_1.textContent = "40";
      puntos_jugador_2.textContent = "40";
    }
  } else {
    puntos_jugador_1.textContent = marcador[Math.min(puntos1, 3)];
    puntos_jugador_2.textContent = marcador[Math.min(puntos2, 3)];
  }

  sets_jugador_1.textContent = sets1;
  sets_jugador_2.textContent = sets2;
}

function revisarSet() {
  // Si llegan a 6-6, empieza el tie-break.
  if (juegos1 === 6 && juegos2 === 6) {
    desempate = true;
    puntos_desempate1 = 0;
    puntos_desempate2 = 0;
    actualizarMarcador();
    return;
  }

  const ganaSet1 = juegos1 >= 6 && juegos1 - juegos2 >= 2;
  const ganaSet2 = juegos2 >= 6 && juegos2 - juegos1 >= 2;

  if (ganaSet1) {
    sets1++;
    juegos1 = 0;
    juegos2 = 0;
  }

  if (ganaSet2) {
    sets2++;
    juegos1 = 0;
    juegos2 = 0;
  }

  if (sets1 === 2) {
    partidoTerminado = true;
    mostrarGanador(nombre_mostrado1.textContent);
  }

  if (sets2 === 2) {
    partidoTerminado = true;
    mostrarGanador(nombre_mostrado2.textContent);
  }
}

function revisarDesempate() {
  const ganaDesempate1 = puntos_desempate1 >= 7 &&
    puntos_desempate1 - puntos_desempate2 >= 2;
  const ganaDesempate2 = puntos_desempate2 >= 7 &&
    puntos_desempate2 - puntos_desempate1 >= 2;

  if (ganaDesempate1) {
    juegos1++;
    sets1++;
    desempate = false;
    juegos1 = 0;
    juegos2 = 0;
    puntos_desempate1 = 0;
    puntos_desempate2 = 0;
  }

  if (ganaDesempate2) {
    juegos2++;
    sets2++;
    desempate = false;
    juegos1 = 0;
    juegos2 = 0;
    puntos_desempate1 = 0;
    puntos_desempate2 = 0;
  }

  if (sets1 === 2) {
    partidoTerminado = true;
    mostrarGanador(nombre_mostrado1.textContent);
  }

  if (sets2 === 2) {
    partidoTerminado = true;
    mostrarGanador(nombre_mostrado2.textContent);
  }

  if (desempate) {
    puntos_jugador_1.textContent = puntos_desempate1;
    puntos_jugador_2.textContent = puntos_desempate2;
  }

  actualizarMarcador();
}

boton_reiniciar.addEventListener("click", reiniciarPartido);

function reiniciarPartido() {
  puntos1 = 0;
  puntos2 = 0;
  juegos1 = 0;
  juegos2 = 0;
  sets1 = 0;
  sets2 = 0;
  desempate = false;
  puntos_desempate1 = 0;
  puntos_desempate2 = 0;
  partidoTerminado = false;

  actualizarMarcador();
}

actualizarMarcador();
