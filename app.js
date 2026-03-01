const form = document.getElementById('calc-form');

const fields = {
  gastoCombustivel: document.getElementById('gastoCombustivel'),
  reservaCarro: document.getElementById('reservaCarro'),
  manutencao: document.getElementById('manutencao'),
  imprevistos: document.getElementById('imprevistos'),
  quitacao: document.getElementById('quitacao'),
  lucro: document.getElementById('lucro'),
  ajudante: document.getElementById('ajudante'),
  voce: document.getElementById('voce'),
  obs: document.getElementById('obs'),
};

const resultado = document.getElementById('resultado');

function formatBRL(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const km = Number(document.getElementById('km').value);
  const consumo = Number(document.getElementById('consumo').value);
  const preco = Number(document.getElementById('preco').value);
  const ganho = Number(document.getElementById('ganho').value);

  if (km < 0 || consumo <= 0 || preco < 0) {
    fields.obs.textContent = 'Preencha os valores com números válidos.';
    resultado.classList.remove('hidden');
    return;
  }

  const litrosConsumidos = km / consumo;
  const gastoCombustivel = litrosConsumidos * preco;

  const manutencao = km * 0.35;
  const imprevistos = km * 0.25;
  const quitacao = km * 0.1;
  const reservaCarro = manutencao + imprevistos + quitacao;

  const lucro = ganho - gastoCombustivel - reservaCarro;
  const ajudante = lucro * 0.9;
  const voce = lucro * 0.1;

  fields.gastoCombustivel.textContent = formatBRL(gastoCombustivel);
  fields.manutencao.textContent = formatBRL(manutencao);
  fields.imprevistos.textContent = formatBRL(imprevistos);
  fields.quitacao.textContent = formatBRL(quitacao);
  fields.reservaCarro.textContent = formatBRL(reservaCarro);
  fields.lucro.textContent = formatBRL(lucro);
  fields.ajudante.textContent = formatBRL(ajudante);
  fields.voce.textContent = formatBRL(voce);

  fields.obs.textContent =
    lucro < 0
      ? 'Atenção: o resultado ficou negativo. Revise os valores da corrida.'
      : '';

  resultado.classList.remove('hidden');
});
