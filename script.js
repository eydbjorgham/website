window.addEventListener("load", sidenVises);
let point;
let liv = 3;

const kat1 = document.querySelector("#kattehoved_container1");
const lort1 = document.querySelector("#lort_container");

function sidenVises() {
  console.log("sidenVises");
  // Skjul andre skærme
  // Vis start skærm
}

startSpillet(); //HUSK AT SLETTE

function startSpillet() {
  // Skjul andre skærme
  // Nulstil point og liv
  point = 0;
  liv = 3;
  // Skriv point
  document.querySelector("#point_vis").textContent = "Point = " + point;
  // Start timer-animation
  document.querySelector("#time_sprite").classList.add("time");
  document.querySelector("#time_container").addEventListener("animationend", stopSpillet);
  // Random position og random delay
  // Start på fald-animationer på elementer
  kat1.classList.add("fald", "pos" + nyRand(11));
  lort1.classList.add("fald", "pos" + nyRand(11));
  // Click på kattehoved
  kat1.addEventListener("mousedown", clickKatteHoved);
  // Kattehoved falder i bunden
  kat1.addEventListener("animationiteration", kattehovedFaldReset);
  // Click på lort
  lort1.addEventListener("mousedown", clickLort);
  lort1.addEventListener("animationiteration", lortReset);
}

function clickKatteHoved() {
  console.log("clickKatteHoved");
  // Fjern klik på kattehoved
  kat1.removeEventListener("mousedown", clickKatteHoved);
  // Få 2 point
  point += 2;
  // Skriv point ud
  document.querySelector("#point_vis").textContent = "Point = " + point;
  // Afspil lyd good
  kat1.classList.add("frys");
  kat1.querySelector("#kattehoved_sprite1").classList.add("spin");
  kat1.querySelector("#kattehoved_sprite1").addEventListener("animationend", spinClickReset);
}

function spinClickReset() {
  console.log("spinClickReset");
  // Fjern alle klasser på element
  kat1.classList = "";
  document.querySelector("#kattehoved_sprite1").classList = "";
  // Force reflow
  kat1.offsetLeft;
  document.querySelector("#kattehoved_sprite1").offsetLeft;
  // Ny random position
  // Genstart fald-animation
  kat1.classList.add("fald", "pos" + nyRand(11));
  // Klik på kattehoved
  kat1.addEventListener("mousedown", clickKatteHoved);
}

function kattehovedFaldReset() {
  // Fjern alle klasser på element
  kat1.classList = "";
  document.querySelector("#kattehoved_sprite1").classList = "";
  // Force reflow
  kat1.offsetLeft;
  document.querySelector("#kattehoved_sprite1").offsetLeft;

  // Mist et liv
  // document.querySelector("#liv" + liv).classList.add("gray");
  liv--;
  console.log(liv);
  // Skriv et liv ud

  //Vis element igen
  // Ny random position
  // Genstart fald-animation
  kat1.classList.add("fald", "pos" + nyRand(11));
}

//Click på lort
function clickLort() {
  console.log("clickLort");
  // Fjern klik på lort
  lort1.removeEventListener("mousedown", clickLort);
  // Mist et liv
  // document.querySelector("#liv" + liv).classList.add("gray");
  liv--;
  // Skriv liv ud
  // Afspil dårlig lyd
  document.querySelector("#lort_container").classList.add("frys");
  document.querySelector("#lort_sprite").classList.add("forsvind");
  document.querySelector("#lort_sprite").addEventListener("animationend", lortReset);
}

function lortReset() {
  console.log("lortReset");
  // Fjern alle klasser på element
  lort1.classList = "";
  document.querySelector("#lort_sprite").classList = "";
  // Force reflow
  lort1.offsetLeft;

  lort1.addEventListener("mousedown", clickLort);
  // Ny random position
  // Genstart fald-animation
  lort1.classList.add("fald", "pos" + nyRand(11));
  // Klik på lort
}

// INGEN LIV TILBAGE

function stopSpillet() {
  console.log("stopSpillet");
  // Fjern alle animationer
  // Fjern alle eventListerner-ere
}

function gameOver() {
  //Vis gameover skærm
}

function youWin() {
  console.log("youWin");
  // Vis levelcomplete skærm
}

function nyRand(max) {
  return Math.floor(Math.random() * max) + 1;
}
