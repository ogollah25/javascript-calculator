
const display = document.getElementById("display");

// Add numbers and operators to the display
function appendValue(value) {
    const lastChar = display.value.slice(-1);

    // Handle decimal points
    if (value === ".") {
        const currentNumber = display.value.split(/[+\-*/]/).pop();

        if (currentNumber.includes(".")) {
            return;
        }

        if (currentNumber === "") {
            display.value += "0";
        }
    }

    // Prevent two operators from appearing together
    if ("+-*/".includes(value)) {
        if (display.value === "" && value !== "-") {
            return;
        }

        if ("+-*/".includes(lastChar)) {
            display.value = display.value.slice(0, -1);
        }
    }

    display.value += value;
}

// Clear the display
function clearDisplay() {
    display.value = "";
}

// Delete the last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate the answer
function calculateResult() {
    const expression = display.value;
    let position = 0;

    function skipSpaces() {
        while (expression[position] === " ") {
            position++;
        }
    }

    function parseFactor() {
        skipSpaces();

        if (expression[position] === "-") {
            position++;
            return -parseFactor();
        }

        if (expression[position] === "+") {
            position++;
            return parseFactor();
        }

        const number = expression.slice(position).match(/^(?:\d+\.?\d*|\.\d+)/);

        if (!number) {
            throw new Error("Invalid number");
        }

        position += number[0].length;
        return Number(number[0]);
    }

    function parseTerm() {
        let result = parseFactor();

        while (true) {
            skipSpaces();
            const operator = expression[position];

            if (operator !== "*" && operator !== "/") {
                break;
            }

            position++;

            const nextNumber = parseFactor();

            if (operator === "*") {
                result *= nextNumber;
            } else {
                if (nextNumber === 0) {
                    throw new Error("Cannot divide by zero");
                }
                result /= nextNumber;
            }
        }

        return result;
    }

    function parseExpression() {
        let result = parseTerm();

        while (true) {
            skipSpaces();
            const operator = expression[position];

            if (operator !== "+" && operator !== "-") {
                break;
            }

            position++;

            const nextNumber = parseTerm();

            if (operator === "+") {
                result += nextNumber;
            } else {
                result -= nextNumber;
            }
        }

        return result;
    }

    try {
        if (expression.trim() === "") {
            return;
        }

        const answer = parseExpression();
        skipSpaces();

        if (position !== expression.length || !Number.isFinite(answer)) {
            throw new Error("Invalid calculation");
        }

        display.value = Number(answer.toFixed(10)).toString();

    } catch (error) {
        display.value = "Error";
    }
}
