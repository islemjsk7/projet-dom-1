function calculerTotal() {
  let total = 0;

  const cartes = document.querySelectorAll(".card-body .card-body");

  cartes.forEach(function(carte) {
    const prix = parseInt(carte.querySelector(".unit-price").textContent);
    const quantite = parseInt(carte.querySelector(".quantity").textContent);
    total = total + (prix * quantite);
  });

  document.querySelector(".total").textContent = total + " $";
}

//+//
const boutonPlus = document.querySelectorAll(".fa-plus-circle");
boutonPlus.forEach(function(bouton) {
  bouton.addEventListener("click", function() {
    const quantite = bouton.nextElementSibling;
    quantite.textContent = parseInt(quantite.textContent) + 1;
    calculerTotal();
  });
});

//-//
const boutonMoins = document.querySelectorAll(".fa-minus-circle");
boutonMoins.forEach(function(bouton) {
  bouton.addEventListener("click", function() {
    const quantite = bouton.previousElementSibling;
    if (parseInt(quantite.textContent) > 0) {
      quantite.textContent = parseInt(quantite.textContent) - 1;
      calculerTotal();
    }
  });
});

//supp//
const boutonSupprimer = document.querySelectorAll(".fa-trash-alt");
boutonSupprimer.forEach(function(bouton) {
  bouton.addEventListener("click", function() {
    const carte = bouton.closest(".card-body").parentElement.closest(".card-body");
    carte.remove();
    calculerTotal();
  });
});

//like//
const boutonCoeur = document.querySelectorAll(".fa-heart");
boutonCoeur.forEach(function(bouton) {
  bouton.addEventListener("click", function() {
    if (bouton.style.color === "red") {
      bouton.style.color = "black";
    } else {
      bouton.style.color = "red";
    }
  });
});