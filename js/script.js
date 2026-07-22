/* =========================================================
   PORTFÓLIO — LAUANE GONZAGA
   Este arquivo é só JavaScript simples, sem frameworks.
   ========================================================= */

/* ---------------------------------------------------------
   1) MENU MOBILE (o "hambúrguer")
--------------------------------------------------------- */
const nav = document.getElementById("nav");
const botaoMenu = document.getElementById("navBurger");

if (botaoMenu) {
  botaoMenu.addEventListener("click", () => {
    const aberto = nav.classList.toggle("nav--aberto");
    botaoMenu.setAttribute("aria-expanded", aberto ? "true" : "false");
  });

  // fecha o menu ao clicar em algum link
  nav.querySelectorAll(".nav__links a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("nav--aberto");
      botaoMenu.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------------------------------------------------------
   2) BARRA DE NAVEGAÇÃO COM FUNDO AO ROLAR A PÁGINA
--------------------------------------------------------- */
window.addEventListener("scroll", () => {
  nav.classList.toggle("nav--scrolled", window.scrollY > 12);
});

/* ---------------------------------------------------------
   3) ANIMAÇÃO DE ENTRADA DOS ELEMENTOS AO ROLAR (scroll reveal)
   Qualquer elemento com o atributo data-reveal aparece com
   um fade + leve deslocamento quando entra na tela.
--------------------------------------------------------- */
const elementosParaRevelar = document.querySelectorAll("[data-reveal]");

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("em-vista");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.15 }
);

elementosParaRevelar.forEach((elemento) => observador.observe(elemento));

/* ---------------------------------------------------------
   4) ANO AUTOMÁTICO NO RODAPÉ
--------------------------------------------------------- */
const spanAno = document.getElementById("ano");
if (spanAno) spanAno.textContent = new Date().getFullYear();
