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

// desenvolvedor C
// desenvolvimento 1
let filmes05 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
console.log(filmes5.length);

// desenvolvimento 2
let filmes06 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
let filmeMap = filmes06.map((filme) => filme.toUpperCase());
console.table(filmes06);

// desenvolvimento 4
let filmes07 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
if (filmes07 >= 5) {
    console.log("O array possui quantidade suficiente de registros.");
} else {
    console.log("O array possui quantidade insuficiente de registros.");
}
