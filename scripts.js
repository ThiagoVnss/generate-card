/* Número do cartão formatado */ 
const cardInput = document.getElementById('card-number');

cardInput.addEventListener('input', (e) => {
    /* Remove os caracteres que não seja números */
    /* /\D/g -> expressão que significa tudo que não é numero de 0-9 */
    let value = e.target.value.replace(/\D/g, '');   

    /*replace(/(.{4})/g, '$1 ').trim() -> Faz o espaçamento a cada 4 caracteres */
    e.target.value = value.replace(/(.{4})/g, '$1 ').trim();
});

const cardName = document.getElementById('card-name');

cardName.addEventListener('input', (e) => {
    let value = e.target.value.toUpperCase();
    e.target.value = value;
});

const cardExpiry = document.getElementById('card-expiry');

cardExpiry.addEventListener('input', (e) => {
    let value = e.target.value;

    value = value.replace(/\D/g, '');

    value = value.slice(0,4);

    if (value.length > 2) {
        value = value.slice(0,2) + '/' + value.slice(2);
    }

    if (value.slice(0,2) > 12) {
        value = value
    }

    e.target.value = value;
});

const cardCVV = document.getElementById('card-cvv');

cardCVV.addEventListener('input', (e) => {
    /* Remove os caracteres que não seja números */
    let value = e.target.value.replace(/\D/g, '');   
    e.target.value = value;
});

/* Achar uma forma de fazer ele pegar o ID do botão e mudar o card - Abstração */

const card = document.querySelector('.card');
const colorCard = document.querySelectorAll('.card-color div');
const titleCard = document.getElementById('title-card');

colorCard.forEach(div => {
    div.addEventListener('click', () => {
        // pega a cor de fundo da div clicada
        const defaultColorBGCard = getComputedStyle(div).backgroundColor;
        
        /*
            if (div.id === 'black-card') {
                titleCard.style.color = 'white';
            } else {
                titleCard.style.color = 'black';    
            }
        */

        let colorSGV = div.id === 'black-card' || div.id === 'super-heavy-card' ? titleCard.style.color = 'white' : titleCard.style.color = 'black';
        
        // aplica cartão
        card.style.backgroundColor = defaultColorBGCard;
    });
});

/* Ler a bandeira do cartão */

const cardNumber = document.getElementById('card-number');
const flagCard = document.getElementById('flag-card');

const cardFlags = {
    visa: /^4/,
    mastercard: /^(5[1-5]|2[2-7][0-9]{2})/, // 51–55 ou 2221–2720
    amex: /^3[47]/,                         // 34 ou 37
    discover: /^(6011|65|64[4-9]|622)/,     // 6011, 65, 644-649, 622
    diners: /^(30[0-5]|36|38)/,             // 300-305, 36, 38
    jcb: /^35(2[89]|[3-8][0-9])/,           // 3528–3589
    elo: /^(50|63|64|65)/,                  // simplificado
    hipercard: /^606282|^3841/,             // Brasil
};

function detectFlag(number) {
    for (let flag in cardFlags) {
        if (cardFlags[flag].test(number)) {
            return flag;
        }
    }
    return null;
};

cardNumber.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\s/g, '');
    let flag = detectFlag(value);

    if (flag) {
        flagCard.src = `img/card-flag/${flag}.png`;
        flagCard.style.opacity = '1';
    } else {
        flagCard.style.opacity = '0';
    }
});