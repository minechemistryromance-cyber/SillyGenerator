let number;
let complimentCount = 0;
let insultCount = 0;

const compliments =[ "Your existence has improved local air quality.", 
                    "You're the plot twist nobody saw coming but everyone needed.", 
                    "Scientists can't explain how you're this great.", 
                    "Just keep swimming, just keep swimming, just keep swimming swimming swimming",
                    "You're the reason the simulation hasn't crashed yet."
];

const insults =[ "You're a loading screen in human form.", 
                "Built like a beta version that never got updated.",
                "Your brain has the tabs open but nothing's loading.",
                "Siri understands you better than most, and even she's confused.",
                "Even your houseplants are disappointed.",
                "A error 404 would be more useful right now."

];



function getRandom(arr) {
    // return a random element from arr
    arr= arr[Math.floor(Math.random() * arr.length)];
    return arr;
}


document.getElementById("compliment-btn").addEventListener("click", function(){
    if (complimentCount == 3) {
    document.getElementById("display").textContent = "That's a lot of compliments you're asking"
    return complimentCount ++
} else {
    document.getElementById("display").textContent = getRandom(compliments);
    return complimentCount ++
}});


document.getElementById("insult-btn").addEventListener("click", function(){
    if (insultCount >= 4) {
    document.getElementById("display").textContent = "Have you not have enough? with life and hurting yourself as well?"
    return insultCount = 0
} else if (insultCount >= 3) {
    document.getElementById("display").textContent = "Try the other button please"
    return insultCount ++
} else {
    document.getElementById("display").textContent = getRandom(insults);
    return insultCount ++

}});

document.getElementById("minions-btn").addEventListener("click", function(){
    bananaRain();
    setTimeout(function(){
    window.location.href = "https://youtu.be/wCkerYMffMo?si=twhcpZK1By7rTiK8";
}, 2000);
});

function bananaRain(){
    for(let i = 0; i < 20; i++){
        let banana = document.createElement("div");
        banana.textContent = "🍌";
        banana.style.position = "fixed";
        banana.style.left = Math.random() * 100 + "vw";
        banana.style.top = "-50px";
        banana.style.fontSize = "2rem";
        banana.style.transition = "top 2s ease-in";
        document.body.appendChild(banana);
        
        // trigger the fall
        setTimeout(function(){
            banana.style.top = "100vh";
        }, Math.random() * 1000); // what should go here so each banana falls at a slightly different time?
    }
}

