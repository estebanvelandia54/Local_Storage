/**
 * Taller 2 — localStorage
 * Idea: guardar un array en JSON. Al recargar la página, los datos siguen.
 * Métodos clave: JSON.stringify, JSON.parse, localStorage.setItem/getItem
 */

const CLAVE = "taller_peliculas_v1";
const form = document.getElementById("form");
const grid = document.getElementById("grid");
const buscar = document.getElementById("buscar");

let peliculas = cargar();
let editandoId = null;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const item = {
    id: editandoId || Date.now(),
    titulo: document.getElementById("titulo").value.trim(),
    anio: Number(document.getElementById("anio").value),
    genero: document.getElementById("genero").value
  };

  if (editandoId) {
    peliculas = peliculas.map((p) => (p.id === editandoId ? item : p));
    editandoId = null;
  } else {
    peliculas.push(item);
  }

  guardar();
  form.reset();
  pintar();
});

buscar.addEventListener("input", pintar);

function cargar() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) || [];
  } catch {
    return [];
  }
}

function guardar() {
  localStorage.setItem(CLAVE, JSON.stringify(peliculas));
}

function pintar() {
  const q = buscar.value.toLowerCase();
  const lista = peliculas.filter((p) => p.titulo.toLowerCase().includes(q));
  grid.innerHTML = lista.length
    ? lista.map((p) => `
        <article class="peli">
          <div>
            <strong>${p.titulo}</strong><br />
            <small>${p.anio} · ${p.genero}</small>
          </div>
          <div class="acciones">
            <button class="editar" data-editar="${p.id}">Editar</button>
            <button class="borrar" data-borrar="${p.id}">Borrar</button>
          </div>
        </article>
      `).join("")
    : "<p>No hay películas guardadas.</p>";
}

grid.addEventListener("click", (e) => {
  const idEditar = e.target.dataset.editar;
  const idBorrar = e.target.dataset.borrar;

  if (idEditar) {
    const p = peliculas.find((x) => String(x.id) === idEditar);
    document.getElementById("titulo").value = p.titulo;
    document.getElementById("anio").value = p.anio;
    document.getElementById("genero").value = p.genero;
    editandoId = p.id;
  }

  if (idBorrar) {
    peliculas = peliculas.filter((x) => String(x.id) !== idBorrar);
    guardar();
    pintar();
  }
});

pintar();
