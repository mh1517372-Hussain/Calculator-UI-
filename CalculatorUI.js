    let num1 = "";
    let num2 = "";
    let operator = "";

    function press(value) {
        document.getElementById("display").value += value;

        if (operator === "") {
            num1 += value;
        } else {
            num2 += value;
        }
    }
    function setOperator(op) {
        operator = op;
        document.getElementById("display").value += " " + op + " ";
    }

    function calculate() {
        let result;

        let n1 = parseFloat(num1);
        let n2 = parseFloat(num2);

        switch(operator) {
            case '+':
                result = n1 + n2;
                break;
            case '-':
                result = n1 - n2;
                break;
            case '*':
                result = n1 * n2;
                break;
            case '/':
                result = (n2 !== 0) ? n1 / n2 : "Error";
                break;
            default:
                result = "Invalid";
        }

        document.getElementById("display").value = result;

        // reset
        num1 = result.toString();
        num2 = "";  
        operator = "";
    }
    function clearDisplay() {
    document.getElementById("display").value = "";
    num1 = "";
    num2 = "";
    operator = "";
}
