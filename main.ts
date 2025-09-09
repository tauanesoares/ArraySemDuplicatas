import readlinesync  = require('readline-sync');
import { ArraySimples } from './ArraySimples';

export function main() {
    const entrada = readlinesync.question(
  "Digite os valores separados por virgula: "
);

// transforma a string em array (mantém como string para ser flexível)
const valores = entrada.split(",").map((v) => v.trim());

// Cria instância da classe
const array = new ArraySimples<string>(valores);

// Exibe resultado sem duplicados
console.log("Valores únicos:", array.removeDuplicados());
}

main();