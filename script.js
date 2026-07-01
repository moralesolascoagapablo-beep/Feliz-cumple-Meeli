// 🌧️ Crear lluvia

const rain = document.getElementById("rain");

for (let i = 0; i < 180; i++) {

    const gota = document.createElement("div");

    gota.classList.add("gota");

    gota.style.left = Math.random() * window.innerWidth + "px";

    gota.style.animationDuration = (0.7 + Math.random()) + "s";

    gota.style.animationDelay = Math.random() * 2 + "s";

    gota.style.opacity = Math.random();

    rain.appendChild(gota);

}
const boton = document.getElementById("startStory");
const carta = document.querySelector(".carta");

boton.addEventListener("click", () => {

    boton.style.display = "none";

    carta.style.display = "block";

    carta.classList.add("visible");

    carta.scrollIntoView({
        behavior: "smooth"
    });

});


// 🎵 Botón de música

document.getElementById("playMusic").addEventListener("click", () => {

    alert("Dentro de unos minutos este botón reproducirá una canción especial 💙");

});
const carta = document.querySelector(".carta");

window.addEventListener("scroll",()=>{

const posicion = carta.getBoundingClientRect().top;

if(posicion < window.innerHeight-100){

carta.classList.add("visible");

}

});