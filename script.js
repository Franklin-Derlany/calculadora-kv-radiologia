let historico = JSON.parse(localStorage.getItem("kv-historico")) || [];

function calcular(){
  let esp = parseFloat(document.getElementById("espessura").value);
  let constante = parseFloat(document.getElementById("protocolo").value);

  if(isNaN(esp)) return alert("Digite a espessura");

  let mult = esp * 2;
  let kv = mult + constante;

  document.getElementById("outEsp").innerText = `${esp} | ${mult}`;
  document.getElementById("outConst").innerText = constante;
  document.getElementById("outKv").innerText = kv;

  historico.unshift(`Esp: ${esp} | ${mult} | Const: ${constante} | Kv: ${kv}`);
  localStorage.setItem("kv-historico", JSON.stringify(historico));
  render();
}

function render(){
  let div=document.getElementById("historico");
  div.innerHTML="";
  historico.forEach(i=>{
    let el=document.createElement("div");
    el.className="item";
    el.innerText=i;
    div.appendChild(el);
  });
}

function limpar(){
  localStorage.removeItem("kv-historico");
  historico=[];
  render();
}

function toggleTheme(){
  document.body.classList.toggle("light");

  const btn = document.querySelector(".theme-btn");

  if(document.body.classList.contains("light")){
    btn.innerText = "☀️";
  }else{
    btn.innerText = "🌙";
  }
}

function exportarPDF(){
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.text("Historico Kv Radiologia",10,10);

  historico.forEach((i,index)=>{
    doc.text(i,10,20+index*10);
  });

  doc.save("kv-radiologia.pdf");
}

render();

if("serviceWorker" in navigator){
  navigator.serviceWorker.register("sw.js");
}
