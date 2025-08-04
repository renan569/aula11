const btnSim = document.getElementById('sim')
const btnNao = document.getElementById('nao')

btnSim.addEventListener('click',()=>{
    alert('s2 s2')
})

btnNao.addEventListener('mouseover', () => {
    const larguraTela = window.innerHeight - 100
    const alturaTela = window.innerHeight - 100

    const novaPosicaoHorizontal = Math.random() * larguraTela
    const novaPosicaoVertical = Math.random()* alturaTela

    btnNao.style.position = 'absolute'
    btnSim.style.left = '${novaPosicaHorizontal}px'
    btnNao.style.top = '${novaPosicaoVertical}px'
})
