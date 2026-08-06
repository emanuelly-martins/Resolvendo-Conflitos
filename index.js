// controle de filmes
let filmes = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];

console.log(`Filme 1: ${filmes[0]}`);
console.log(`Filme 2: ${filmes[1]}`);
console.log(`Filme 2: ${filmes[2]}`);
console.log(`Filme 2: ${filmes[3]}`);

// desenvolvedor A
// desenvolvimento 1
let filmes1 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
filmes1.shift();
console.table(filmes1);

// desenvolvimento 2
let filmes2 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
filmes2.unshift("Os farofeiros");
console.table(filmes2);

// desenvolvimento 3
let filmes3 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
let filmeEncontrado = filmes3.find (filme => filme === "Pantera Negra");
console.log(filmeEncontrado);

// desenvolvimento 4
let filmes4 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
filmes4.sort();
console.table(filmes4);

// desenvolvedor C
// desenvolvimento 1
let filmes5 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
console.log(filmes5.length);

// desenvolvimento 2
let filmes6 = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];
let filmeMap = filmes6.map((filme) => filme.toUpperCase());
console.table(filmes6);
