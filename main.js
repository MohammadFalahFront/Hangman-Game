const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const ArrayLetters = Array.from(letters);

const lettersDiv = document.querySelector(".letters");

ArrayLetters.forEach((e) => {
  let span = document.createElement("span");
  span.innerHTML = e;
  lettersDiv.appendChild(span);
});

// catagores
let myword;
let data = new XMLHttpRequest();
data.open("GET", "catagores.json");
data.send();

data.onreadystatechange = () => {
  if (data.readyState === 4 && data.status === 200) {
    let catagores = JSON.parse(data.responseText);
    let keys = Array.from(Object.keys(catagores));
    let randomeNumberKeys = Math.floor(Math.random() * keys.length);
    let randomeNumberValue = Math.floor(
      Math.random() * catagores[keys[randomeNumberKeys]].length
    );
    let h2 = document.querySelector("h2 span");
    h2.innerHTML = keys[randomeNumberKeys];
    myword = catagores[keys[randomeNumberKeys]][randomeNumberValue];
    Array.from(myword).forEach((el) => {
      let span = document.createElement("span");
      if (el == " ") {
        span.className = "space";
      }
      document.querySelector(".word").appendChild(span);
    });
  }
};
let anserTrue = 0;
let anserFalse = 0;
const spans = document.querySelectorAll(".letters span");
spans.forEach((el) => {
  el.onclick = () => {
    if(anserFalse == 8) return;
    let Arraymyword = Array.from(myword.toUpperCase());

    el.classList.add("clicked");

    if (Arraymyword.includes(el.innerHTML)) {
      let indexs = [];
      Arraymyword.forEach((leter, indexofleter) => {
        if (leter == el.innerHTML) indexs.push(indexofleter);
      });
      let wordSpans = document.querySelectorAll(".word span");
      wordSpans.forEach((e, index) => {
        if (indexs.includes(index)) {
          e.innerHTML = el.innerHTML;
        }
      });
      anserTrue++;
    } else {
      let drow = document.querySelector(".drow");
      anserFalse++;
      drow.classList.add(`w${anserFalse}`);
      if (anserFalse == 8) {
        let game = document.querySelector(".game-over");
        game.style.cssText = 'display: flex;';
        game.childNodes[2].innerHTML = myword;
      }
    }
  };
});
