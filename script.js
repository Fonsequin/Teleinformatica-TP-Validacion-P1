let digitos = document.querySelectorAll("digito");
let ingresar = document.getElementById("ingresar");
let borrar = document.getElementById("borrar");

//pasa automaticamente al siguiente input cuando se ingresa un digito//
digitos.forEach(function(input, indice) {
    input.addEventListener("input", function() {
        //isnan = si no es un numero
        if (isNaN(input.value)) {
            input.value = "";
            return;
        }
        if (input.value !== "" && indice < 5) {
            digitos[indice + 1].focus();
        }
        comprobarcodigo();
    });
});

//prueba que no este ningun espacio vacio//
function comprobarcodigo() {
    let completo = true;
    digitos.forEach(function(input) {
        if(input.value === "") {
            completo = false;
        }
    });
    ingresar.disabled = !completo;
}

//borra el contenido de los inputs//
borrar.addEventListener("click", function() {
    digitos.forEach(function(input) {
        input.value = "";
    });
    ingresar.disabled = true;
    digitos[0].focus();
});

//alerta de q se ingreso el codigo//
ingresar.addEventListener("click", function() {
    alert("Ingresaste el codigo");
});
