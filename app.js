let oneEuroIs = {
    "JPY": 156.5, // japan yen
    "USD": 1.07, // us dollar
    "GBP": 0.87, // british pound
}

function fromEuroToDollar(euros){
    const dollars = euros * oneEuroIs.USD;
    return dollars;
}

function fromDollarToYen(dollars){
    const yens = dollars / oneEuroIs.USD * oneEuroIs.JPY;
    return yens;
}

function fromYenToPound(yens){
    const pounds = yens / oneEuroIs.JPY * oneEuroIs.GBP;
    return pounds;
}

module.exports ={fromDollarToYen, fromEuroToDollar, fromYenToPound};