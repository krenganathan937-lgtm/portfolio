document.getElementById("resumeBtn").addEventListener("click", function() {
    alert("Resume will be added soon!");
});

let cards = document.querySelectorAll(".card");

window.addEventListener("scroll", function() {

    cards.forEach(function(card) {

        card.style.transform = "translateY(0px)";
        card.style.transition = "0.8s";

    });

});