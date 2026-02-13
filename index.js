function RollDice(){
    const numberDice = document.getElementById("numOfDice").value;
    const diceResult = document.getElementById("diceresult");
    const diceImages = document.getElementById("diceinage");
    const values = [];
    const images = [];
    for(let i = 0 ; i < numberDice ; i++){
        const value = Math.floor(Math.random()*6)+1;
        values.push(value);
        images.push(`<img src = "Dice_images/Dice-${value}.png" alt = "Dice : ${value}">`);
    }
    diceResult.textContent = `dice : ${values.join(', ')}`;
    diceImages.innerHTML = images.join('');
    
}