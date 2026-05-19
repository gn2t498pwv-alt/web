document.title = "Mostafa Portfolio";

const btn = document.querySelector(".main-btn");

btn.addEventListener("click", function(){

    btn.innerHTML = "Welcome!";
    
    btn.style.background = "green";

    alert("Welcome To My Portfolio");

});

window.addEventListener("scroll", function(){

    const header = document.querySelector("header");

    if(window.scrollY > 50){

        header.style.boxShadow = "0 0 15px rgba(0,0,0,0.5)";
    }

    else{

        header.style.boxShadow = "none";
    }

});