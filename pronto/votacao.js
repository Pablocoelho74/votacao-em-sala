// O JavaScript da votação. Ele já vem pronto: leia os comentários para entender.

const LETRAS = ["A", "B", "C", "D", "E"];

// 1. Lê o endereço. Exemplo: .../?s=2027-02-10-noite&p=2
const endereco = new URLSearchParams(location.search);
const sessao = endereco.get("s") || "teste";
let atual = Number(endereco.get("p")) || 1;
if (!PERGUNTAS[atual - 1]) atual = 1;

// 2. Os votos só são guardados no site do dono do formulário.
//    Em uma cópia ou no seu computador, o site roda em modo de teste.
const guardaVotos = CONFIG.formulario !== "" && location.hostname === CONFIG.dono;

// 3. Dá um número sorteado ao aparelho. Não identifica a pessoa:
//    serve para contar só o último voto de cada celular.
const memoria = {
  ler(chave) {
    try { return localStorage.getItem(chave); } catch { return null; }
  },
  guardar(chave, valor) {
    try { localStorage.setItem(chave, valor); } catch { /* navegação privada */ }
  }
};
let aparelho = memoria.ler("aparelho");
if (!aparelho) {
  aparelho = Math.random().toString(36).slice(2, 12);
  memoria.guardar("aparelho", aparelho);
}

const aviso = document.getElementById("aviso");
const votos = {};   // o que este celular já votou: { 1: "C", 2: "A" }

// 4. Desenha a pergunta e um botão para cada opção.
function mostrarPergunta() {
  const item = PERGUNTAS[atual - 1];
  document.getElementById("numero").textContent =
    "Pergunta " + atual + " de " + PERGUNTAS.length;
  document.getElementById("pergunta").textContent = item.pergunta;

  const formulario = document.getElementById("opcoes");
  formulario.innerHTML = "";
  item.opcoes.forEach(function (texto, i) {
    const botao = document.createElement("button");
    botao.className = "opcao";
    botao.value = LETRAS[i];

    const letra = document.createElement("span");
    letra.className = "letra";
    letra.textContent = LETRAS[i] + ") ";
    const frase = document.createElement("span");
    frase.textContent = texto;

    botao.append(letra, frase);
    formulario.append(botao);
  });
  marcarEscolha();
  aviso.textContent = votos[atual]
    ? "Você votou em " + votos[atual] + ". Para mudar, toque em outra opção."
    : "";
  mostrarMenu();
}

function marcarEscolha() {
  document.querySelectorAll(".opcao").forEach(function (botao) {
    const escolhida = botao.value === votos[atual];
    botao.classList.toggle("escolhida", escolhida);
    botao.setAttribute("aria-pressed", escolhida);
  });
}

function mostrarMenu() {
  const menu = document.getElementById("perguntas");
  menu.innerHTML = "";
  PERGUNTAS.forEach(function (_, i) {
    const botao = document.createElement("button");
    botao.textContent = i + 1;
    botao.setAttribute("aria-label", "Pergunta " + (i + 1));
    botao.setAttribute("aria-current", i + 1 === atual);
    botao.addEventListener("click", function () {
      atual = i + 1;
      mostrarPergunta();
    });
    menu.append(botao);
  });
}

// 5. Quando alguém toca em uma opção, envia o voto.
document.getElementById("opcoes").addEventListener("submit", async function (evento) {
  evento.preventDefault();               // não recarrega a página
  const voto = evento.submitter.value;   // a letra do botão tocado
  const pergunta = atual;
  const anterior = votos[pergunta];

  votos[pergunta] = voto;
  marcarEscolha();

  if (!guardaVotos) {
    aviso.textContent = "Modo de teste: você tocou em " + voto + ", mas o voto não foi guardado.";
    return;
  }

  aviso.textContent = "Enviando…";
  const dados = new URLSearchParams();
  dados.set(CONFIG.campos.sessao, sessao);
  dados.set(CONFIG.campos.pergunta, pergunta);
  dados.set(CONFIG.campos.voto, voto);
  dados.set(CONFIG.campos.aparelho, aparelho);

  let mensagem;
  try {
    // "no-cors": o Google recebe o voto, mas não deixa a página ler a resposta.
    // Por isso, quem confirma o total é o telão.
    await fetch(CONFIG.formulario, { method: "POST", mode: "no-cors", body: dados });
    mensagem = "Voto em " + voto + " enviado. Para mudar, toque em outra opção.";
  } catch {
    votos[pergunta] = anterior;
    mensagem = "Sem conexão: o voto não saiu. Toque na opção de novo.";
  }
  if (pergunta === atual) {
    marcarEscolha();
    aviso.textContent = mensagem;
  }
});

mostrarPergunta();
