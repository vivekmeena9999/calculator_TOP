function add(a,b){
    return Number(a) + Number(b);
}
function subtract(a,b){
    return Number(a) - Number(b);
}
function multipy(a,b){
    return Number(a) * Number(b);
}
function divide(a,b){
    return Number(a) / Number(b);
}
function floorDivide(a,b){
    return Number(a) % Number(b);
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
        case '%':
            return floorDivide(num1, num2)
            break;
        
    }
}
function updateNum1(event){
    let classList = event.target.classList
    let tempVar = '';
    if(classList[1] == 'num' ){
    tempVar = `${classList[0][1]}`
    screen.textContent += `${tempVar}`
    var1 += tempVar ;
    }

}

function updateNum2(event){
    let classList = event.target.classList
    let tempVar = '';
    if(classList[1] == 'num' ){
    tempVar = `${classList[0][1]}`
    screen.textContent += `${tempVar}`
    var2 += tempVar ;
    
    }

}

// This function is the main logic, try to understand it for a while.
function updateOperator(event){
    let opeClass = ['+','-','/','%','*']
    if(event.target.classList[1] == 'num' && !toggler){
        updateNum1(event)
    }
   else if(event.target.classList[1] == 'ope'){
    
    let prevOperator = screen.textContent.split('')
    console.log(prevOperator)
    
    let n =  prevOperator.findLast((word)=> opeClass.includes(word))
    
    console.log(n)
   
    if(n != undefined){
        var1 = operate(var1 , n , var2);
        var2 = ''
        screen.textContent = var1;
        screen.textContent += event.target.textContent;
    
        
    }else {
    toggler= true;
    screen.textContent += event.target.textContent}
    
   }
   else if(event.target.classList[1] == 'num' && toggler){
    updateNum2(event)
   }
}

function clear(e){
    screen.textContent = "";
    var1 = '';
    var2 ='';
    toggler = false;
}

let var1 ='';
let var2='';
let toggler = false;
let screen = document.querySelector(".textContent")
let numbtn = document.querySelectorAll(".num")
let ope = document.querySelectorAll(".ope")
let AC = document.getElementById("all_clear")
ope.forEach((btn)=> btn.addEventListener("click", (e)=> updateOperator(e)))
numbtn.forEach((btn)=> btn.addEventListener("click", (e)=> updateOperator(e)))
AC.addEventListener("click", (e)=> clear(e))