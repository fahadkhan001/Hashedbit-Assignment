function calculate(num1,num2,operation){
    let result;
    switch(operation){
        case "+":
            result=num1+num2;
            break;
        case "-":
            result=num1-num2;
            break;
        case "*":
            result=num1*num2;
            break;
        case "/":
            if(num2!=0){
                result=num1/num2;
            }
            else return "Error: Division by zero";
            break;  
        default:
            return "Error: Invalid operation";

    }
    return result;

}

console.log("Addition", calculate(6,8,"+"));
console.log("Subtraction", calculate(6,8,"-"));
console.log("Multiplication", calculate(6,8,"*"));
console.log("Division", calculate(6,8,"/"));