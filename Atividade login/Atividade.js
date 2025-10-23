const listaDeAfazeres = [
    "Comprar pão",
    "Estudar JavaScript",
    "Lavar louça"
];

console.log("Lista de afazeres:", listaDeAfazeres);

console.log("Primeiro item:", listaDeAfazeres[0]);
console.log("Quantidade total de itens:", listaDeAfazeres.length);

listaDeAfazeres.push("Fazer exercícios");

console.log("Lista após adicionar um item:", listaDeAfazeres);

const afazerRemovidoFinal = listaDeAfazeres.pop();
console.log("Afazer removido do final:", afazerRemovidoFinal);

const afazerRemovidoInicio = listaDeAfazeres.shift();
console.log("Afazer removido do início:", afazerRemovidoInicio);

console.log("Lista final:", listaDeAfazeres);
