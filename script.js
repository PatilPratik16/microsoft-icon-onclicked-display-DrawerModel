let button = document.querySelector(".img");
let overlay = document.querySelector(".overlay");
let startWrapper = document.querySelector(".start-wrapper");

let x = 0;
button.addEventListener("click", (e) => {
  e.preventDefault();

  if (x === 0) {
    overlay.style.display = "block";
    startWrapper.style.display = "block";
    x = 1;
  }else{
    overlay.style.display = "none";
    startWrapper.style.display = "none";
    x = 0;
  }
});
