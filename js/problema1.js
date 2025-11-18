function calcularEntrada(){
let edad=parseInt(document.getElementById("edad").value);let mensaje="";
if(edad>1&&edad<4)mensaje="Entra gratis";
else if(edad>=4&&edad<=8)mensaje="Paga $2";
else if(edad>=9&&edad<=16)mensaje="Paga $5";
else if(edad>=17&&edad<=35)mensaje="Paga $7";
else if(edad>35)mensaje="Paga $10";
else mensaje="Edad no válida";
document.getElementById("resultado").textContent=mensaje;
}