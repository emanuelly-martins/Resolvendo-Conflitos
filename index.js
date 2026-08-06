let filmes = ['Homem-Aranha', 'Pantera Negra', 'Vingadores Ultimato', 'Odisseia'];

console.log(`Filme 1: ${filmes[0]}`);
console.log(`Filme 2: ${filmes[1]}`);
console.log(`Filme 2: ${filmes[2]}`);
console.log(`Filme 2: ${filmes[3]}`);

filmes.pop();
console.table(filmes);

filmes.push("A princesa e o sapo");
console.table(filmes);
