let ganhoTotal = 0
let gastoTotal = 0

for(let i = 1; i <= 12; i++){

    let ganho = Number(prompt("Ganho do mês " + i))
    let gasto = Number(prompt("Gasto do mês " + i))

    ganhoTotal += ganho
    gastoTotal += gasto
}

let saldo = ganhoTotal - gastoTotal
let situacao = saldo >= 0 ? "Lucro" : "Prejuízo"

document.getElementById("resultado").innerHTML =
`
Ganho anual: R$ ${ganhoTotal} <br>
Gasto anual: R$ ${gastoTotal} <br>
Saldo anual: R$ ${saldo} <br>
Situação: ${situacao}
`