// Typing Effect

const text = "Happy Birthday My Love ❤️";
let i = 0;

function typing(){
    if(i < text.length){
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing,100);
    }
}

typing();


// Photo Slider

const photos = [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg",
    "images/photo4.jpg"
];

let current = 0;

setInterval(() => {
    current = (current + 1) % photos.length;
    document.getElementById("slider").src = photos[current];
},3000);


// Love Timer

const startDate = new Date("2024-01-01");

const today = new Date();

const diff = today - startDate;

const days = Math.floor(diff/(1000*60*60*24));

document.getElementById("days").innerHTML =
days + " Days ❤️";


// Secret Message

function showMessage(){
    document.getElementById("message").style.display="block";
}