const linhas = document.getElementsByClassName("linha-filme")
console.log(linhas)

const filmes = [

{nome:"porki's 2", ano: 1983, assistido: true, nota: 3},
{nome:"corra que a policia vem ai 1/2", ano: 1991, assistido: true, nota: 5},
{nome:"universidade monstro", ano:  2013, assistido: true, nota: 4}        
]

// console.log(linhas[0].children)
// console.log(linhas[1].children)
// console.log(linhas[2].children)
//const vetor = [1,2,3,4,5,6,7,8,9,10]
for(let i = 0; i <=2; i++){
    
    const celulas = linhas[i].children
    celulas[0].textContent = filmes[i].nome
    celulas[1].textContent = filmes[i].ano
    celulas[2].textContent = filmes[i].assistido
    if(! filmes[i].assistido){
        celulas[2].style.backgroundColor = "red"
    }
    if( filmes[i].assistido){
        celulas[2].style.backgroundColor = "green"
    }
    const img = document.createElement("img")
    img.src = `images/star-rating-${filmes[i].nota}.png`
    celulas[03].appendChild(img)
    //for(let e = 0; e <= 3; e++){
        // celulas[e].textContent = `coluna ${e}`
        // const IMG = document.createElement("img")
        // IMG.src = `images/star-ratig-${e+1}.png`
        // celulas[e].appendChild(IMG)
        
    
}

