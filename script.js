
const symbols = ["A","A","B","B","C","C","D","D","E","E","F","F"];
symbols.sort(() => 0.5 - Math.random());

const grid = document.getElementById("grid");
let first = null;
let second = null;
let lock = false;

symbols.forEach((sym,i)=>{
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.symbol = sym;
  card.innerText = "";
  card.onclick = () => flip(card);
  grid.appendChild(card);
});

function flip(card){
  if(lock || card.innerText !== "") return;

  card.innerText = card.dataset.symbol;

  if(!first){
    first = card;
  } else {
    second = card;
    lock = true;

    if(first.dataset.symbol === second.dataset.symbol){
      first = null;
      second = null;
      lock = false;
    } else {
      setTimeout(()=>{
        first.innerText = "";
        second.innerText = "";
        first = null;
        second = null;
        lock = false;
      },800);
    }
  }
}
