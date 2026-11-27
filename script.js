var atividades = [
  { titulo: "Show de abertura: Banda Correnteza", categoria: "Música", dia: "Sexta, 20h", vagas: 5 },
  { titulo: "Oficina de Fotografia com Celular", categoria: "Oficina", dia: "Sábado, 9h", vagas: 3 },
  { titulo: "Palestra: Primeiros passos em programação", categoria: "Palestra", dia: "Sábado, 14h", vagas: 4 },
  { titulo: "Oficina de Robótica com Arduino", categoria: "Oficina", dia: "Domingo, 10h", vagas: 2 },
  { titulo: "Sarau na Lagoa", categoria: "Música", dia: "Domingo, 17h", vagas: 6 },
  { titulo: "Palestra: Segurança digital", categoria: "Palestra", dia: "Domingo, 15h", vagas: 4 }
];
var inscritos = [];
var soComVagas = false;

function contarVagas(pos) {
  var usadas = 0;
  for (var i = 0; i < inscritos.length; i++) {
    if (inscritos[i].atividade == pos) {
      usadas++;
    }
  }
  return atividades[pos].vagas - usadas;
}

function criarCard(a, pos) {
  var vagas = contarVagas(pos);
  var html = '<div class="col-12 col-md-6 col-lg-4"><div class="card-evento">';
  html += '<small>' + a.categoria + ' - ' + a.dia + '</small>';
  html += '<h5>' + a.titulo + '</h5>';
  if (vagas == 0) {
    html += '<p><b>Esgotado</b></p>';
    html += '<button class="btn btn-secondary btn-sm" disabled>Sem vagas</button>';
  } else {
    html += '<p><b>' + vagas + ' vagas restantes</b></p>';
    html += '<button class="btn btn-primary btn-sm" onclick="abrirInscricao(' + pos + ')">Inscrever-se</button>';
  }
  html += '</div></div>';
  return html;
}

function mostrarCards() {
  var busca = document.getElementById("busca").value.toLowerCase();
  var categoria = document.getElementById("filtroCategoria").value;
  var html = "";
  var total = 0;
  for (var i = 0; i < atividades.length; i++) {
    var a = atividades[i];
    var combinaBusca = a.titulo.toLowerCase().indexOf(busca) != -1;
    var combinaCategoria = categoria == "Todas" || a.categoria == categoria;
    var combinaVagas = !soComVagas || contarVagas(i) > 0;
    if (combinaBusca && combinaCategoria && combinaVagas) {
      html += criarCard(a, i);
      total++;
    }
  }
  document.getElementById("cards").innerHTML = html;
  document.getElementById("totalAtividades").innerHTML = total;
  document.getElementById("vazio").hidden = total > 0;
}

function mostrarSelect() {
  var html = '<option value="">Selecione...</option>';
  for (var i = 0; i < atividades.length; i++) {
    html += '<option value="' + i + '">' + atividades[i].titulo + '</option>';
  }
  document.getElementById("atividade").innerHTML = html;
}

function mostrarLista() {
  var html = "";
  for (var i = 0; i < inscritos.length; i++) {
    var p = inscritos[i];
    html += "<tr><td>" + p.nome + "</td><td>" + p.email + "</td>";
    html += "<td>" + atividades[p.atividade].titulo + "</td>";
    html += '<td><button class="btn btn-danger btn-sm" onclick="remover(' + i + ')">Cancelar</button></td></tr>';
  }
  document.getElementById("lista").innerHTML = html;
  document.getElementById("totalInscritos").innerHTML = inscritos.length;
  document.getElementById("contadorMenu").innerHTML = inscritos.length;
  document.getElementById("listaVazia").hidden = inscritos.length > 0;
}

function mostrarFeedback(texto, erro) {
  var caixa = document.getElementById("feedback");
  caixa.innerHTML = texto;
  caixa.className = erro ? "alert alert-danger" : "alert alert-success";
  caixa.hidden = false;
}

function alternarVagas() {
  soComVagas = !soComVagas;
  document.getElementById("filtroVagas").className = soComVagas ? "btn btn-primary w-100" : "btn btn-outline-primary w-100";
  mostrarCards();
}

function abrirInscricao(pos) {
  document.getElementById("atividade").value = pos;
  bootstrap.Modal.getOrCreateInstance(document.getElementById("modalInscricao")).show();
}

function remover(pos) {
  inscritos.splice(pos, 1);
  mostrarFeedback("Inscrição cancelada.", false);
  mostrarCards();
  mostrarLista();
}

document.getElementById("busca").oninput = mostrarCards;
document.getElementById("filtroCategoria").onchange = mostrarCards;
document.getElementById("filtroVagas").onclick = alternarVagas;

var formulario = document.getElementById("formulario");

formulario.onsubmit = function (evento) {
  evento.preventDefault();
  var nome = document.getElementById("nome").value.trim();
  var email = document.getElementById("email").value.trim();
  var telefone = document.getElementById("telefone").value.trim();
  var atividade = document.getElementById("atividade").value;

  formulario.classList.add("was-validated");
  if (!formulario.checkValidity()) {
    return;
  }
  if (contarVagas(atividade) <= 0) {
    mostrarFeedback("Essa atividade está esgotada.", true);
    return;
  }
  for (var i = 0; i < inscritos.length; i++) {
    if (inscritos[i].email == email && inscritos[i].atividade == atividade) {
      mostrarFeedback("Esse e-mail já está inscrito nessa atividade.", true);
      return;
    }
  }

  inscritos.push({ nome: nome, email: email, telefone: telefone, atividade: atividade });
  formulario.reset();
  formulario.classList.remove("was-validated");
  bootstrap.Modal.getOrCreateInstance(document.getElementById("modalInscricao")).hide();
  mostrarFeedback("Inscrição realizada com sucesso!", false);
  mostrarCards();
  mostrarLista();
};

mostrarSelect();
mostrarCards();
mostrarLista();
