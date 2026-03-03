const imagen = document.getElementById("miImagen");

imagen.addEventListener("click", function() {

  if (imagen.style.border === "") {
    imagen.style.border = "2px solid red";
  } else {
    imagen.style.border = "";
  }

});

const boton = document.getElementById("verificar");

boton.addEventListener("click", function() {

  const s1 = Number(document.getElementById("sticker1").value);
  const s2 = Number(document.getElementById("sticker2").value);
  const s3 = Number(document.getElementById("sticker3").value);

  const suma = s1 + s2 + s3;

  const resultado = document.getElementById("resultado");

  if (suma <= 10) {
    resultado.textContent = "Llevas " + suma + " stickers";
  } else {
    resultado.textContent = "Llevas demasiados stickers";
  }


  const botonIngresar = document.getElementById("ingresar");

botonIngresar.addEventListener("click", function () {

  const d1 = document.getElementById("digito1").value;
  const d2 = document.getElementById("digito2").value;
  const d3 = document.getElementById("digito3").value;

  const password = d1 + d2 + d3;

  const resultado = document.getElementById("resultadoPassword");

  if (password === "911") {
    resultado.textContent = "password 1 correcto";
  } else if (password === "714") {
    resultado.textContent = "password 2 correcto";
  } else {
    resultado.textContent = "password incorrecto";
  }

});

});