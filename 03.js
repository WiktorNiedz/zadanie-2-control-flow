num1=2;
num2=3;
operator="%";
if (operator === "-") {
    console.log(num1-num2);
}
if (operator === "+") {
    console.log(num1+num2);
}
if (operator === "*") {
    console.log(num1*num2);
}
if (operator === "/") {
    console.log(num1/num2);
    if (num2===0){
        console.log("blad nie mozna dzielic przez 0");
    }
}
if (operator ==="%") {
    console.log("bledny operator");
}

switch (operator) {
    case "-":
        console.log(num1-num2);
        break;
        case "*":
            console.log(num1*num2);
            break;
            case "+":
                console.log(num1+num2);
                break;
                case "/":
                    console.log(num1/num2);
                    if (num2===0){
                        console.log("Błąd: Dzielenie przez zero");
                    }
                    break;
                    default:{
                        console.log("bledny operator");
                    }
}