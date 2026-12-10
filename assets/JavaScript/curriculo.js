const botaoDownload = document.getElementById('baixar-curriculo')

botaoDownload.addEventListener('click', async()=>{
    const curriculo = document.querySelector('.container').cloneNode(true)
    curriculo.classList.add('pdf__curriculo')
    const conteudoPDF = document.createElement('div')
    conteudoPDF.classList.add('pdf__documento')

    curriculo.querySelector('#baixar-curriculo').remove()
    const cabecalhoPDF = document.createElement('header')
    cabecalhoPDF.classList.add('pdf__cabecalho')

    cabecalhoPDF.innerHTML = `
        <h1>Gabriel Henrique Santos de Assis</h1>

        <p class="pdf__subtitulo">
            Estudante de Análise e Desenvolvimento de Sistemas
        </p>

        <div class="pdf__contatos">
            <span>
                <i class="fa-solid fa-phone"></i>
                (31) 98211-8594
            </span>

            <span>
                <i class="fa-solid fa-envelope"></i>
                ghassis2018@gmail.com
            </span>

            <span>
                <i class="fa-solid fa-location-dot"></i>
                Igarapé - MG
            </span>

            <span>
                <i class="fa-solid fa-calendar"></i>
                24 anos
            </span>
        </div>`

        conteudoPDF.appendChild(cabecalhoPDF)
        conteudoPDF.appendChild(curriculo)

        const opcoes = {
            margin: [20, 20, 20, 20],
            filename: 'Curriculo-Gabriel-Assis.pdf',
            image:{
                type: 'jpeg',
                quality: 0.98
            },
            html2canvas: {
                scale: 2,
                useCORS: true
            },
            jsPDF:{
                unit: 'mm',
                format: 'a4',
                orientation: 'portrait'
            },
            pagebreak:{
                mode: ['css', 'legacy'],
                 avoid: [
                '.sobre__secao:nth-of-type(2)',
                '.sobre__secao:nth-of-type(3)',
                //'.sobre__secao:nth-of-type(4)',
                '.sobre__secao:nth-of-type(7)',
                '.sobre__secao li',
                '.container__text__formacao > p'
            ]
            }
        }

        const temaEscuro = document.body.classList.contains('dark')
        document.body.classList.remove('dark')

        try{
            await html2pdf().set(opcoes).from(conteudoPDF).save()
        }finally{
            if(temaEscuro)
                document.body.classList.add('dark')
        }

        

})