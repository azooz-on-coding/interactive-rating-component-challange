"use strict";
const ratings = document.getElementById("ratingCard");
const thankYouC = document.getElementById("thankYouCard");
const numbers = document.getElementById("numberButtons");
const submit = document.getElementById("SubmitButton");
const actualRating = document.getElementById("theActualRating");
const noRateSubmit = document.getElementById("accSubmit");
const backBtn = document.getElementById("backButton");
let selectedRating;

thankYouC.style.display = "none";
noRateSubmit.style.display = "none";
backBtn.style.display = "none";

const btns = document.querySelectorAll(".rating-btn");

btns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    selectedRating = btn.textContent;
    console.log(selectedRating);
  });
});

submit.addEventListener("click", function () {
  if (selectedRating) {
    actualRating.textContent = selectedRating;
    thankYouC.style.display = "block";
    ratings.style.display = "none";
    backBtn.style.display = "block";
  } else {
    noRateSubmit.style.display = "block";
    ratings.style.display = "none";
    backBtn.style.display = "block";
  }
});

backBtn.addEventListener("click", function () {
  thankYouC.style.display = "none";
  noRateSubmit.style.display = "none";
  ratings.style.display = "block";
  backBtn.style.display = "none";
  selectedRating = undefined;
});
