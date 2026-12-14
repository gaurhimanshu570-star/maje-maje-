let yesSize = 1;
let noMoves = 0;
let buttonsSwapped = false;

function nextPage(pageNumber) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById("page" + pageNumber).classList.add("active");
}

function moveNo() {
    const noBtn = document.getElementById("noBtn");
    const yesBtn = document.getElementById("yesBtn");

    if (buttonsSwapped) return;

    noMoves++;
    yesSize += 0.2;
    yesBtn.style.transform = `scale(${yesSize})`;

    const maxX = Math.max(10, window.innerWidth - noBtn.offsetWidth - 20);
    const maxY = Math.max(10, window.innerHeight - noBtn.offsetHeight - 20);

    noBtn.style.position = "fixed";
    noBtn.style.left = (10 + Math.random() * (maxX - 10)) + "px";
    noBtn.style.top = (10 + Math.random() * (maxY - 10)) + "px";

    if (noMoves >= 3) {
        yesBtn.innerText = "YES PLEASE 😂❤️";
    }

    // After 6 attempts, the buttons swap their labels and actions.
    if (noMoves >= 6) {
        swapButtons();
    }
}

function swapButtons() {
    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");

    buttonsSwapped = true;

    yesBtn.innerText = "NO 😭";
    noBtn.innerText = "YES 😂";

    // The actions swap too, so the new YES button opens the popup.
    yesBtn.onclick = moveNo;
    noBtn.onclick = paymentSuccess;

    yesBtn.style.transform = "scale(1)";
    yesBtn.style.background = "#777";
    noBtn.style.background = "#ff2678";

    noBtn.style.position = "relative";
    noBtn.style.left = "auto";
    noBtn.style.top = "auto";
}

function paymentSuccess() {
    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}
