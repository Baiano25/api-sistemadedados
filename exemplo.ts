class Jogador {

  private id: number;
  private tipo: string;
  public nome: string;
  private nivel: number;
  private vida: number;
  private sanidade: number;
  private notas: number[];

  constructor(
    id: number,
    nome: string,
    nivel: number,
    vida: number,
    sanidade: number,
    tipo: string,
    notas: number[]
  ) {

    this.id = id;
    this.nome = nome;
    this.nivel = nivel;
    this.vida = vida;
    this.sanidade = sanidade;
    this.tipo = tipo;
    this.notas = notas;
  }

  public calcularMedia(): number {

    const soma = this.notas.reduce(
      (total, numero) => total + numero,
      0
    );

    return soma / this.notas.length;
  }
}

// ======================
// OBJETOS
// ======================

const jogador1 = new Jogador(
  1,
  "Cesar",
  68,
  56,
  50,
  "especialista",
  [8, 7, 10]
);

const jogador2 = new Jogador(
  2,
  "Arthur",
  91,
  65,
  50,
  "especialista",
  [10, 10, 9]
);

const jogador3 = new Jogador(
  3,
  "Joui",
  107,
  62,
  52,
  "combatente",
  [5, 6, 4]
);

// ======================
// TESTE
// ======================

console.log(jogador1.nome);
console.log(jogador1.calcularMedia());

console.log(jogador2.nome);
console.log(jogador2.calcularMedia());

console.log(jogador3.nome);
console.log(jogador3.calcularMedia());