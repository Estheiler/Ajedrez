// ----------------------------
// 1) Capturar comentarios + validar y enviar al backend
// ----------------------------
const formulario = document.getElementById("comentariosForm");
const listaComentarios = document.getElementById("comentariosLista");
const errorMsg = document.getElementById("errorMsg");

formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const comentario = document.getElementById("comentario").value.trim();

    // Validación: no vacíos
    if (!nombre || !comentario) {
        errorMsg.textContent = "⚠️ Por favor completa todos los campos.";
        return;
    }
    errorMsg.textContent = "";

    // Enviar al backend
    const resp = await fetch("/comentarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, comentario })
    });

    if (!resp.ok) {
        errorMsg.textContent = "⚠️ No se pudo guardar el comentario.";
        return;
    }

    // Recargar lista desde el backend
    await cargarComentarios();
    formulario.reset();
});

// Cargar y pintar comentarios desde el backend
async function cargarComentarios() {
    const resp = await fetch("/comentarios");
    const comentarios = await resp.json();

    listaComentarios.innerHTML = "";
    comentarios.forEach(c => {
        const p = document.createElement("p");
        p.innerHTML = `<strong>${c.nombre}:</strong> ${c.comentario}`;
        listaComentarios.appendChild(p);
    });
}

// Llama una vez al inicio
cargarComentarios();

// ----------------------------
// 2) Lightbox para la galería
// ----------------------------
const imagenes = document.querySelectorAll(".galeria img");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalClose = document.getElementById("modal-close");

imagenes.forEach(img => {
    img.addEventListener("click", () => {
        modal.style.display = "flex";
        modalImg.src = img.src;
        modalImg.alt = img.alt || "imagen ampliada";
    });
});

modalClose.addEventListener("click", () => (modal.style.display = "none"));
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
});