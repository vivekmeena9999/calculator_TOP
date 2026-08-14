function add(a, b) {
    return Number((Number(a) + Number(b)).toFixed(4));
}
function subtract(a, b) {
    return  Number((Number(a) - Number(b)).toFixed(4));
}
function multipy(a, b) {
    return  Number((Number(a) * Number(b)).toFixed(4));
}
function divide(a, b) {
    if (!(Number(b))) {
        return "error divinding by 0 , press AC"
    } return Number((Number(a) / Number(b)).toFixed(4));
}
function floorDivide(a, b) {
    return  Number((Number(a) % Number(b)).toFixed(4));
}

function operate(num1, operator, num2) {
    switch (operator) {
        case '+':
            return add(num1, num2)
            break;
        case '-':
            return subtract(num1, num2)
            break;
        case '*':
            return multipy(num1, num2)
            break;
        case '/':
            return divide(num1, num2)
            break;
        case '%':
            return floorDivide(num1, num2)
            break;

    }
}
function updateNum1(event) {
    let classList = event.target.classList
    let tempVar = '';
    if (classList[1] == 'num' && classList[0] != 'decimal') {
        tempVar = `${classList[0][1]}`
        screen.textContent += `${tempVar}`
        var1 += tempVar;
    }
    else{
        if(!(String(var1).split('').includes('.'))){
        tempVar = `${event.target.textContent}`
        screen.textContent += `${tempVar}`
        var1 += tempVar;}
        
    }

}

function updateNum2(event) {
    let classList = event.target.classList
    let tempVar = '';
    if (classList[1] == 'num' && classList[0] != 'decimal') {
        tempVar = `${classList[0][1]}`
        screen.textContent += `${tempVar}`
        var2 += tempVar;

    }
     else{if(!(String(var2).split('').includes('.'))){
        tempVar = `${event.target.textContent}`
        screen.textContent += `${tempVar}`
        var2 += tempVar;}

}}

// This function is the main logic, try to understand it for a while.
function updateOperator(event) {
    let opeClass = ['+', '-', '/', '%', '*']
    if (event.target.classList[1] == 'num' && !toggler) {
        if (resultToggler) {
            screen.textContent = ""
            resultToggler = false;
            updateNum1(event)
        }
        else { updateNum1(event) }

    }
    else if (event.target.classList[1] == 'ope') {

        let prevOperator = screen.textContent.split('')

        let n = prevOperator.findLast((word) => opeClass.includes(word))


        if (n != undefined) {
            var1 = operate(var1, n, var2);
            var2 = ''
            screen.textContent = var1;
            screen.textContent += event.target.textContent;


        }

        else {
            toggler = true;
            screen.textContent += event.target.textContent
        }

    }
    else if (event.target.classList[1] == 'num' && toggler) {
        updateNum2(event)
    }
}

function clear(e) {
    screen.textContent = "";
    var1 = '';
    var2 = '';
    toggler = false;
}

function equalClicked(e) {

    let opeClass = ['+', '-', '/', '%', '*']
    let prevOperator = screen.textContent.split('')

    let n = prevOperator.findLast((word) => opeClass.includes(word))
    resultToggler = true;
    toggler = false;

    if (n != undefined) {

        let result = operate(var1, n, var2)
        screen.textContent = ""
        screen.textContent = result
        var1 = ''
        var2 = ''


    } else {
        screen.textContent = var1
        var1 = ''
        var2 = ''
    }
}



let var1 = '';
let var2 = '';
let toggler = false;
let resultToggler = false;
let screen = document.querySelector(".textContent")
let numbtn = document.querySelectorAll(".num")
let ope = document.querySelectorAll(".ope")
let AC = document.getElementById("all_clear")
let equal = document.querySelector(".equal")
ope.forEach((btn) => btn.addEventListener("click", (e) => updateOperator(e)))
numbtn.forEach((btn) => btn.addEventListener("click", (e) => updateOperator(e)))
AC.addEventListener("click", (e) => clear(e))
equal.addEventListener("click", (e) => equalClicked(e))
