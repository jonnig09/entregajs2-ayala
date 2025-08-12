document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formAlumno");
    const listaAlumnos = document.getElementById("listaAlumnos");

    let alumnos = JSON.parse(localStorage.getItem("alumnos")) || [];

    function renderAlumnos() {
        listaAlumnos.innerHTML = "";
        alumnos.forEach((alumno, index) => {
            const card = document.createElement("div");
            card.classList.add("card");
            card.innerHTML = `
                <h3>${alumno.nombre} ${alumno.apellido}</h3>
                <p><strong>Edad:</strong> ${alumno.edad}</p>
                <p><strong>Curso:</strong> ${alumno.curso}</p>
                <button onclick="eliminarAlumno(${index})">Eliminar</button>
            `;
            listaAlumnos.appendChild(card);
        });
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const nombre = document.getElementById("nombre").value.trim();
        const apellido = document.getElementById("apellido").value.trim();
        const edad = document.getElementById("edad").value.trim();
        const curso = document.getElementById("curso").value.trim();

        if (nombre && apellido && edad && curso) {
            alumnos.push({ nombre, apellido, edad, curso });
            localStorage.setItem("alumnos", JSON.stringify(alumnos));
            form.reset();
            renderAlumnos();
        }
    });

    window.eliminarAlumno = (index) => {
        alumnos.splice(index, 1);
        localStorage.setItem("alumnos", JSON.stringify(alumnos));
        renderAlumnos();
    };

    renderAlumnos();
});