/* Ejercicio 1: Conversor de Temperatura */
document.getElementById("btnConvertir").addEventListener("click", function () {
    const temp = parseFloat(document.getElementById("temp").value);
    const tipo = document.getElementById("tipo").value;
    let result = 0;

    if (tipo === "Fahrenheit") {
        result = (temp * 1.8 + 32).toFixed(2);
    } else {
        result = ((temp - 32) * (5/9)).toFixed(2);
    }
    console.log(result);
    alert(`La temperatura convertida a ${tipo}: ${result}`);
});


/* Ejercicio 2: Calculadora de TMB */
document.getElementById("btnCalcular").addEventListener("click", function () {
    const name = document.getElementById("nombre").value;
    const age = parseInt(document.getElementById("edad").value);
    const weight = parseFloat(document.getElementById("peso").value);
    const height = parseFloat(document.getElementById("altura").value);
    const sex = document.getElementById("sexo").value;
    
    let TMB = 0;

    if (sex === "hombre") {
        TMB = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        TMB = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    alert(
        `Nombre: ${name}\nEdad: ${age} años\nPeso: ${weight} kg\nAltura: ${height} cm\nSexo: ${sex}\nCalorías necesarias (TMB): ${TMB.toFixed(2)}`
    );
});
