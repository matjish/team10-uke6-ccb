


let kulhet = 50;
const events = [
    // Kompis på fortauet
    {
        id: 1,
        description: "Kompis på fortauet",
        valg: {
            "Si halla / yo hva skjera bruttern": +7,
            "Ignorer": -5,
            "Dapp opp en broder og klyp han på ræva": +9,
        }
    },
    // Gutt midt i veien
    {
        id: 2,
        description: "Unge midt i veien",
        valg: {
            "Kjør over ungen": -100,
            "Kjør forbi": +6,
            "Kjør forbi og vis fingeren": -4,
        }
    },

// "Bestemor i vinduet"
    {
    id: 3,
    description: "Bestemor i vinduet",
    valg: {
        "Vink tilbake til bestemor": +5,
        "Ignorer bestemor": -3,
        "Vis fingeren til bestemor": -10,
    }
},
// Mannen i svart dress = id: 4-6
    {
    id: 4,
    description: "Mannen i svart dress gir deg 3 valg; 'bare ett av valgene er riktig' ",
    valg: {
        "??!": -100,
        "?!?": +0,
        "!??": -100,
    }
},

// Måke driter på frontruta
    {
    id: 5,
    description: "Måke gørter på frontruta",
    valg: {
        "Skyt måken": +3,
        "Vask ruta": +5,
        "Ja ja er jo bare måkedrit (ignorer og kjør videre)": -2,
    }
},
// Postmann som leverer post
    {
    id: 6,
    description: "Postmann som leverer post",
    valg: {
        "Gi ett godt glis og kjør videre": +5,
        "Stjel all posten": -100,
        "Kjør forbi": 0,
    }
},
];



function playRandomEvent() {
    const random = Math.floor(Math.random() * events.length);
    const event = events[random];
    const container = document.getElementById("event-container");
    const valgDiv = document.getElementById("valg");

    container.textContent = event.description;
    
    valgDiv.innerHTML = "";

    const entries = Object.entries(event.valg);
 
    for (let i = 0; i < entries.length; i++){
        const [text, effect] = entries[i];

        const btn = document.createElement("knapp");
        btn.style.cursor = "pointer";
        btn.style.padding = "10px";
        const btnText = document.createTextNode(text);
        btn.appendChild(btnText);

        btn.addEventListener("click", () => {
            kulhet += effect;
            alert(`Valg ${text} | Resultat: ${effect} | Kulhet Total: ${kulhet}`);
            playRandomEvent();
        });

        valgDiv.appendChild(btn);
        valgDiv.appendChild(document.createElement("br"));
        valgDiv.appendChild(document.createElement("br"));
    }
}

function winLoseCheck() {
    if (kulhet >= 100) {
        const winscreen = document.getElementById("event-container");
        const valgDiv = document.getElementById("valg");

        winscreen.textContent = "Du er kul bro, halla";
        valgDiv.innerHTML = "";
        showGameOver();
    }
    
    if (kulhet <= 0) {
        container.textContent = "Bro... kom deg vekk, du er ukul as";
        valgDiv.innerHTML = "";
    }
}


showStart();

let mode = "start";

let intervalId;

function showStart(){
    document.getElementById("screenStart").style.display = "block";
    document.getElementById("screenGame").style.display = "none";
    document.getElementById("screenOver").style.display = "none";

    mode = "start";

    clearInterval(intervalId);
    intervalId = null
}

function showGame(){
    document.getElementById("screenStart").style.display = "none";
    document.getElementById("screenGame").style.display = "block";
    document.getElementById("screenOver").style.display = "none";

    mode = "playing";

    if (intervalId) return;

    intervalId = setInterval(tick, 100);
    
}

function showGameOver(){
    document.getElementById("screenStart").style.display = "none";
    document.getElementById("screenGame").style.display = "none";
    document.getElementById("screenOver").style.display = "block";

    mode = "over";

    clearInterval(intervalId);
}

function tick() {
  if (mode === "playing") {
        console.log("Spillet kjører!");
  }
}

