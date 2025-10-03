function generateTable() {
    let num = parseInt(document.getElementById("number").value);
    let resultList = document.getElementById("result");

    // Limpiar resultados anteriores
    resultList.innerHTML = "";

    if (isNaN(num)) {
        resultList.innerHTML = "<li>Por favor ingresa un número válido</li>";
        return;
    }

    // Generar la tabla de multiplicar usando un for
    for (let i = 1; i <= 10; i++) {
        let result = num * i;
        let listItem = document.createElement("li");
        listItem.textContent = `${num} x ${i} = ${result}`;
        resultList.appendChild(listItem);
    }
}
