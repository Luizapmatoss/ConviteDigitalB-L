const envelope = document.getElementById("envelope");
const card = document.getElementById("card");
const landing = document.getElementById("landing");
const cardImg = card.querySelector('img');
let aberto = false;

envelope.addEventListener("click", () => {
    if (aberto) {
        return;
    }

    envelope.classList.add("open");
    aberto = true;
    setTimeout(() => {
        card.classList.add("fullscreen");
        setTimeout(() => {
            if (cardImg) {
                cardImg.style.opacity = '0';
            }
            landing.classList.add("show");
        }, 800);

    }, 5000);
});

function voltar() {
    landing.classList.remove("show");
    card.classList.remove("fullscreen");
    envelope.classList.remove("open");
    envelope.style.display = 'block';

    if (cardImg) {
        cardImg.style.opacity = '1';
    }
    
    aberto = false;
}