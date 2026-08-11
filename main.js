var button1 = document.getElementById("option1");
var button2 = document.getElementById("option2");
var image1 = document.getElementById("image1");
var image2 = document.getElementById("image2");
var option1;
var option2;
var events = [];
var nextButton = document.getElementById("next");
var score = document.getElementById("score");
var currentScore = 0;
var totalAttempts = 0;
var answered = false;

function getImageUrl() {
    return `https://picsum.photos/600/400?random=${Math.random()}`;
}

function populateOptions() {
    button2.style.backgroundColor = "#2f2f2f";
    button1.style.backgroundColor = "#2f2f2f";

    document.getElementById("next").style.display='none';
    answered = false;
    
    option1 = Math.floor(Math.random() * events.length);
    option2 = Math.floor(Math.random() * (events.length - 1) + (option1 + 1)) % events.length;

    button1.textContent = events[option1].description;
    button2.textContent = events[option2].description;

    image1.src = getImageUrl();
    image2.src = getImageUrl();
}

fetch("events.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        events = data;
        populateOptions();
    });

button1.addEventListener("click", function () {
    if (!answered) {
        answered = true;
        totalAttempts++;
        button1.textContent = events[option1].description + " " + events[option1].exact_date;
        button2.textContent = events[option2].description + " " + events[option2].exact_date;
        document.getElementById("next").style.display='block';
        if(events[option1].rank < events[option2].rank){
            button1.style.backgroundColor = "green";
            currentScore++;
        }else{
            button1.style.backgroundColor = "red";
        }
        score.textContent = `Score: ${currentScore}/${totalAttempts} (${Math.round((currentScore / totalAttempts) * 100)}%)`;
    }
});

button2.addEventListener("click", function () {
    if (!answered) {
        answered = true;
        totalAttempts++;
        button1.textContent = events[option1].description + " " + events[option1].exact_date;
        button2.textContent = events[option2].description + " " + events[option2].exact_date;
        document.getElementById("next").style.display='block';
        if(events[option2].rank < events[option1].rank){
            button2.style.backgroundColor = "green";
            currentScore++;
        }else{
            button2.style.backgroundColor = "red";
        }
        score.textContent = `Score: ${currentScore}/${totalAttempts} (${Math.round((currentScore / totalAttempts) * 100)}%)`;
    }
});

nextButton.addEventListener("click", function () {
    populateOptions();
});