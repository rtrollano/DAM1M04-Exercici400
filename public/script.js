const puzzle = document.getElementById("puzzle");
const spanMovimientos = document.getElementById("movimientos");
const resetBtn = document.getElementById("reset");
const tamaño = 100;

// imágenes 0..7 y null = vacío
const piezasImg = [
  "img/sonic1.jpg",
  "img/sonic2.jpg",
  "img/sonic3.jpg",
  "img/sonic4.jpg",
  "img/sonic5.jpg",
  "img/sonic6.jpg",
  "img/sonic7.jpg",
  "img/sonic8.jpg",
  null
];

let tauler = [];
let movimientos = 0;

function init(){
  movimientos=0;
  spanMovimientos.textContent = movimientos;

  // tauler inicial 0..8
  tauler = [0,1,2,3,4,5,6,7,8];

  // shuffle sencillo
  tauler.sort(()=>Math.random()-0.5);

  pintar();
}

function pintar(){
  puzzle.innerHTML="";
  for(let i=0;i<9;i++){
    const div = document.createElement("div");
    div.classList.add("casilla");

    const val = tauler[i];

    if(val===8) div.classList.add("buit");
    else{
      const img = document.createElement("img");
      img.src = piezasImg[val];
      div.appendChild(img);
    }

    const fila = Math.floor(i/3);
    const col = i%3;

    div.style.transform = `translate(${col*tamaño}px, ${fila*tamaño}px)`;
    div.addEventListener("click", ()=>clicCasilla(i));
    puzzle.appendChild(div);
  }
}

function clicCasilla(i){
  const fila = Math.floor(i/3);
  const col = i%3;

  const vacioIndex = tauler.indexOf(8);
  const filaV = Math.floor(vacioIndex/3);
  const colV = vacioIndex%3;

  if((fila===filaV && Math.abs(col-colV)===1) ||
     (col===colV && Math.abs(fila-filaV)===1)){

    [tauler[i], tauler[vacioIndex]] = [tauler[vacioIndex], tauler[i]];
    movimientos++;
    spanMovimientos.textContent = movimientos;
    pintar();

    // comprobar si está resuelto
    let resuelto=true;
    for(let j=0;j<9;j++) if(tauler[j]!==j) resuelto=false;
    if(resuelto) setTimeout(()=>alert(`¡Puzzle resuelto en ${movimientos} movimientos!`),100);
  }
}

resetBtn.addEventListener("click", init);

init();