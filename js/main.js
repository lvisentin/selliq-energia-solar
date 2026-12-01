/* =========================================================
   Selliq Energia Solar — scripts
   WHATSAPP: troque o número aqui (DDI + DDD + número, só dígitos).
   ========================================================= */
const WHATSAPP = "5511936233250";

/* Monta o link de cada botão com a mensagem do atributo data-wa */
document.querySelectorAll("[data-wa]").forEach((link) => {
  const msg = encodeURIComponent(link.dataset.wa);
  link.href = `https://wa.me/${WHATSAPP}?text=${msg}`;
});

/* Menu do celular */
const menu = document.getElementById("menu");
const menuBotao = document.getElementById("menu-botao");

function fecharMenu() {
  menu.classList.remove("aberto");
  menuBotao.setAttribute("aria-expanded", "false");
  menuBotao.setAttribute("aria-label", "Abrir menu");
}

menuBotao.addEventListener("click", () => {
  const abrir = !menu.classList.contains("aberto");
  menu.classList.toggle("aberto", abrir);
  menuBotao.setAttribute("aria-expanded", String(abrir));
  menuBotao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
});
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", fecharMenu));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharMenu(); });

/* Borda no topo ao rolar */
const topo = document.getElementById("topo");
const marcarTopo = () => topo.classList.toggle("rolou", window.scrollY > 8);
window.addEventListener("scroll", marcarTopo, { passive: true });
marcarTopo();

/* Entrada suave dos blocos */
const animados = document.querySelectorAll(".animar");
if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((ent) => {
      if (ent.isIntersecting) {
        ent.target.classList.add("visivel");
        obs.unobserve(ent.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  animados.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    obs.observe(el);
  });
} else {
  animados.forEach((el) => el.classList.add("visivel"));
}
