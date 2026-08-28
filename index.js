let add1Home = document.getElementById("add1-home");
let add2Home = document.getElementById("add2-home");
let add3Home = document.getElementById("add3-home");
let add1Guest = document.getElementById("add1-guest");
let add2Guest = document.getElementById("add2-guest");
let add3Guest = document.getElementById("add3-guest");
let scoreElHome = document.getElementById("score-el-home");
let scoreElGuest = document.getElementById("score-el-guest");
let homeScore = 0;
let guestScore = 0;
let newGameBtn = document.getElementById("new-game-btn");

function add1ToHome() {
  homeScore += 1;
  scoreElHome.textContent = homeScore;
}

function add2ToHome() {
  homeScore += 2;
  scoreElHome.textContent = homeScore;
}

function add3ToHome() {
  homeScore += 3;
  scoreElHome.textContent = homeScore;
}

function add1ToGuest() {
  guestScore += 1;
  scoreElGuest.textContent = guestScore;
}

function add2ToGuest() {
  guestScore += 2;
  scoreElGuest.textContent = guestScore;
}

function add3ToGuest() {
  guestScore += 3;
  scoreElGuest.textContent = guestScore;
}

function newGame() {
  homeScore = 0;
  guestScore = 0;
  scoreElHome.textContent = 0;
  scoreElGuest.textContent = 0;
}

function checkLeader() {
  if (homeScore > guestScore) {
    scoreElHome.classList.add("leader");
    scoreElGuest.classList.remove("leader");
  } else if (guestScore > homeScore) {
    scoreElGuest.classList.add("leader");
    scoreElHome.classList.remove("leader");
  } else {
    scoreElGuest.classList.remove("leader");
    scoreElHome.classList.remove("leader");
  }
}

function resetDesign() {
  scoreElHome.classList.remove("leader");
  scoreElGuest.classList.remove("leader");
}
