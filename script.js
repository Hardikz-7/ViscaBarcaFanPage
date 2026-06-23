/* ==========================================
      FC BARCELONA FAN PORTAL - PRODUCTION READY
      INTEGRATED OPTIMIZED SCRIPT.JS WITH JERSEY NUMBERS
==========================================*/

"use strict";

const FCBApp = {
    squad: {
        GK: [
            { name: "Joan Garcia", number: 13 },
            { name: "Wojciech Szczesny", number: 25 },
            { name: "Inaki Pena", number: 1 },
            { name: "Diego Kochen", number: 31 }
        ],
        DEF: [
            { name: "Joao Cancelo", number: 2 },
            { name: "Pau Cubarsi", number: 5 },
            { name: "Alejandro Balde", number: 3 },
            { name: "Ronald Araujo (C)", number: 4 },
            { name: "Jules Kounde", number: 23 },
            { name: "Gerard Martin", number: 18 },
            { name: "Andreas Christensen", number: 15 },
            { name: "Eric Garcia", number: 24 },
            { name: "Hector Fort", number: 32 },
            { name: "Joffre Torrents", number: 39 }
        ],
        MID: [
            { name: "Gavi", number: 6 },
            { name: "Pedri (C)", number: 8 },
            { name: "Fermin Lopez", number: 16 },
            { name: "Frenkie De Jong (C)", number: 21 },
            { name: "Marc Casado", number: 17 },
            { name: "Roony Bardghji", number: 19 },
            { name: "Xavi Espart", number: 42 },
            { name: "Marc Bernal", number: 22 },
            { name: "Toni Fernandez", number: 29 }
        ],
        ATT: [
            { name: "Ferran Torres", number: 7 },
            { name: "Robert Lewandowski", number: 9 },
            { name: "Ansu Fati", number: 30 },
            { name: "Lamine Yamal", number: 10 },
            { name: "Raphinha (C)", number: 11 },
            { name: "Marcus Rashford", number: 14 },
            { name: "Dani Olmo", number: 20 },
            { name: "Anthony Gordon", number: 0 },
            { name: "Hamza AbdelKarim", number: 33 }
        ]
    }
};

document.addEventListener("DOMContentLoaded", () => {
    initLoader();
    initTheme();
    generateSquadCards();
    initApplicationObservers();
});

/* ==========================================
      1. INITIALIZATION UTILITIES
==========================================*/
function initLoader() {
    const loader = document.querySelector(".loader-wrapper");
    if (!loader) return;

    const hideLoader = () => {
        loader.classList.add("fade");
        setTimeout(() => loader.style.display = "none", 500);
    };

    if (document.readyState === "complete") {
        setTimeout(hideLoader, 400);
    } else {
        window.addEventListener("load", () => setTimeout(hideLoader, 400));
    }
}

function initTheme() {
    const themeToggle = document.getElementById("themeToggle");
    const body = document.body;
    if (!themeToggle) return;

    if (localStorage.getItem("theme") === "light") {
        body.classList.add("light");
        themeToggle.innerHTML = "🌙";
    }

    themeToggle.addEventListener("click", () => {
        const isLight = body.classList.toggle("light");
        localStorage.setItem("theme", isLight ? "light" : "dark");
        themeToggle.innerHTML = isLight ? "🌙" : "☀️";
    });
}

/* ==========================================
      2. DYNAMIC CONTENT SYSTEMS
==========================================*/
function generateSquadCards() {
    const squadDisplay = document.getElementById("squad-display");
    if (!squadDisplay) return;

    const fragment = document.createDocumentFragment();

    Object.entries(FCBApp.squad).forEach(([posGroup, players]) => {
        players.forEach(player => {
            const playerCard = document.createElement("div");
            playerCard.className = "card player-card float";
            playerCard.style.padding = "30px 15px";
            
            // Integrated absolute badge rendering matching style.css classes
            playerCard.innerHTML = `
                <div class="jersey-badge">#${player.number}</div>
                <div style="font-size: 40px; margin-bottom: 10px;">🏃‍♂️</div>
                <h3 style="font-size: 20px; color: var(--gold);">${player.name}</h3>
                <p style="font-size: 14px; opacity: 0.8; margin-top: 5px;">Position: ${posGroup}</p>
            `;

            playerCard.addEventListener("mousemove", (e) => {
                const rect = playerCard.getBoundingClientRect();
                const rotateY = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
                const rotateX = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
                playerCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
            });

            playerCard.addEventListener("mouseleave", () => {
                playerCard.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
            });

            fragment.appendChild(playerCard);
        });
    });

    squadDisplay.innerHTML = "";
    squadDisplay.appendChild(fragment);
}

/* ==========================================
      3. HIGH PERFORMANCE OBSERVERS
==========================================*/
function initApplicationObservers() {
    const sections = document.querySelectorAll(".observed-section");
    const sidebarLinks = document.querySelectorAll(".sidebar a");
    const counterSection = document.querySelector(".counter-section");
    let counterStarted = false;

    // Combined Intersection Observer for transitions and sidebar highlights
    const globalObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("fade-in");
                
                // Set active sidebar item based on current ID matches
                const id = entry.target.getAttribute("id");
                if (id && sidebarLinks.length > 0) {
                    sidebarLinks.forEach(link => {
                        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                    });
                }

                // Trigger trophy numbers safely if the counter section passes view
                if (entry.target === counterSection && !counterStarted) {
                    counterStarted = true;
                    triggerTrophyCounters();
                }
            }
        });
    }, { threshold: 0.15 });

    sections.forEach(sec => globalObserver.observe(sec));
    if (counterSection) globalObserver.observe(counterSection);
}

