// Exibir a tabuada do número que a pessoa passar
const numero = Number(prompt("Digite o número que qeira ver a tabuada:"))

if(numero <= 10 && numero >= 0) {
    for(let contador = 0; contador <= 10; contador++) {
        console.log(`${numero} X ${contador} = ${numero * contador}`)
    }
} else {
    alert("Número não suportado pela tabuada, digite um número entre 0 e 10")
}