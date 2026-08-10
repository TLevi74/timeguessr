var button1 = document.getElementById("option1");
var button2 = document.getElementById("option2");
var image1 = document.getElementById("image1");
var image2 = document.getElementById("image2");
var option1;
var option2;
var events = [];

function getImageUrl() {
    return `https://picsum.photos/600/400?random=${Math.random()}`;
}

function populateOptions() {
    const option1 = Math.floor(Math.random() * events.length);
    const option2 = Math.floor(Math.random() * events.length);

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