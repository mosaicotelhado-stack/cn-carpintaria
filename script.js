/* =========================================================
   CN EMPREENDIMENTOS — SCRIPT PRINCIPAL
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("modal-foto");
  const modalImg = document.getElementById("modal-img");
  const modalLegenda = document.getElementById("modal-legenda");
  const btnFechar = document.getElementById("modal-fechar");

  if (!modal || !modalImg || !modalLegenda || !btnFechar) return;

  const itensGaleria = document.querySelectorAll(".item-galeria");

  itensGaleria.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const legenda = item.querySelector(".legenda-foto");
      if (!img) return;

      const caminhoImagem = img.getAttribute("src") || img.src;
      modalImg.setAttribute("src", caminhoImagem);
      modalImg.alt = img.alt || "Foto do projeto";
      modalLegenda.textContent = legenda ? legenda.textContent.trim() : (img.alt || "");
      modal.classList.add("aberto");
    });
  });

  const fecharModal = () => {
    modal.classList.remove("aberto");
    modalImg.setAttribute("src", "");
  };

  btnFechar.addEventListener("click", fecharModal);

  modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
      fecharModal();
    }
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && modal.classList.contains("aberto")) {
      fecharModal();
    }
  });
});