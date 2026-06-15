const timer = document.getElementById("timer");
const quote = document.getElementById("quote");

const startPause =
    document.getElementById("startPause");

const reset =
    document.getElementById("reset");

const ring =
    document.querySelector(".ring-progress");

const quotes = [

    "A quiet moment among pages.",

    "Every chapter is a doorway.",

    "The story waits patiently.",

    "One more chapter, perhaps.",

    "Some journeys begin with a single page.",

    "Lose track of time. Find a story.",

    "Between pages, entire worlds breathe."
];

quote.textContent =
    quotes[Math.floor(Math.random()*quotes.length)];

let seconds =
    Number(localStorage.getItem("readingTime")) || 0;

let running = false;
let interval;

function updateTimer(){

    const h =
        String(Math.floor(seconds/3600))
        .padStart(2,"0");

    const m =
        String(Math.floor(seconds%3600/60))
        .padStart(2,"0");

    const s =
        String(seconds%60)
        .padStart(2,"0");

    timer.textContent =
        `${h}:${m}:${s}`;

    localStorage.setItem(
        "readingTime",
        seconds
    );

    const progress =
        (seconds % 3600) / 3600;

    const circumference = 339;

    ring.style.strokeDashoffset =
        circumference -
        (progress * circumference);
}

function start(){

    interval = setInterval(() => {

        seconds++;

        updateTimer();

    },1000);

    running = true;

    startPause.textContent =
        "Pause";
}

function pause(){

    clearInterval(interval);

    running = false;

    startPause.textContent =
        "Resume";
}

startPause.addEventListener("click",()=>{

    running
        ? pause()
        : start();
});

reset.addEventListener("click",()=>{

    pause();

    seconds = 0;

    localStorage.removeItem(
        "readingTime"
    );

    updateTimer();

    startPause.textContent =
        "Start";
});

updateTimer();

const particles =
    document.querySelector(".particles");

for(let i=0;i<18;i++){

    const p =
        document.createElement("div");

    p.classList.add("particle");

    p.style.left =
        Math.random()*100 + "%";

    p.style.bottom =
        "-10px";

    p.style.animationDuration =
        (12 + Math.random()*15) + "s";

    p.style.animationDelay =
        Math.random()*10 + "s";

    particles.appendChild(p);
}