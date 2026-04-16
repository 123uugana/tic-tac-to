let cells = document.querySelectorAll(".cell");
let status = document.getElementById("status");
let newGameBtn = document.getElementById("newGame");

let scoreX = 0;
let scoreO = 0;
let scoreDraw = 0;

let current = "X";
let playing = true;

for (let i = 0; i < cells.length; i++) {
  cells[i].onclick = function () {

    if (cells[i].innerHTML != "" || playing == false) return;

    cells[i].innerHTML = current;

    check();

    if (playing) {
      if (current == "X") current = "O";
      else current = "X";
    }
  };
}


function check() {


  if (cells[0].innerHTML == current && cells[1].innerHTML == current && cells[2].innerHTML == current) win();
  else if (cells[3].innerHTML == current && cells[4].innerHTML == current && cells[5].innerHTML == current) win();
  else if (cells[6].innerHTML == current && cells[7].innerHTML == current && cells[8].innerHTML == current) win();

  else if (cells[0].innerHTML == current && cells[3].innerHTML == current && cells[6].innerHTML == current) win();
  else if (cells[1].innerHTML == current && cells[4].innerHTML == current && cells[7].innerHTML == current) win();
  else if (cells[2].innerHTML == current && cells[5].innerHTML == current && cells[8].innerHTML == current) win();

  else if (cells[0].innerHTML == current && cells[4].innerHTML == current && cells[8].innerHTML == current) win();
  else if (cells[2].innerHTML == current && cells[4].innerHTML == current && cells[6].innerHTML == current) win();

  else {
    let full = true;

    for (let i = 0; i < cells.length; i++) {
      if (cells[i].innerHTML == "") {
        full = false;
      }
    }

    if (full == true) {
      status.innerHTML = "Draw!";
      playing = false;

      scoreDraw++;
      document.getElementById("scoreDraw").innerHTML = scoreDraw;
    }
  }
}
function win() {
  status.innerHTML = current + " wins!";
  playing = false;

  if (current == "X") {
    scoreX++;
    document.getElementById("scoreX").innerHTML = scoreX;
  } else {
    scoreO++;
    document.getElementById("scoreO").innerHTML = scoreO;
  }
}
newGameBtn.onclick = function () {
  for (let i = 0; i < cells.length; i++) {
    cells[i].innerHTML = "";
  }

  playing = true;
  current = "X";
  status.innerHTML = "";
};