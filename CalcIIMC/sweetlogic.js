document.getElementById("bmiForm").addEventListener("submit", function(event){
  event.preventDefault();

  let weight = parseFloat(document.getElementById("weight").value);
  let height = parseFloat(document.getElementById("height").value) / 100; // convertir cm a metross no olvidar pls
  let bmi = (weight / (height * height)).toFixed(2);

  let category = "";

  if (bmi < 18.5) {
    category = "Peso Bajo❗";
  } else if (bmi >= 18.5 && bmi < 24.9) {
    category = "Peso Normal ✅";
  } else if (bmi >= 25 && bmi < 29.9) {
    category = "Sobrepeso ⚠️";
  } else {
    category = "Obesidad 🚨";
  }

  document.getElementById("result").innerHTML = 
    `Su IMC es: <span style="color:#e75480;">${bmi}</span> → ${category}`;
});
