var input = document.querySelector("input")

function val(a){
   input.value += a
   
}

function clearr(){
    input.value = "0"
}

function del(){
    input.value = input.value.slice(0,input.value.length-1)
}

function final(){
    input.value = eval(input.value)
}