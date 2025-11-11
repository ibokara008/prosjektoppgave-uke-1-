// Sett årstall automatisk
document.getElementById("year").textContent = new Date().getFullYear();

// Legg i handlekurv-knappene viser bare en melding
document.querySelectorAll(".buy").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Produktet ble lagt i handlekurven!");
  });
});

// Kontakt-skjema
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Takk! Vi svarer deg snart.");
  e.target.reset();
});
