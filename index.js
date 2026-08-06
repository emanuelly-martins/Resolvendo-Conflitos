let filmes = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];

console.log(`Filme 1: ${filmes[0]}`);
console.log(`Filme 2: ${filmes[1]}`);
console.log(`Filme 2: ${filmes[2]}`);
console.log(`Filme 2: ${filmes[3]}`);
//desenvolvedor B
//desenvolvimento1
filmes.pop();
console.table(filmes);

//desenvolvedor B
//desenvolvimento2
filmes.push("A princesa e o sapo");
console.table(filmes);

//desenvolvedor B
//desenvolvimento 3
let filmesM = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
let novoArray = filmesM.filter((filmeM) => filmeM.length > 2);
console.table(novoArray);



//desenvolvedor B
//desenvolvimento 4
let filmes2 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
filmes2.reverse();
console.table(filmes2);

//desenvolvimento C
//desenvolvimento 3
let cinema = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
for (let cinema of cinema) {
    console.log(cinema);
}

//
