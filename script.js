window.addEventListener("load", sidenVises);
let point;
let liv = 3;
let speed;

const kat1 = document.querySelector("#kattehoved_container1");
const kat2 = document.querySelector("#kattehoved_container2");
const kat3 = document.querySelector("#kattehoved_container3");

const lort1 = document.querySelector("#lort_container1");
const lort2 = document.querySelector("#lort_container2");
const lort3 = document.querySelector("#lort_container3");
const lort4 = document.querySelector("#lort_container4");

function sidenVises() {
  console.log("sidenVises");
  // Skjul andre skærme
  document.querySelector("#game_over").classList.add("skjul");
  document.querySelector("#level_complete").classList.add("skjul");
  // Vis start skærm
  document.querySelector("#start").classList.remove("skjul");
  // Klik på startknap
  document.querySelector("#start_knap").addEventListener("click", startSpillet);
  document.querySelector("#genstart_knap").addEventListener("click", startSpillet);
}

function startSpillet() {
  // Skjul andre skærme
  document.querySelector("#game_over").classList.add("skjul");
  document.querySelector("#level_complete").classList.add("skjul");
  document.querySelector("#start").classList.add("skjul");
  // Nulstil point og liv
  point = 0;
  liv = 3;
  speed = 1;
  document.querySelector("#liv1").classList.remove("gray");
  document.querySelector("#liv2").classList.remove("gray");
  document.querySelector("#liv3").classList.remove("gray");
  // Skriv point
  document.querySelector("#point_vis").textContent = "Point = " + point;
  // Start timer-animation
  document.querySelector("#time_sprite").classList.add("time");
  document.querySelector("#time_container").addEventListener("animationend", stopSpillet);
  // Random position og random delay
  // Start på fald-animationer på elementer
  kat1.classList.add("fald", "pos" + nyRand(11), "speed" + speed);
  kat2.classList.add("fald", "pos" + nyRand(11), "speed" + speed);
  kat3.classList.add("fald", "pos" + nyRand(11), "speed" + speed);
  lort1.classList.add("fald", "pos" + nyRand(11));
  lort2.classList.add("fald", "pos" + nyRand(11));
  lort3.classList.add("fald", "pos" + nyRand(11));
  lort4.classList.add("fald", "pos" + nyRand(11));
  // Click på kattehoved
  kat1.addEventListener("mousedown", clickKatteHoved);
  kat2.addEventListener("mousedown", clickKatteHoved);
  kat3.addEventListener("mousedown", clickKatteHoved);
  // Kattehoved falder i bunden
  kat1.addEventListener("animationiteration", spinClickReset);
  kat2.addEventListener("animationiteration", spinClickReset);
  kat3.addEventListener("animationiteration", spinClickReset);
  // Click på lort
  lort1.addEventListener("mousedown", clickLort);
  lort1.addEventListener("animationiteration", lortReset);
  lort2.addEventListener("mousedown", clickLort);
  lort2.addEventListener("animationiteration", lortReset);
  lort3.addEventListener("mousedown", clickLort);
  lort3.addEventListener("animationiteration", lortReset);
  lort4.addEventListener("mousedown", clickLort);
  lort4.addEventListener("animationiteration", lortReset);
  // Baggrundslyd startes
  document.querySelector("#puppy_love_sound").currentTime = 0;
  document.querySelector("#puppy_love_sound").play();
  // Gameover baggrundslyd sættes på pause
  document.querySelector("#gameover_sound").pause();
  // Level complete baggrundslyd sættes på pause
  document.querySelector("#level_complete_sound").pause();
}

function clickKatteHoved() {
  console.log("clickKatteHoved");
  console.log(this);
  // Fjern klik på kattehoved
  this.removeEventListener("mousedown", clickKatteHoved);
  // Få 2 point
  point += 2;
  // Skriv point ud
  document.querySelector("#point_vis").textContent = "Point = " + point;
  // Afspil lyd good
  let random = Math.random();
  console.log(random);

  if (random < 0.5) {
    document.querySelector("#kat1_sound").play();
  } else if (random > 0.8) {
    document.querySelector("#kat2_sound").play();
  } else {
    document.querySelector("#kat2_sound").play();
  }
  // Start spin animation
  this.classList.add("frys");
  this.firstElementChild.classList.add("spin");
  this.addEventListener("animationend", spinClickReset);
  if (point > 4) {
    speed = 3;
  } else if (point > 2) {
    speed = 2;
  }
}

