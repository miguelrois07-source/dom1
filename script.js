const titulo= document.querySelector('#titulo');
const botao= document.querySelector('#btn-mudar');

// # ->id
// . ->classe
botao.addEventListener('click', () => {
titulo.innerText = "DOM manipulando com sucesso!";
titulo.style.color = "purple";
document.body.style.backgroundColor = "#f0f0f0";
});

const caixa = document.querySelector('#caixa-magica');

let tamanho = 300;

// posição da caixa
let posX = 0;
let posY = 0;

caixa.style.position = 'relative';

window.addEventListener('keydown', (event) => {

    console.log("Você apertou a tecla " + event.key);

    // mostra a última tecla pressionada
    caixa.innerText = event.key;

    // R = vermelho
    if(event.key === 'r' || event.key === 'R'){
        caixa.style.backgroundColor = 'red';
    }

    // B = azul
    if(event.key === 'b' || event.key === 'B'){
        caixa.style.backgroundColor = 'blue';
    }

    // G = verde
    if(event.key === 'g' || event.key === 'G'){
        caixa.style.backgroundColor = 'green';
    }

    // Enter = aumenta tamanho
    if(event.key === 'Enter'){
        tamanho += 50;

        caixa.style.width = tamanho + 'px';
        caixa.style.height = tamanho + 'px';
    }

    // mover caixa
    if(event.key === 'ArrowRight'){
        posX += 20;
    }

    if(event.key === 'ArrowLeft'){
        posX -= 20;
    }

    if(event.key === 'ArrowUp'){
        posY -= 20;
    }

    if(event.key === 'ArrowDown'){
        posY += 20;
    }

    caixa.style.left = posX + 'px';
    caixa.style.top = posY + 'px';

    // Backspace = apaga texto da página
    if(event.key === 'Backspace'){
        document.body.innerHTML = '';
    }

});