let nome = prompt("Nome do funcionário")
let salario = Number(prompt("Salário bruto"))

let inss = salario * 0.08
let liquido = salario - inss

document.getElementById("resultado").innerHTML =
`
Nome: ${nome} <br>
Salário bruto: R$ ${salario} <br>
Desconto INSS: R$ ${inss} <br>
Salário líquido: R$ ${liquido}
`