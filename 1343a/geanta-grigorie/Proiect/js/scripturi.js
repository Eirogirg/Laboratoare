//Pagina principala
let cadru = 1;

function animatie(){
    cadru = cadru % 5 + 1;
    document.getElementById("animatie").src = "resurse/frame_" + cadru + ".png";
    cadru = cadru + 1;
}

setInterval(animatie, 200);