function triggerTrophyCounters() {
    document.querySelectorAll(".counter").forEach(counter => {
        const target = Number(counter.dataset.target) || 0;
        let current = 0;
        const speedFactor = Math.ceil(target / 40);

        const timer = setInterval(() => {
            current += speedFactor;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.innerText = current;
        }, 35);
    });
}

/* ==========================================
      4. GLOBAL SCROLL ACTIONS
==========================================*/
const progressBar = document.querySelector(".progress-bar");
const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    const winScroll = window.scrollY;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    
    if (progressBar && height > 0) {
        progressBar.style.width = `${(winScroll / height) * 100}%`;
    }

    if (scrollBtn) {
        scrollBtn.classList.toggle("show", winScroll > 400);
    }
}, { passive: true }); // Passive flag increases page rendering speed

if (scrollBtn) {
    scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* ==========================================
      5. AUTO IMAGE SLIDER MECHANICS
==========================================*/
const slides = document.querySelector(".slides");
if (slides) {
    let sliderSpeed = 1.5;
    const runSlider = () => {
        slides.scrollLeft += sliderSpeed;
        if (slides.scrollLeft >= (slides.scrollWidth - slides.clientWidth - 2)) {
            slides.scrollLeft = 0;
        }
    };
    let slideTimer = setInterval(runSlider, 30);

    slides.addEventListener("mouseenter", () => sliderSpeed = 0);
    slides.addEventListener("mouseleave", () => sliderSpeed = 1.5);
}

/* ==========================================
      6. CANVAS CONFETTI CELEBRATION ENGINE
==========================================*/
const celebrateBtn = document.getElementById("celebrate");
if (celebrateBtn) {
    celebrateBtn.addEventListener("click", launchConfetti);
}

function launchConfetti() {
    const fragment = document.createDocumentFragment();
    const colors = ["#A50044", "#004D98", "#FDB913", "#FFFFFF"];

    for (let i = 0; i < 120; i++) {
        const confetti = document.createElement("div");
        confetti.style.cssText = `
            position: fixed; top: -20px; z-index: 9999; pointer-events: none;
            left: ${Math.random() * 100}vw;
            background-color: ${colors[Math.floor(Math.random() * colors.length)]};
            width: ${6 + Math.random() * 8}px; height: ${6 + Math.random() * 8}px;
            border-radius: 50%; transition: transform 3s linear, opacity 3s linear;
        `;
        fragment.appendChild(confetti);

        setTimeout(() => {
            confetti.style.transform = `translateY(110vh) rotate(${360 + Math.random() * 360}deg)`;
            confetti.style.opacity = "0";
        }, 50);

        setTimeout(() => confetti.remove(), 3100);
    }
    document.body.appendChild(fragment);
}

/* ==========================================
      7. KEYBOARD SHORTCUTS & COMBO CODES
==========================================*/
let typedCode = "";
document.addEventListener("keydown", (e) => {
    const key = e.key.toUpperCase();
    
    if (key === "B" || key === "HOME") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
    }

    typedCode = (typedCode + key).slice(-15);
    if (typedCode.includes("VISCABARCA") || typedCode.includes("TREBLE")) {
        launchConfetti();
        document.body.style.filter = "saturate(150%) drop-shadow(0 0 25px #FDB913)";
        alert(typedCode.includes("TREBLE") ? "🏆🏆🏆 TREBLE MODE ACTIVATED!" : "💙❤️ VISCA BARÇA! MÉS QUE UN CLUB ❤️💙");
        setTimeout(() => document.body.style.filter = "none", 4000);
        typedCode = "";
    }
});

/* ==========================================
      8. UTILITY BACKGROUND TIMERS
==========================================*/
const docTitles = ["💙 FC Barcelona ❤️", "🏆 MÉS QUE UN CLUB", "🔵 VISCA BARÇA 🔴"];
let titleIdx = 0;
setInterval(() => {
    document.title = docTitles[titleIdx];
    titleIdx = (titleIdx + 1) % docTitles.length;
}, 3000);

// Smooth highlight animations on active squad grid elements
setInterval(() => {
    const players = document.querySelectorAll(".player-card");
    if (players.length === 0) return;
    players.forEach(p => { p.style.borderColor = "transparent"; p.style.boxShadow = ""; });
    
    const randomPlayer = players[Math.floor(Math.random() * players.length)];
    if (randomPlayer) {
        randomPlayer.style.borderColor = "var(--gold)";
        randomPlayer.style.boxShadow = "0 0 25px rgba(253, 185, 19, 0.4)";
    }
}, 4000);

console.log("%cVISCA BARÇA! Code optimization fully deployed smoothly.", "color:#A50044; font-size:16px; font-weight:bold;");
