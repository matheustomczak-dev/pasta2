let salario = Number(prompt("Digite o salário"))

let taxa

if(salario <= 1000){
    taxa = 8
}else if(salario <= 1500){
    taxa = 8.5
}else{
    taxa = 9
}

let desconto = salario * (taxa / 100)
let liquido = salario - desconto

document.getElementById("resultado").innerHTML =
`
Salário: R$ ${salario} <br>
Taxa aplicada: ${taxa}% <br>
Desconto: R$ ${desconto} <br>
Salário líquido: R$ ${liquido}
`