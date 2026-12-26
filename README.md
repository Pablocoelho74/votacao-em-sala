# Votação em sala

Sistema de votação em sala de aula para demonstração de recursos HTML, CSS e JavaScript. A turma lê um QR code, vota pelo celular, e o resultado aparece no telão.

[Abrir o painel no Colab](https://colab.research.google.com/github/Pablocoelho74/votacao-em-sala/blob/master/votacao.ipynb)

## Pastas

- **`aula-01`**: a página da Aula 1, com pouco estilo de propósito. É a pasta para ler e mudar.
- **`pronto`**: o JavaScript que envia os votos. Já vem pronto.
- **`votacao.ipynb`**: o painel que abre no Colab.

## Como funciona

| Parte | Onde fica | O que faz |
|---|---|---|
| Página de votação | GitHub Pages | HTML, CSS e JavaScript que abrem no celular |
| Caixa de votos | Google Forms e Planilhas | Recebe e guarda cada voto |
| Painel | Google Colab | Mostra o QR code, conta os votos e desenha o resultado |

O site não pede nome nem e-mail. Cada celular recebe um número sorteado, para contar só o último voto de cada um. É uma votação de aula: quem limpar o navegador consegue votar de novo.

## Como colocar no ar (uma vez só)

### 1. Publique o site

1. No repositório, abra **Settings** e depois **Pages**.
2. Em **Source**, escolha **Deploy from a branch**. Em **Branch**, escolha **master** e **/ (root)**. Clique em **Save**.
3. Espere um ou dois minutos e abra `https://SEU-USUARIO.github.io/votacao-em-sala/aula-01/`. A página deve aparecer em modo de teste.

### 2. Crie a caixa de votos

1. Crie um formulário em [forms.new](https://forms.new) com o nome **Votação em sala**.
2. Crie quatro perguntas do tipo **Resposta curta**, com estes títulos, em minúsculas e sem acento: `sessao`, `pergunta`, `voto`, `aparelho`.
3. Nas configurações, deixe desligados a coleta de e-mails e o limite de uma resposta por pessoa. Os dois exigem login.
4. Clique em **Publicar** e permita respostas de qualquer pessoa com o link.
5. Na aba **Respostas**, crie a planilha com o nome **Votação em sala (respostas)**. Não compartilhe essa planilha. Se ela ficar com outro nome, cole o endereço dela no campo `planilha` do painel.

### 3. Ligue o site à caixa de votos

1. No menu de três pontos do formulário, escolha a opção de link preenchido.
2. Preencha cada campo com o próprio nome: `sessao` no campo sessao, `pergunta` no campo pergunta, e assim por diante. Gere e copie o link.
3. No [painel do Colab](https://colab.research.google.com/github/Pablocoelho74/votacao-em-sala/blob/master/votacao.ipynb), vá até "Só na primeira vez", cole o link e rode a célula.
4. No GitHub, abra o `pronto/config.js`, clique no lápis, troque tudo pelo texto que a célula mostrou e salve com **Commit changes**.

### 4. Teste

Rode as células 1 e 2 do painel com a turma `teste` e vote pelo celular, usando os dados móveis. O número de votos deve subir em alguns segundos.

## Na aula

1. Antes de a turma chegar, rode a célula 1 e escolha a turma. O Google pede a sua autorização para ler a planilha.
2. Em cada pergunta, escolha o número e rode a célula 2. A turma lê o QR code uma vez e depois troca de pergunta pelos botões no pé da página.
3. Comente os votos e rode a célula 3 para mostrar a resposta certa.

Para mudar as perguntas, edite o `aula-01/perguntas.js`. O site leva um ou dois minutos para atualizar; depois, rode a célula 1 de novo.

## Desafio para os mais ousados

Ponha a turma para votar em um site seu. Você precisa de uma conta no GitHub e uma no Google.

1. **Essencial:** clique em **Fork** para fazer a sua cópia e publique o site (parte 1 acima). Na pasta `aula-01`, escreva uma pergunta sua no `perguntas.js`, com quatro opções. No `estilo.css`, dê uma cor ao título e outra ao fundo da página, como na Aula 1.
2. **Completo:** crie a sua caixa de votos (partes 2 e 3). Para abrir o seu painel, troque `Pablocoelho74` pelo seu usuário no endereço do Colab e também nas células. Consiga cinco votos.
3. **Ousado:** mude a aparência dos botões e confira se continuam fáceis de ler e de tocar no celular. Depois explique, com as suas palavras, o que faz cada linha do `index.html`.

Seu repositório é público. Não escreva nele telefone, matrícula nem dados de outras pessoas.
