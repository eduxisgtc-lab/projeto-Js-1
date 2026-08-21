

const convertButton = document.querySelector(".meu-button")
const moedaselect = document.querySelector(".select-moeda")

function convertValues() {
    const meuInput = document.querySelector(".input").value

    const MeuRealValor = document.querySelector(".R-moeda-Valor")

    const dolarValor = document.querySelector(".D-moeda-Valor")

    console.log(moedaselect.value)

    const dolarToday = 5.21
    const euroToday = 6.03
    const libraToday = 7.04
    const bitcoinToday=329.000

    if (moedaselect.value == "dolar") {
            dolarValor.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }) .format(meuInput / dolarToday)
    }
    

    if (moedaselect.value == "euro"){
         dolarValor.innerHTML = new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency: "EUR"
    }) .format( meuInput / euroToday) 
    }


        if (moedaselect.value == "libra"){
         dolarValor.innerHTML = new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GPB"
    }) .format( meuInput / libraToday) 
    }

        if (moedaselect.value == "bitcoin"){
         dolarValor.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "BTC"
    }) .format( meuInput / bitcoinToday) 
    }


    MeuRealValor.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    } ) .format(meuInput)


    console.log(convertedValues)

}

function changeMoeda() {
   const moedaNome = document.getElementById("moeda-nome")
   const moedaImg = document.querySelector(".img-dolar")

    if (moedaselect.value == "dolar") {
        moedaNome.innerHTML = "Dólar americano"
        moedaImg.src = "./assets/dolar.png"
    }

    if (moedaselect.value == "euro") {
        moedaNome.innerHTML = "Euro"
        moedaImg.src = "./assets/euro.png"
    }

        if (moedaselect.value == "libra") {
        moedaNome.innerHTML = "Libra"
        moedaImg.src = "./assets/libra.png"
    }

    
        if (moedaselect.value == "bitcoin") {
        moedaNome.innerHTML = "Bitcoin"
        moedaImg.src = "./assets/bitcoin.png"
    }
 
   convertValues() 
}

moedaselect.addEventListener("change", changeMoeda )

convertButton.addEventListener("click", convertValues)















