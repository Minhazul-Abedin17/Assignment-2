function calculateAiCost(tokensUsed){
    let token = Math.floor((tokensUsed - 500)/100)
    if(typeof tokensUsed !== "number" || tokensUsed < 0 ){
        return 'Invalid';
    }
    else if(tokensUsed <= 500){
        return 0;
    }
    else{
        let newToken = token*5
        return newToken;
    }
}
console.log(calculateAiCost(0))
console.log(calculateAiCost(500))
console.log(calculateAiCost(650))
console.log(calculateAiCost(1000))
console.log(calculateAiCost(-10))
console.log(calculateAiCost('1000'))