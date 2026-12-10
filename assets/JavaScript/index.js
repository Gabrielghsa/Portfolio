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


