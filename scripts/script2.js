let texto = ""

for(let i = 10; i >= 0; i--){
    texto += i + "<br>"
}

texto += "Lançamento realizado!"

document.getElementById("contagem").innerHTML = texto