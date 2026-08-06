// controle de filmes
let filmes = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];

console.log(`Filme 1: ${filmes[0]}`);
console.log(`Filme 2: ${filmes[1]}`);
console.log(`Filme 2: ${filmes[2]}`);
console.log(`Filme 2: ${filmes[3]}`);

// desenvolvedor A
// desenvolvimento 1
let filmes01 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
filmes01.shift();
console.table(filmes01);

// desenvolvimento 2
let filmes02 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
filmes02.unshift("Os farofeiros");
console.table(filmes02);

// desenvolvimento 3
let filmes03 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
let filmeEncontrado = filmes03.find (filme => filme === "Pantera Negra");
console.log(filmeEncontrado);

// desenvolvimento 4
let filmes04 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
filmes04.sort();
console.table(filmes04);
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


// desenvolvedor C
// desenvolvimento 1
let filmes05 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
console.log(filmes5.length);

// desenvolvimento 2
let filmes06 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
let filmeMap = filmes06.map((filme) => filme.toUpperCase());
console.table(filmes06);

//desenvolvimento 3
let cinema = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
for (let cinema of cinema) {
    console.log(cinema);
}

// desenvolvimento 4
let filmes07 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
if (filmes07 >= 5) {
    console.log("O array possui quantidade suficiente de registros.");
} else {
    console.log("O array possui quantidade insuficiente de registros.");
}
