function abrirSecao(idSecao) {
  document.getElementById('menu-principal').classList.add('oculto');

  const secoes = document.querySelectorAll('.conteudo-secao');
  secoes.forEach(secao => secao.classList.add('oculto'));

  document.getElementById(idSecao).classList.remove('oculto');
}

function voltarInicio() {
  const secoes = document.querySelectorAll('.conteudo-secao');
  secoes.forEach(secao => secao.classList.add('oculto'));

  document.getElementById('menu-principal').classList.remove('oculto');
}