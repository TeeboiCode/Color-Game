// const colors = [
//   "rgb(255, 0, 0)",
//   "rgb(255, 255, 0)",
//   "rgb(0, 255, 0)",
//   "rgb(0, 255, 255)",
//   "rgb(0, 0, 255)",
//   "rgb(255, 0, 255)",
// ];
let numSquare = 6;
let colors = generateRandomColors(numSquare);

let squares = document.querySelectorAll(".square");
let pickedColor = pickColor();
let displayColor = document.getElementById("displayColor");
let h1 = document.querySelector("h1");
let messageDisplay = document.getElementById("message_display");
let resetBtn = document.getElementById("reset");
let easyBtn = document.getElementById("easyBtn");
let hardBtn = document.getElementById("hardBtn");

// easy function
easyBtn.addEventListener("click", function () {
  numSquare = 3;
  colors = generateRandomColors(numSquare);
  pickedColor = pickColor();
  for (let i = 0; i < squares.length; i++) {
    if (colors[i]) {
      squares[i].style.background = colors[i];
    } else {
      squares[i].style.display = "none";
    }
  }
  h1.style.background = "steelblue";
  messageDisplay.textContent = "";
  resetBtn.textContent = "New Game";
});

// hard function
hardBtn.addEventListener("click", function () {
  numSquare = 6;
  colors = generateRandomColors(numSquare);
  pickedColor = pickColor();
  for (let i = 0; i < squares.length; i++) {
    squares[i].style.background = colors[i];
    squares[i].style.display = "block";
  }
  h1.style.background = "steelblue";
  messageDisplay.textContent = "";
  resetBtn.textContent = "New Game";
});

// reset function
resetBtn.addEventListener("click", function () {
  colors = generateRandomColors(numSquare);
  pickedColor = pickColor();
  displayColor.textContent = pickedColor;
  for (let i = 0; i < squares.length; i++) {
    squares[i].style.background = colors[i];
  }
  h1.style.background = "steelblue";
  messageDisplay.textContent = "";
  resetBtn.textContent = "New Game";
});

displayColor.textContent = pickedColor;

for (let i = 0; i < squares.length; i++) {
  // add initial background color
  squares[i].style.background = colors[i];

  //   add click listener on all square
  squares[i].addEventListener("click", function () {
    // grap background color from each square
    let clickedColor = this.style.background;

    // compare the clickedColor with the pickColor
    if (clickedColor === pickedColor) {
      changeColor(clickedColor);
      h1.style.background = clickedColor;
      messageDisplay.textContent = "Correct!!!";
      resetBtn.textContent = "Play Again!!!";
    } else {
      this.style.background = "#232323";
      messageDisplay.textContent = "Try Again!!!";
    }
  });
}

// functions

function changeColor(color) {
  for (let i = 0; i < squares.length; i++) {
    squares[i].style.background = color;
  }
}

function pickColor() {
  let random = Math.floor(Math.random() * colors.length);
  return colors[random];
}

function generateRandomColors(num) {
  // create an arr
  let arrOfColors = [];
  // generate colors and push
  for (let i = 0; i < num; i++) {
    arrOfColors.push(randomColor());
  }
  // return arr
  return arrOfColors;
}

function randomColor() {
  // pick a red color from 0 - 255
  let r = Math.floor(Math.random() * 256);
  // pick a green color from 0 - 255
  let g = Math.floor(Math.random() * 256);
  // pick a blue color from 0 - 255
  let b = Math.floor(Math.random() * 256);

  return `rgb(${r}, ${g}, ${b})`;
}
