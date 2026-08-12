function add(a,b){
    return a+b;
}
function subtract(a,b){
    return a-b;
}
function multipy(a,b){
    return a*b;
}
function divide(a,b){
    return a/b;
}
function operate(num1, operator, num2){
    switch(operator){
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
        
    }
}
function updateNum1(event){
    var1 = event.target.classList[0][1]
    screen.textContent = `${var1}`

}
let var1 
let operator 
let var2
let screen = document.querySelector(".textContent")
let numbtn = document.querySelectorAll(".num")
numbtn.forEach((btn)=> btn.addEventListener("click", (e)=> updateNum1(e)))