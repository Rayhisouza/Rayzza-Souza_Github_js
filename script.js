//essa parte significa que estou selecionando elementos do DOM (document Object Model) quando coloco o document.querySelector.
// o card e container são elemento que estão no meu css.
const card = document.querySelector(".card");
const container = document.querySelector(".container");

//itens
const title = document.querySelector(".title");
const loyalty = document.querySelector(".loyalty img");




// animação do evento do movimento

// aqui estou falando que quando o mouse passar por cima do container o listener ativará a função, que neste caso ele calcula a posição relativa do mouse dentro do container (e.pageX e e.pageY) e usa essas posições para definir o ângulo de rotação do cartão com base no movimento do mouse.
container.addEventListener("mousemove", (e) => {
    let xAxis = (window.innerWidth / 2 - e.pageX) / 20;
    let yAxis = (window.innerHeight / 2 - e.pageY) / 20;
    card.style.transform = `rotateY(${yAxis}deg) rotateX(${xAxis}deg)`;
});

//animação dentro
container.addEventListener('mouseenter',(e) => {
card.style.transition = "none";
    

    //popout
    title.style.transform = "translateZ(150px)"; // o translate é uma função de transformação CSS que move um elemento ao longo do eixo Z(profundidade), criando um efeito de perspectiva. Ao definir translateZ(150px), estou movendo o elemento title para frente no eixo Z em 150 pixels. Isso pode criar a sensação de que o elemento está mais próximo do observador em relação aos outros elementos da página
    loyalty.style.transform = "translateZ(200px) rotateZ(-10deg)";
   

});

// animação fora

//aqui estou falando que o listener será ativado quando o mouse deixar o container e isso fará a tela voltar a posição original.

container.addEventListener("mouseleave",(e) =>{
card.style.transition = "all 0.5s ease";  
card.style.transform = 'rotateY(0deg) rotateX(0deg)'; 

//popback
title.style.transform = "translateZ(0px)";
loyalty.style.transform = "translateZ(0px) rotateZ(0deg)";


})

// modal
var modal = document.getElementById("loginModal");

// button that opens the modal
var btn = document.getElementById("loginBtn");

// <span> element that closes the modal
var span = document.getElementsByClassName("close")[0];

// When the user clicks the button, open the modal
btn.onclick = function() {
    modal.style.display = "block";
}

// When the user clicks on <span> (x), close the modal
span.onclick = function() {
    modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}


