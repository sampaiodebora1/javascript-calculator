function somar(a,b) {
return a+b;
}

function subtrair (a,b) {
return a-b;
}

function multiplicar(a,b) {
return a*b;
}

function dividir(a,b) {
return a/b;
}

function calculadora (a, b, operacao) {
if (operacao === "somar") {
return a+b;
}
if (operacao === "subtrair"){
return a-b;
}
if (operacao === "multiplicar") {
return a*b;
}
if (operacao === "dividir") {
return a/b;
}
return "Operação inválida"
}
console.log(calculadora(2,8, "somar"));
console.log(calculadora(4,3, "subtrair"));
console.log(calculadora(10,5, "multiplicar"));
console.log(calculadora(20,0, "dividir"));
console.log(calculadora(10,3, "sorvete"));
