const nav = document.querySelector(".nav");
const button = nav.querySelector(".menu-button");

button.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("open");
  button.setAttribute("aria-expanded", String(isOpen));
});

nav.classList.add("menu-ready");


function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("Email").value.trim();
  let phone = document.getElementById("Phone").value.trim();
  let qty = document.getElementById("qty").value;
  let stands = document.querySelectorAll('input[name="stand"]:checked');

  if (name == "") {
    alert("Please enter your name.");
    return false;
  }

  if (email == "" || !email.includes("@")) {
    alert("Please enter your email address.");
    return false;
  }

  if (phone == "") {
    alert("Please enter your phone number.");
    return false;
  }

  if (qty == "" || !Number.isInteger(Number(qty)) || Number(qty) < 1) {
    alert("Please enter the number of tickets.");
    return false;
  }

  if (stands.length == 0) {
    alert("Please select at least one stand.");
    return false;
  }

  alert("Thank you, " + name + "! Submit your ticket request.");
  return true;
}
