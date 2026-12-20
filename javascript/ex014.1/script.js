function contar() {
    let ini = document.getElementById('txti')
    let fim = document.getElementById('txtf')
    let passo = document.getElementById('txtp')
    let res = document.getElementById('res')
    
    if (ini.value.length == 0 || fim.value.length == 0 || passo.value.length == 0) {
        window.alert('[ERRO] Faltam dados!')
    } else {
        let i = Number(ini.value)
        let f = Number(fim.value)
        let p = Number(passo.value)

        if (![i, f, p].every(Number.isSafeInteger) || p <= 0) {
            window.alert('Informe números inteiros e um passo maior que zero.')
            return
        }
        // Evita travar a página com uma contagem muito longa.
        if (Math.floor(Math.abs(f - i) / p) + 1 > 10000) {
            window.alert('Escolha um intervalo menor ou aumente o passo.')
            return
        }

        res.innerHTML ='Contando:<br>'
        
        if (i < f) {
            for (let c = i; c <= f; c += p) {
                res.innerHTML += `${c} \u{1F449}`
            }
        } else {
            for (let c = i; c >= f; c -= p) {
                res.innerHTML += `${c} \u{1F449}` 
            }
        }
        res.innerHTML += `\u{1F3C1}`
    }
}
