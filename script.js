function verificar() {
    var data = new Date()
    var ano = data.getFullYear()
    var fAno = document.getElementById('txtano')
    var res = document.querySelector('div#res')
    if (fAno.value.length == 0 || Number(fAno.value) > ano) {
        window.alert('[ERRO] Verifique os dados e tente novamente!')
    } else {
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fAno.value)
        var genero = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')
        var msg = ''
        if (fsex[0].checked) {
            genero = 'Homem'
            if (idade >=0 && idade < 5) {
                // Bebe
                img.setAttribute('src', 'bebeM.png')
                msg = '[Um Lindo Bebê]'
            } else if (idade >= 5 && idade < 15) {
                // Criança
                img.setAttribute('src', 'kidM.png')
                msg = '[Garoto]'
            } else if (idade >= 15 && idade < 20) {
                // Adolescente
                img.setAttribute('src', 'teenM.png')
                msg = '[Rapaz]'
            } else if (idade >= 20 && idade < 50) {
                // Adulto
                img.setAttribute('src', 'homem.png')
                msg = '[Adulto]'
            } else {
                // Idoso
                img.setAttribute('src', 'oldM.png')
                msg = '[Idoso]'
            }
        } else if (fsex[1].checked) {
            genero = 'Mulher'
            if (idade >=0 && idade < 5) {
                // Bebe
                img.setAttribute('src', 'bebeF.png')
                msg = '[Uma Linda Bebê]'
            } else if (idade >= 5 && idade < 15) {
                // Criança
                img.setAttribute('src', 'kidF.png')
                msg = '[Garota]'
            } else if (idade >= 15 && idade < 20) {
                // Adolescente
                img.setAttribute('src', 'teenF.png')
                msg = '[Moça]'
            } else if (idade >= 20 && idade < 50) {
                // Adulto
                img.setAttribute('src', 'mulher.png')
                msg = '[Adulta]'
            } else {
                // Idoso
                img.setAttribute('src', 'oldF.png')
                msg = '[Idosa]'
            }
        }
        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${genero} ${msg} com ${idade} anos.`
        res.appendChild(img)
    }
}