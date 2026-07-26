const themeToggler = document.querySelector(".themeToggler");
const dot = document.querySelector(".dot");
let index = 0;
const themes = ["theme1", "theme2", "theme3"];

themeToggler.addEventListener("click", () => {
    index = (index + 1) % themes.length;
    
    switch (index) {
        case 0:
            dot.style.marginLeft = "3px";
            break;
        case 1:
            dot.style.marginLeft = "25px";
            break;
        case 2:
            dot.style.marginLeft = "45px";
            break;
    }
    document.documentElement.setAttribute("data-theme", themes[index]);
});


const screen = document.querySelector(".screen");
const buttons = document.querySelectorAll(".boxs");

let currentInput = ""; 

function formatDisplayValue(val) {
    if (!val) return "";
    if (/[+x\/-]/.test(val)) {
        return val;
    }
    const parts = val.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join(".");
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (value === "RESET") {
            currentInput = "";
            screen.innerText = "";
        } 
        else if (value === "DEL") {
            currentInput = currentInput.slice(0, -1);
            screen.innerText = formatDisplayValue(currentInput);
        } 
        else if (value === "=") {
            if (currentInput) {
                try {
                    let expression = currentInput.replace(/x/g, "*");
                    
                    let result = new Function(`return ${expression}`)();
                    
                    if (result === Infinity || isNaN(result)) {
                        screen.innerText = "Error";
                        currentInput = "";
                        return;
                    }

                    if (result.toString().includes(".") && result.toString().split(".")[1].length > 8) {
                        result = parseFloat(result.toFixed(8));
                    }

                    currentInput = result.toString();
                    screen.innerText = formatDisplayValue(currentInput);
                } catch (error) {
                    screen.innerText = "Error";
                    currentInput = "";
                }
            }
        } 
        else {
            const lastChar = currentInput.slice(-1);
            const operators = ["+", "-", "/", "x"];

            if (operators.includes(value) && operators.includes(lastChar)) {
                return;
            }

            if (value === ".") {
                const currentSegment = currentInput.split(/[+x\/-]/).pop();
                if (currentSegment.includes(".")) {
                    return; 
                }
            }

            currentInput += value;
            screen.innerText = formatDisplayValue(currentInput);
        }
    });
});
