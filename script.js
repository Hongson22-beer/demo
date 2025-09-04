document.getElementById("confirmBtn").addEventListener("click", function() {
  document.getElementById("invite").style.display = "none";
  document.getElementById("thankyou").style.display = "block";
});
const invite = document.getElementById("invite");
const thankyou = document.getElementById("thankyou");
const confirmBtn = document.getElementById("confirmBtn");
const backBtn = document.getElementById("backBtn");

confirmBtn.addEventListener("click", function() {
  invite.style.display = "none";
  thankyou.style.display = "block";
});

backBtn.addEventListener("click", function() {
  thankyou.style.display = "none";
  invite.style.display = "block";
});
