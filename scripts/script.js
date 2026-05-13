let soma = 0

function adicionar() {
    let num = Number(document.getElementById("num").value)

    soma += num

    document.getElementById("resultado").innerHTML =
    "Soma total: " + soma

    document.getElementById("num").value = ""
}

