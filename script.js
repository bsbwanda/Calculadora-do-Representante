let materiais = JSON.parse(localStorage.getItem("materiais")) || [];
let custoMateriais = 0, custoMaoDeObra = 0, extras = 0, custoTotal = 0, precoVenda = 0;

let ctx = document.getElementById("grafico").getContext("2d");
let grafico = new Chart(ctx, {
  type: "pie",
  data: {
    labels: ["Materiais", "Mão de Obra", "Extras"],
    datasets: [{
      data: [0, 0, 0],
      backgroundColor: ["#e74c3c", "#3498db", "#2ecc71"]
    }]
  }
});

function atualizarTabela() {
  const tabela = document.getElementById("listaMateriais");
  tabela.innerHTML = "";
  custoMateriais = materiais.reduce((acc, m) => acc + m.total, 0);

  materiais.forEach(m => {
    const linha = tabela.insertRow();
    linha.insertCell(0).innerText = m.nome;
    linha.insertCell(1).innerText = m.qtd;
    linha.insertCell(2).innerText = m.precoUnit.toFixed(2);
    linha.insertCell(3).innerText = m.total.toFixed(2);
  });
}

function adicionarMaterial() {
  const nome = document.getElementById("material").value;
  const qtd = parseFloat(document.getElementById("quantidade").value);
  const precoUnit = parseFloat(document.getElementById("precoUnitario").value);

  if (!nome || isNaN(qtd) || isNaN(precoUnit)) {
    alert("Preencha todos os campos de material!");
    return;
  }

  const total = qtd * precoUnit;
  materiais.push({ nome, qtd, precoUnit, total });
  localStorage.setItem("materiais", JSON.stringify(materiais));

  atualizarTabela();

  document.getElementById("material").value = "";
  document.getElementById("quantidade").value = "";
  document.getElementById("precoUnitario").value = "";
}

function calcular() {
  const horas = parseFloat(document.getElementById("horas").value) || 0;
  const valorHora = parseFloat(document.getElementById("valorHora").value) || 0;
  extras = parseFloat(document.getElementById("extras").value) || 0;
  const lucro = parseFloat(document.getElementById("lucro").value) || 0;

  custoMateriais = materiais.reduce((acc, m) => acc + m.total, 0);
  custoMaoDeObra = horas * valorHora;
  custoTotal = custoMateriais + custoMaoDeObra + extras;
  precoVenda = custoTotal * (1 + lucro / 100);

  document.getElementById("resultado").innerText =
    `Custo Total: R$ ${custoTotal.toFixed(2)} | Preço de Venda Sugerido: R$ ${precoVenda.toFixed(2)}`;

  grafico.data.datasets[0].data = [custoMateriais, custoMaoDeObra, extras];
  grafico.update();
}

function exportarExcel() {
  let dados = [["Material", "Quantidade", "Preço Unitário", "Total"]];
  materiais.forEach(m => {
    dados.push([m.nome, m.qtd, m.precoUnit.toFixed(2), m.total.toFixed(2)]);
  });

  dados.push([]);
  dados.push(["Custo Materiais", custoMateriais.toFixed(2)]);
  dados.push(["Custo Mão de Obra", custoMaoDeObra.toFixed(2)]);
  dados.push(["Custos Extras", extras.toFixed(2)]);
  dados.push(["Custo Total", custoTotal.toFixed(2)]);
  dados.push(["Preço de Venda Sugerido", precoVenda.toFixed(2