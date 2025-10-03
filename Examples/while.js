function countdown() {
    let num = parseInt(document.getElementById("start").value);
    let resultList = document.getElementById("result");

    resultList.innerHTML = ""; // limpiar resultados anteriores

    if (isNaN(num) || num <= 0) {
        resultList.innerHTML = "<li>Por favor ingresa un número mayor a 0</li>";
        return;
    }

    while (num > 0) {
        let item = document.createElement("li");
        item.textContent = num;
        resultList.appendChild(item);
        num--; // reducimos en 1 para evitar bucle infinito
    }

    let final = document.createElement("li");
    final.textContent = "¡Tiempo terminado!";
    resultList.appendChild(final);
}
