function calcularCategoria(){
let codigo=document.getElementById("codigo").value;let pares=0;
for(let i=0;i<codigo.length;i++){if(parseInt(codigo[i])%2===0)pares++;}
let categoria="";
if(pares===3)categoria="Director General";
else if(pares===2)categoria="Directivo";
else if(pares===1)categoria="Staff";
else categoria="Seguridad";
document.getElementById("resultado").textContent=categoria;
}