function spinClickReset() {
  console.log("spinClickReset");
  // Fjern alle klasser på element
  this.classList = "";
  this.firstElementChild.classList = "";
  // Force reflow
  this.offsetLeft;
  this.firstElementChild.offsetLeft;
  // Ny random position
  // Genstart fald-animation
  this.classList.add("fald", "pos" + nyRand(11), "speed" + speed);
  // Klik på kattehoved
  this.addEventListener("mousedown", clickKatteHoved);
}

function clickLort() {
  console.log("clickLort");
  console.log(this);
  // Fjern klik på lort
  this.removeEventListener("mousedown", clickLort);
  // Mist et liv
  // Skriv liv ud
  document.querySelector("#liv" + liv).classList.add("gray");
  liv--;
  // Afspil dårlig lyd
  document.querySelector("#lort1_sound").play();
  this.classList.add("frys");
  this.firstElementChild.classList.add("forsvind");
  this.addEventListener("animationend", lortReset);
  // undersøg om der er mindre end 0 liv
  if (liv <= 0) {
    console.log("Ikke flere liv");
    stopSpillet();
  }
}

function lortReset() {
  console.log("lortReset");
  // Fjern alle klasser på element
  this.classList = "";
  this.firstElementChild.classList = "";
  // Force reflow
  this.offsetLeft;
  // Ny random position
  // Genstart fald-animation
  this.classList.add("fald", "pos" + nyRand(11));
  // Klik på lort
  this.addEventListener("mousedown", clickLort);
}

function stopSpillet() {
  console.log("stopSpillet");
  // Fjern timer
  document.querySelector("#time_sprite").classList.remove("time");
  document.querySelector("#time_container").removeEventListener("animationend", stopSpillet);

  // Fjern alle animationer
  kat1.classList = "";
  kat1.lastElementChild.classList = "";
  kat2.classList = "";
  kat2.lastElementChild.classList = "";
  kat3.classList = "";
  kat3.lastElementChild.classList = "";
  lort1.classList = "";
  lort1.lastElementChild.classList = "";
  lort2.classList = "";
  lort2.lastElementChild.classList = "";
  lort3.classList = "";
  lort3.lastElementChild.classList = "";
  lort4.classList = "";
  lort4.lastElementChild.classList = "";
  // Fjern alle eventListerner-ere
  kat1.removeEventListener("mousedown", clickKatteHoved);
  kat1.removeEventListener("animationiteration", spinClickReset);
  kat1.removeEventListener("animationend", spinClickReset);
  kat2.removeEventListener("mousedown", clickKatteHoved);
  kat2.removeEventListener("animationiteration", spinClickReset);
  kat2.removeEventListener("animationend", spinClickReset);
  kat3.removeEventListener("mousedown", clickKatteHoved);
  kat3.removeEventListener("animationiteration", spinClickReset);
  kat3.removeEventListener("animationend", spinClickReset);
  lort1.removeEventListener("mousedown", clickLort);
  lort1.removeEventListener("animationiteration", lortReset);
  lort1.removeEventListener("animationend", lortReset);
  lort2.removeEventListener("mousedown", clickLort);
  lort2.removeEventListener("animationiteration", lortReset);
  lort2.removeEventListener("animationend", lortReset);
  lort3.removeEventListener("mousedown", clickLort);
  lort3.removeEventListener("animationiteration", lortReset);
  lort3.removeEventListener("animationend", lortReset);
  lort4.removeEventListener("mousedown", clickLort);
  lort4.removeEventListener("animationiteration", lortReset);
  lort4.removeEventListener("animationend", lortReset);
  // Spillets baggrundslyd sættes på pause
  document.querySelector("#puppy_love_sound").pause();

  if (liv <= 0) {
    gameover();
  } else if (point >= 25) {
    levelComplete();
  } else {
    gameover();
  }
}

function gameover() {
  console.log("gameover");
  //Vis gameover skærm
  document.querySelector("#game_over").classList.remove("skjul");
  // Klik på genstart
  document.querySelector("#genstart_knap").addEventListener("click", startSpillet);
  // Gameover baggrundslyd tændes
  document.querySelector("#gameover_sound").currentTime = 0;
  document.querySelector("#gameover_sound").play();
}

function levelComplete() {
  console.log("levelComplete");
  // Vis levelcomplete skærm
  document.querySelector("#level_complete").classList.remove("skjul");
  // Klik på spil igen
  document.querySelector("#spil_igen_knap").addEventListener("click", startSpillet);
  // Level complete baggrundslyd tændes
  document.querySelector("#level_complete_sound").currentTime = 0;
  document.querySelector("#level_complete_sound").play();
}

function nyRand(max) {
  return Math.floor(Math.random() * max) + 1;
}
