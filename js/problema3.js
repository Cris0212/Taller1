function calcularPendiente(){
let x1=parseFloat(document.getElementById("x1").value);
let y1=parseFloat(document.getElementById("y1").value);
let x2=parseFloat(document.getElementById("x2").value);
let y2=parseFloat(document.getElementById("y2").value);
if(x2-x1===0){document.getElementById("resultado").textContent="La pendiente es indefinida.";return;}
let pendiente=(y2-y1)/(x2-x1);
document.getElementById("resultado").textContent="Pendiente: "+pendiente;
}