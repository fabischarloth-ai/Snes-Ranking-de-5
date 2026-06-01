japones = false

function changeicons() {
    if (japones === false) {
        japones = true
        document.getElementById("button").innerHTML = "Versão Americana";
    document.getElementById("snes").src = "src/images/SNES/SF-Image.png"
    document.getElementById("snes-cd").src = "src/images/SNES/SF-CD-playstation.png"
    document.getElementById("snes-Junior").src = "src/images/SNES/SF-Junior.png"
    document.getElementById("subsubtitle").innerHTML = "Outras Coisas do Super Famicon"
    document.getElementById("junior-tx").innerHTML = "Super Family Computer Jr.(1997)"
    document.getElementById("Smw").src = "src/images/Jogos/JP/Super-Mario-World-SF.png"
    document.getElementById("DKC").src = "src/images/Jogos/JP/DonkeyKong-SF.png"
    document.getElementById("fzero").src = "src/images/Jogos/JP/FZERO.png"
    document.getElementById("topgear").src = "src/images/Jogos/JP/Top-Racer-SF.png"
    document.getElementById("topgearte").innerHTML = "Top Racer (1992): Um jogos mais desafiador que F-zero, com BOTS Irritantes e pit-stop e gasolina alem de variação de carros o torna um jogo incrível! Alem de pistas bem desafiadores enquanto você avança no jogo (Fato Curioso:O compositor Berry tinha 1 semana para compor a trilha de Top Gear ele so fez a Mad Racer(Tema de las vegas) as outras ele reutilizou suas musícas antigas de um outro jogo o lotus) (Outra Curiosidade:Top Racer Sô é popular em países da america latina e enclui o brasil)"
    document.getElementById("smk").src = "src/images/Jogos/JP/Super-Mario-Kart-SF.png"
    document.getElementById("title").innerHTML = "Top 5 Melhores Jogos Do Super Famicon(SF) + uma curiosidade"
    document.getElementById("subtitle").innerHTML = "O Classíco Super family computer(SF) lançado em 21 de novembro de 1990 no japão e 23 de agosto de 1991 no estados unidos e em 30 de agosto de 1993 no brasil com um design e nome diferente.Teve jogos incríveis e classícos e icônicos na sua epoca, então aqui está uma lista de 5 jogos top do Super Famicon!"
    document.getElementById("smw-opiniao").innerHTML = "Super Mario World (1990): O super famicon não seria nada sem esse jogo incrível! Divertido e legal achar os segredos alem das fases ficarem mais difíceis enquanto você avança!(Fato Curioso:A musíca do nível muda quando você monta no yoshi)"
    document.getElementById("fzero-op").innerHTML = "F zero (1990): Um dos primeiros jogos do Super Famicon junto com mario world jogo incrível e um pouco desafiador! Um jogo futurístico (Fato Curioso:O SNES Tinha um poder que podia dar efeitos 3d e F-Zero usou que nem topgear)"
    document.getElementById("subsubtitle").innerHTML = "Outras Coisas do Super Nintendo"
    document.getElementById("nome").innerHTML = "Super Family Computer"
    document.getElementById("snes-curio").innerHTML = "Curiosidade Do Super Famicon: Antigamente na construção do Super Famicon a nintendo tinha feito um acordo com a sony para criar um leitor de CD-ROM para o Super Famicon,o projeto se chamava PlayStation,ele foi cancelado pois a nintendo contrubui e negociou com a philips,rival da sony, que fez o philips CDI que foi um fracasso comercial,apos a sony descubrir ela cancelou o acordo"
    }else {
        japones = false
        document.getElementById("button").innerHTML = "Versão Japonesa";
    document.getElementById("snes").src = "src/images/SNES/Snes-Image.png"
    document.getElementById("snes-cd").src = "src/images/SNES/snes-cd-playstation.png"
    document.getElementById("Smw").src = "src/images/Jogos/Super Mario World Cartucho.png"
    document.getElementById("DKC").src = "src/images/Jogos/Donkey Kong Country Cartucho.png"
    document.getElementById("fzero").src = "src/images/Jogos/F-Zero Cartucho.png"
    document.getElementById("topgear").src = "src/images/Jogos/Top Gear Cartucho.png"
    document.getElementById("smk").src = "src/images/Jogos/Mario kart Cartucho.png"
    document.getElementById("title").innerHTML = "Top 5(Cinco) Melhores Jogos Do Super Nintendo Entertraiment System(SNES) + uma curiosidade"
    document.getElementById("topgearte").innerHTML = "Top Gear (1992): Um jogos mais desafiador que F-zero, com BOTS Irritantes e pit-stop e gasolina alem de variação de carros o torna um jogo incrível! Alem de pistas bem desafiadores enquanto você avança no jogo (Fato Curioso:O compositor Berry tinha 1 semana para compor a trilha de Top Gear ele so fez a Mad Racer(Tema de las vegas) as outras ele reutilizou suas musícas antigas de um outro jogo o lotus) (Outra Curiosidade:Top Gear Sô é popular em países da america latina e enclui o brasil)"
    document.getElementById("subtitle").innerHTML = "O Classíco Super Nintendo Entertraiment System(SNES) lançado em 21 de novembro de 1990 no japão e 23 de agosto de 1991 no estados unidos e em 30 de agosto de 1993 no brasil.Teve jogos incríveis e classícos e icônicos na sua epoca, então aqui está uma lista de 5 jogos top do Super Nintendo!"
    document.getElementById("smw-opiniao").innerHTML = "Super Mario World (1990): O Super Nintendo não seria nada sem esse jogo incrível! Divertido e legal achar os segredos alem das fases ficarem mais difíceis enquanto você avança!(Fato Curioso:A musíca do nível muda quando você monta no yoshi)"
    document.getElementById("fzero-op").innerHTML = "F zero (1990): Um dos primeiros jogos do Super Nintendo junto com mario world jogo incrível e um pouco desafiador! Um jogo futurístico (Fato Curioso:O SNES Tinha um poder que podia dar efeitos 3d e F-Zero usou que nem topgear)"
    document.getElementById("nome").innerHTML = "Super Nintendo Entertraiment System"
    document.getElementById("snes-curio").innerHTML = "Curiosidade Do Super Nintendo: Antigamente na construção do Super Nintendo a nintendo tinha feito um acordo com a sony para criar um leitor de CD-ROM para o Super Nintendo,o projeto se chamava PlayStation,ele foi cancelado pois a nintendo contrubui e negociou com a philips,rival da sony, que fez o philips CDI que foi um fracasso comercial,apos a sony descubrir ela cancelou o acordo"
    document.getElementById("snes-Junior").src = "src/images/SNES/snes-Junior.png"
    document.getElementById("junior-tx").innerHTML = "Super Nintendo Jr.(1997)"
    }

    }