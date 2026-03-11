const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData(){

    let customer = PARAMS.get("customer");
    document.getElementById("greetings").innerText = `Hello, ${customer}!`;

    let dutchmillQuantity = PARAMS.get("dutchmillQuantity");
    document.getElementById("dutchmill").innerText = `Dutchmill purchased: ${dutchmillQuantity}`;

    let yakultQuantity = PARAMS.get("yakultQuantity");
    document.getElementById("yakult").innerText = `Yakult purchased: ${yakultQuantity}`;

    let money = PARAMS.get("money");
    document.getElementById("money").innerText = `Money given: ${money} pesos`;

    let dutchmillPrice = 25;
    let yakultPrice = 15;

    let totalCost = (dutchmillQuantity * dutchmillPrice) + (yakultQuantity * yakultPrice);
    document.getElementById("total").innerText = `Total cost: ${totalCost} pesos`;

    let change = money - totalCost;

    if(change >= 0){
        document.getElementById("result").innerText = `Your change is ${change} pesos`;
    }

    if(change < 0){
        document.getElementById("result").innerText = `You do not have enough money for the purchase.`;
    }

}