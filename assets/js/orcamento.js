// Formulário de orçamento: monta a mensagem e abre o WhatsApp da Jung.
(function () {
  const form = document.getElementById("orcForm");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const linha = form.dataset.linha || "Equipamentos";
    const get = (n) => (form.elements[n] ? form.elements[n].value.trim() : "");
    const partes = [
      "Olá! Vim pelo site da Jung e quero um orçamento.",
      "Linha: " + linha,
      get("nome") && "Nome: " + get("nome"),
      get("empresa") && "Empresa: " + get("empresa"),
      get("cidade") && "Cidade/UF: " + get("cidade"),
      get("detalhe") && "Detalhes: " + get("detalhe")
    ].filter(Boolean);
    const url = "https://wa.me/5549999074792?text=" + encodeURIComponent(partes.join("\n"));
    window.open(url, "_blank");
  });
})();
