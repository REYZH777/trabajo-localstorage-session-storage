class Paciente {
    constructor(nombre, oxigeno, ritmo) {
        this.nombre = nombre;
        this.oxigeno = oxigeno;
        this.ritmo = ritmo;
        this.riesgo = calcularRiesgo(oxigeno, ritmo);
    }
}

function calcularRiesgo(oxigeno, ritmo) {
    if (oxigeno < 90 || ritmo > 130) {
        return "Rojo";
    } else if (oxigeno >= 90 && oxigeno <= 94) {
        return "Amarillo";
    } else {
        return "Verde";
    }
}

const inputNombre = document.getElementById("nombreP");
const inputOxigeno = document.getElementById("oxigenoP");
const inputRitmo = document.getElementById("ritmoP");
const btnRegistrar = document.getElementById("btnRegistrar");
const listaPacientes = document.getElementById("listaPacientes");

let pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];

function guardarPacientes() {
    localStorage.setItem("pacientes", JSON.stringify(pacientes));
}

function mostrarPacientes() {
    listaPacientes.innerHTML = "";

    for (let i = 0; i < pacientes.length; i++) {
        let p = pacientes[i];

        let color = "success";
        if (p.riesgo === "Rojo") {
            color = "danger";
        } else if (p.riesgo === "Amarillo") {
            color = "warning";
        }

        listaPacientes.innerHTML += `
            <tr>
                <td>${p.nombre}</td>
                <td>${p.oxigeno}%</td>
                <td>${p.ritmo} lpm</td>
                <td><span class="badge bg-${color}">${p.riesgo}</span></td>
            </tr>
        `;
    }
}

btnRegistrar.addEventListener("click", function () {
    let nombre = inputNombre.value.trim();
    let oxigeno = Number(inputOxigeno.value);
    let ritmo = Number(inputRitmo.value);

    if (nombre === "" || inputOxigeno.value === "" || inputRitmo.value === "") {
        alert("Por favor llena todos los campos");
        return;
    }

    let nuevoPaciente = new Paciente(nombre, oxigeno, ritmo);
    pacientes.push(nuevoPaciente);
    guardarPacientes();
    mostrarPacientes();

    inputNombre.value = "";
    inputOxigeno.value = "";
    inputRitmo.value = "";
});

mostrarPacientes();