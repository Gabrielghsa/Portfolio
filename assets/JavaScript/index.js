const toggle = document.getElementById('toggle')
const theme = window.localStorage.getItem('theme')
const iconeTema = document.getElementById('icone-tema')


if(theme === 'dark') {
    document.body.classList.add('dark')
    iconeTema.classList.replace('fa-moon', 'fa-sun')
}


toggle.addEventListener('click', ()=>{
    document.body.classList.toggle('dark')
    if(document.body.classList.contains('dark')){
        window.localStorage.setItem('theme', 'dark')
        iconeTema.classList.replace('fa-moon', 'fa-sun')
    }
    else{
        window.localStorage.setItem('theme', 'light')
        iconeTema.classList.replace('fa-sun', 'fa-moon')
    }
})

const botaoMenu = document.getElementById("menu-toggle");
const cabecalho = document.querySelector(".cabecalho");
const iconeMenu = botaoMenu.querySelector("i");

botaoMenu.addEventListener("click", () => {

    cabecalho.classList.toggle("aberto");

    const menuAberto = cabecalho.classList.contains("aberto");

    botaoMenu.setAttribute("aria-expanded", menuAberto);

    if (menuAberto) {
        iconeMenu.classList.replace("fa-bars", "fa-xmark");
        botaoMenu.setAttribute("aria-label", "Fechar menu");
    } else {
        iconeMenu.classList.replace("fa-xmark", "fa-bars");
        botaoMenu.setAttribute("aria-label", "Abrir menu");
    }

});

