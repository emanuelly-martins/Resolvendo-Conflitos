let filmes = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];

console.log(`Filme 1: ${filmes[0]}`);
console.log(`Filme 2: ${filmes[1]}`);
console.log(`Filme 2: ${filmes[2]}`);
console.log(`Filme 2: ${filmes[3]}`);

filmes.shift();
console.table(filmes);

filmes.unshift("Os farofeiros");
console.table(filmes);

