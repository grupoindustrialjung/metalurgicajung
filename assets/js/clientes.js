// Faixa de clientes: logos com nome em texto quando a imagem não existe.
const CLIENTES = [
  { nome: "Manos Implementos", img: "assets/logos/manos.png", escuro: true },
  { nome: "Suzano S.A.", img: "assets/logos/suzano.png" },
  { nome: "Trombini", img: "assets/logos/trombini.png" },
  { nome: "Zanella", img: "assets/logos/zanella.png" },
  { nome: "Thor Máquinas e Montagens", img: "assets/logos/thor-maquinas.png", escuro: true },
  { nome: "Grupo Fancio", img: "assets/logos/grupo-fancio.png" },
  { nome: "In Brasil", img: "assets/logos/in-brasil.png" },
  { nome: "Âncora Siderúrgica", img: "assets/logos/ancora.png" },
  { nome: "Trend Movelaria", img: "assets/logos/trend-movelaria.png" },
  { nome: "Silo Fertil", img: "assets/logos/silo-fertil.png" },
  { nome: "Monte Carlo Motorhomes", img: "assets/logos/monte-carlo.png" },
  { nome: "Polinutri", img: "assets/logos/polinutri.png" },
  { nome: "Nutrepampa", img: "assets/logos/nutrepampa.png" }
];
(function () {
  const track = document.getElementById("clientesTrack");
  if (!track) return;
  const item = (c) => {
    const d = document.createElement("div");
    d.className = "cliente" + (c.escuro ? " escuro" : "");
    const img = document.createElement("img");
    img.src = c.img; img.alt = c.nome; img.loading = "lazy";
    img.onerror = () => { d.innerHTML = ""; const s = document.createElement("span"); s.textContent = c.nome; d.appendChild(s); };
    d.appendChild(img);
    return d;
  };
  // lista duplicada para o giro contínuo
  [...CLIENTES, ...CLIENTES].forEach((c) => track.appendChild(item(c)));
})();
