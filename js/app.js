const button = document.getElementById('btn')
const color = document.querySelector('.color')

const hex = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F']

function generateHexColor(){
    let hexColor = "#";
    for(let i = 0; i < 6; i++){
        hexColor += hex[getRandomNumber()];
    }
    return hexColor;
}


//const colors = ['#ff5768', '#f78912', '#aa1087', '#345678', '#404040']

button.addEventListener('click', () => {
    let hexColor = generateHexColor();
    document.body.style.backgroundColor = hexColor;
    color.textContent = hexColor;
})

function getRandomNumber (){
    return Math.floor(Math.random() * hex.length)
}

