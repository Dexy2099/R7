// Coloque aqui o link de convite do seu servidor
const LINK_DISCORD = "https://discord.gg/BBQAMBH7eP";

document.querySelectorAll(".discord").forEach(a => {
  a.href = LINK_DISCORD;
  a.target = "_blank";
  a.rel = "noopener";
});

document.getElementById("ano").textContent = new Date().getFullYear();

const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Entrada dos elementos ao rolar a página
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const obs = new IntersectionObserver(itens => {
    itens.filter(i => i.isIntersecting).forEach((item, n) => {
      item.target.style.transitionDelay = n * 0.1 + "s";
      item.target.classList.add("visivel");
      // remove o atraso depois da entrada
      setTimeout(() => item.target.style.transitionDelay = "", 1500);
      obs.unobserve(item.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".revelar").forEach(el => obs.observe(el));
}

// Barra do topo e menu do celular
const topo = document.getElementById("topo");
addEventListener("scroll", () => topo.classList.toggle("rolou", scrollY > 30), { passive: true });

const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");
menuBtn.addEventListener("click", () => {
  menuBtn.setAttribute("aria-expanded", menu.classList.toggle("aberto"));
});
menu.addEventListener("click", e => {
  if (e.target.closest("a")) {
    menu.classList.remove("aberto");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

// Duplica o texto da faixa para o movimento ser contínuo
const trilho = document.getElementById("trilho");
trilho.innerHTML = trilho.innerHTML.repeat(6);

// Luz e balas acompanham o mouse
if (!calmo) {
  const luz = document.getElementById("luz");
  const balas = document.querySelectorAll(".bala");
  addEventListener("pointermove", e => {
    luz.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    const x = e.clientX / innerWidth - 0.5;
    const y = e.clientY / innerHeight - 0.5;
    balas.forEach((b, i) => {
      b.style.setProperty("--x", x * (i + 1) * 18 + "px");
      b.style.setProperty("--y", y * (i + 1) * 18 + "px");
    });
  });
}

// Brilho dentro dos cartões
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  });
});

// Barra de progresso da página
const progresso = document.getElementById("progresso");
addEventListener("scroll", () => {
  const total = document.documentElement.scrollHeight - innerHeight;
  progresso.style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`;
}, { passive: true });

if (!calmo) {
  // Título aparece letra por letra
  const titulo = document.querySelector("h1");
  titulo.setAttribute("aria-label", titulo.innerText.replace(/\n/g, " "));
  let i = 0;
  const textos = [];
  const walker = document.createTreeWalker(titulo, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) textos.push(walker.currentNode);
  textos.forEach(no => {
    const frag = document.createDocumentFragment();
    no.textContent.split(/(\s+)/).forEach(palavra => {
      if (!palavra.trim()) return frag.append(palavra);
      const caixa = document.createElement("span");
      caixa.style.whiteSpace = "nowrap";
      caixa.setAttribute("aria-hidden", "true");
      [...palavra].forEach(letra => {
        const s = document.createElement("span");
        s.className = "letra";
        s.style.setProperty("--i", i++);
        s.textContent = letra;
        caixa.append(s);
      });
      frag.append(caixa);
    });
    no.replaceWith(frag);
  });
  titulo.classList.remove("revelar");

  // Cartões inclinam com o mouse
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 8 + "deg");
      card.style.setProperty("--rx", (0.5 - (e.clientY - r.top) / r.height) * 8 + "deg");
    });
    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
    });
  });

  // Rastros de tiro ao fundo
  const tela = document.getElementById("tracos");
  const ctx = tela.getContext("2d");
  const ajusta = () => { tela.width = innerWidth; tela.height = innerHeight; };
  ajusta();
  addEventListener("resize", ajusta);
  const novo = () => ({
    x: Math.random() * innerWidth * 1.5 - innerWidth * 0.5,
    y: -Math.random() * innerHeight,
    v: 4 + Math.random() * 7,
    c: 40 + Math.random() * 90
  });
  const tracos = Array.from({ length: 22 }, novo);
  (function anima() {
    ctx.clearRect(0, 0, tela.width, tela.height);
    tracos.forEach(t => {
      t.x += t.v * 0.6;
      t.y += t.v;
      if (t.y - t.c > tela.height) Object.assign(t, novo());
      const g = ctx.createLinearGradient(t.x - t.c * 0.6, t.y - t.c, t.x, t.y);
      g.addColorStop(0, "transparent");
      g.addColorStop(1, "rgba(255,255,255,.35)");
      ctx.strokeStyle = g;
      ctx.beginPath();
      ctx.moveTo(t.x - t.c * 0.6, t.y - t.c);
      ctx.lineTo(t.x, t.y);
      ctx.stroke();
    });
    requestAnimationFrame(anima);
  })();
}