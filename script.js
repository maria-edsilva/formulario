
const firebaseConfig = {
  apiKey: "AIzaSyByO9Evs3lw8LchzMOF3eh0GUlJdTDRFWQ",
  authDomain: "crud05-05.firebaseapp.com",
  projectId: "crud05-05",
  storageBucket: "crud05-05.firebasestorage.app",
  messagingSenderId: "222334198017",
  appId: "1:222334198017:web:0db68df70903496219fb00",
  measurementId: "G-1THZJ9PRJK"
};
const form = document.getElementById("form");
const lista = document.getElementById("lista");
const mediaTexto = document.getElementById("media");

let grafico = null;

function getAlunos() {
  return JSON.parse(localStorage.getItem("alunos")) || [];
}

function setAlunos(alunos) {
  localStorage.setItem("alunos", JSON.stringify(alunos));
}

function lerImagem(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nomeInput = document.getElementById("nome");
  const turmaInput = document.getElementById("turma");
  const tempoInput = document.getElementById("tempo");
  const fotoInput = document.getElementById("foto");

  const nome = nomeInput.value;
  const turma = turmaInput.value;
  const tempo = Number(tempoInput.value);
  const arquivo = fotoInput.files[0];

  let foto = arquivo ? await lerImagem(arquivo) : "";

  const alunos = getAlunos();

  alunos.push({
    id: Date.now(),
    nome,
    turma,
    tempo,
    foto
  });

  setAlunos(alunos);
  form.reset();
  carregarDados();
});

function carregarDados() {
  lista.innerHTML = "";
  const alunos = getAlunos();

  let dados = {};
  let tempos = [];
  let menorTempo = Infinity;

  alunos.forEach((aluno) => {
    tempos.push(aluno.tempo);

    if (aluno.tempo < menorTempo) {
      menorTempo = aluno.tempo;
    }

    dados[aluno.nome] = aluno.tempo;

    const li = document.createElement("li");

    li.innerHTML = `
      <img src="${aluno.foto || 'https://via.placeholder.com/40'}">
      ${aluno.nome} - ${aluno.turma} - ${aluno.tempo} min
      <button onclick="excluir(${aluno.id})">Excluir</button>
      <button onclick="editar(${aluno.id})">Editar</button>
    `;

    lista.appendChild(li);
  });

  let media = tempos.length
    ? tempos.reduce((a, b) => a + b, 0) / tempos.length
    : 0;

  mediaTexto.innerText = "Média: " + media.toFixed(2) + " min";

  gerarGrafico(dados, menorTempo);
}

window.excluir = (id) => {
  let alunos = getAlunos().filter(a => a.id !== id);
  setAlunos(alunos);
  carregarDados();
};

window.editar = (id) => {
  let alunos = getAlunos();
  const aluno = alunos.find(a => a.id === id);
  
  if (aluno) {
    const novoNome = prompt("Nome:", aluno.nome);
    const novaTurma = prompt("Turma:", aluno.turma);
    const novoTempo = Number(prompt("Tempo:", aluno.tempo));
    
    if (novoNome) aluno.nome = novoNome;
    if (novaTurma) aluno.turma = novaTurma;
    if (!isNaN(novoTempo)) aluno.tempo = novoTempo;
    
    setAlunos(alunos);
    carregarDados();
  }
};

function gerarGrafico(dados, menorTempo) {
  const ctx = document.getElementById("grafico");

  if (grafico) grafico.destroy();

  const nomes = Object.keys(dados);
  const valores = Object.values(dados);

  grafico = new Chart(ctx, {
    type: "bar",
    data: {
      labels: nomes,
      datasets: [{
        label: "Tempo (minutos)",
        data: valores,
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Minutos'
          }
        },
        x: {
          title: {
            display: true,
            text: 'Alunos'
          }
        }
      }
    }
  });
}

carregarDados();