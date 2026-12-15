/*
 * Nuvem de pontos que muda de figura. Canvas 2D, sem bibliotecas. Autoria própria (motor genérico da skill).
 *
 *   const nuvem = criarNuvem(canvas, { figuras: [figuraA, figuraB], quantidade: 6000, animar: true });
 *   nuvem.mostrar(1);  nuvem.destruir();
 *
 * Cada figura é função (i, total) => [x, y, z, r, g, b] em espaço de -1 a 1, ou uma lista pronta de alvos.
 * Opções por figura em `ajustes[indice]`: { giro, inclinacao, frente (volta o giro para a frente), reacao, ponto, brilho }.
 * Opções gerais: chao (luz que segue o cursor), alcance (cursor) e estouro (clique), em pixels.
 * Para fora da tela e com a aba oculta.
 */
(function (raiz) {
  'use strict';
  const TAU = Math.PI * 2;

  function alvosDaImagem(imagem, total, escala = 2.45, amostra = 230) {
    // a imagem precisa ser da mesma origem, senão o navegador bloqueia a leitura dos pixels
    const tela = document.createElement('canvas');
    tela.width = tela.height = amostra;
    const ctx = tela.getContext('2d');
    ctx.drawImage(imagem, 0, 0, amostra, amostra);
    const dados = ctx.getImageData(0, 0, amostra, amostra).data;
    const fonte = [];
    for (let y = 0; y < amostra; y += 1) {
      for (let x = 0; x < amostra; x += 1) {
        const i = (y * amostra + x) * 4;
        const luz = dados[i] * 0.3 + dados[i + 1] * 0.59 + dados[i + 2] * 0.11;
        if (dados[i + 3] < 120 || luz < 38) continue;
        fonte.push([x / amostra - 0.5, y / amostra - 0.5, (luz / 255 - 0.5) * 0.34, dados[i], dados[i + 1], dados[i + 2]]);
      }
    }
    if (!fonte.length) return [];
    fonte.sort(() => Math.random() - 0.5);
    return Array.from({ length: total }, (_, i) => {
      const p = fonte[i % fonte.length];
      return [p[0] * escala, p[1] * escala, p[2] + (Math.random() - 0.5) * 0.05, p[3], p[4], p[5]];
    });
  }

  function criarNuvem(canvas, opcoes) {
    const ctx = canvas.getContext('2d');
    const modesto = window.innerWidth < 900 || (navigator.hardwareConcurrency || 8) <= 4;
    const total = opcoes.quantidade || (modesto ? 3200 : 6000);
    const animar = opcoes.animar !== false;
    const hospedeiro = opcoes.hospedeiro || canvas;
    const figuras = opcoes.figuras.map((f) => (Array.isArray(f) ? f : Array.from({ length: total }, (_, i) => f(i, total))));
    const pontos = Array.from({ length: total }, () => ({
      x: (Math.random() - 0.5) * 4, y: (Math.random() - 0.5) * 3, z: (Math.random() - 0.5) * 3,
      vx: 0, vy: 0, vz: 0, r: 255, g: 255, b: 255, k: 0.018 + Math.random() * 0.03, sx: 0, sy: 0,
    }));
    let largura = 0, altura = 0, quadro = 0, atual = 0, giro = 0, inclina = 0, olharY = 0, olharX = 0;
    let mouseX = -1e4, mouseY = -1e4, naTela = true, chaoX = 0;
    const alcance = opcoes.alcance || 70, estouro = opcoes.estouro || 130;

    function medir() {
      const razao = Math.min(1.6, window.devicePixelRatio || 1);
      largura = canvas.clientWidth;
      altura = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(largura * razao));
      canvas.height = Math.max(1, Math.round(altura * razao));
      ctx.setTransform(razao, 0, 0, razao, 0, 0);
      if (!animar) desenhar();
    }

    function desenhar() {
      const alvos = figuras[atual];
      const ajuste = (opcoes.ajustes || [])[atual] || {};
      const centroX = largura / 2, centroY = altura / 2;
      const escala = Math.min(largura, altura * 1.25) * 0.43;
      // a reação ao cursor é calculada a cada quadro: a figura pode mudar sem o cursor se mexer
      const reacao = ajuste.reacao === undefined ? 0.7 : ajuste.reacao;
      const fora = mouseX < -9000;
      const limite = (v) => Math.max(-1, Math.min(1, v));
      olharY += ((fora ? 0 : limite((mouseX - centroX) / (centroX || 1)) * reacao) - olharY) * 0.06;
      olharX += ((fora ? 0 : limite((mouseY - centroY) / (centroY || 1)) * reacao * 0.5) - olharX) * 0.06;
      if (ajuste.frente) giro += (Math.round(giro / TAU) * TAU - giro) * 0.07;
      else giro += (ajuste.giro === undefined ? 0.003 : ajuste.giro);
      inclina += ((ajuste.inclinacao || 0) - inclina) * 0.07;

      ctx.clearRect(0, 0, largura, altura);
      if (opcoes.chao) {
        // luz no chão que acompanha o cursor
        chaoX += ((fora ? 0 : limite((mouseX - centroX) / (centroX || 1))) - chaoX) * 0.05;
        const gx = centroX + chaoX * largura * 0.18, gy = altura * 0.92, raio = largura * 0.44;
        const luz = ctx.createRadialGradient(gx, gy, 0, gx, gy, raio);
        luz.addColorStop(0, 'rgba(18, 247, 209, 0.26)');
        luz.addColorStop(0.5, 'rgba(131, 61, 165, 0.1)');
        luz.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.save(); ctx.translate(gx, gy); ctx.scale(1, 0.18); ctx.translate(-gx, -gy);
        ctx.fillStyle = luz; ctx.fillRect(gx - raio, gy - raio, raio * 2, raio * 2); ctx.restore();
      }
      const cosA = Math.cos(olharY + giro), sinA = Math.sin(olharY + giro);
      const cosB = Math.cos(olharX + inclina), sinB = Math.sin(olharX + inclina);
      for (let i = 0; i < total; i += 1) {
        const p = pontos[i], q = alvos[i];
        if (animar) {
          p.vx = (p.vx + (q[0] - p.x) * p.k) * 0.82;
          p.vy = (p.vy + (q[1] - p.y) * p.k) * 0.82;
          p.vz = (p.vz + (q[2] - p.z) * p.k) * 0.82;
          p.x += p.vx; p.y += p.vy; p.z += p.vz;
          p.r += (q[3] - p.r) * 0.08; p.g += (q[4] - p.g) * 0.08; p.b += (q[5] - p.b) * 0.08;
        } else {
          [p.x, p.y, p.z, p.r, p.g, p.b] = q;
        }
        const x1 = p.x * cosA + p.z * sinA, z1 = -p.x * sinA + p.z * cosA;
        const y1 = p.y * cosB - z1 * sinB, z2 = p.y * sinB + z1 * cosB;
        const fundo = 2.9 / (2.9 + z2);
        let sx = centroX + x1 * escala * fundo, sy = centroY + y1 * escala * fundo;
        const dx = sx - mouseX, dy = sy - mouseY, perto = dx * dx + dy * dy < alcance * alcance;
        if (perto) {
          const d = Math.sqrt(dx * dx + dy * dy) || 1, empurra = (1 - d / alcance) * alcance * 0.34;
          sx += (dx / d) * empurra; sy += (dy / d) * empurra;
        }
        p.sx = sx; p.sy = sy;
        const alfa = Math.max(0.18, Math.min(1, 0.62 - z2 * 0.55)) * (ajuste.brilho || 1.2);
        const lado = (ajuste.ponto || 1.8) * fundo * (perto ? 1.5 : 1);
        ctx.fillStyle = `rgba(${p.r | 0}, ${p.g | 0}, ${p.b | 0}, ${Math.min(1, alfa)})`;
        ctx.fillRect(sx - lado / 2, sy - lado / 2, lado, lado);
      }
    }

    const passo = () => { desenhar(); quadro = requestAnimationFrame(passo); };
    const parar = () => { cancelAnimationFrame(quadro); quadro = 0; };
    const ligar = () => { if (!animar) desenhar(); else if (!quadro && naTela && !document.hidden) quadro = requestAnimationFrame(passo); };
    const local = (e) => { const c = canvas.getBoundingClientRect(); return [e.clientX - c.left, e.clientY - c.top]; };
    // no toque não há cursor: o último ponto tocado ficaria "parado" empurrando os pontos e deformando a figura
    const mover = (e) => { if (animar && e.pointerType !== 'touch') [mouseX, mouseY] = local(e); };
    const sair = () => { mouseX = mouseY = -1e4; };
    const clicar = (e) => {
      if (!animar || (e.target.closest && e.target.closest('a, button, input, label'))) return;
      const [x, y] = local(e);
      for (const p of pontos) {
        const d = Math.hypot(p.sx - x, p.sy - y);
        if (d >= estouro) continue;
        const forca = (1 - d / estouro) * 0.2;
        p.vx += ((p.sx - x) / (d || 1)) * forca; p.vy += ((p.sy - y) / (d || 1)) * forca;
      }
    };
    const visibilidade = () => (document.hidden ? parar() : ligar());
    const observador = new ResizeObserver(medir);
    observador.observe(canvas);
    // fora da tela não há por que desenhar
    const vigia = window.IntersectionObserver && new IntersectionObserver(([e]) => { naTela = e.isIntersecting; if (naTela) ligar(); else parar(); });
    if (vigia) vigia.observe(canvas);
    hospedeiro.addEventListener('pointermove', mover);
    hospedeiro.addEventListener('pointerleave', sair);
    hospedeiro.addEventListener('pointerdown', clicar);
    document.addEventListener('visibilitychange', visibilidade);
    medir();
    ligar();

    return {
      mostrar(indice) {
        atual = indice;
        if (!animar) return desenhar();
        for (const p of pontos) { p.vx += (Math.random() - 0.5) * 0.05; p.vy += (Math.random() - 0.5) * 0.05; }
      },
      destruir() {
        parar();
        observador.disconnect();
        if (vigia) vigia.disconnect();
        hospedeiro.removeEventListener('pointermove', mover);
        hospedeiro.removeEventListener('pointerleave', sair);
        hospedeiro.removeEventListener('pointerdown', clicar);
        document.removeEventListener('visibilitychange', visibilidade);
      },
    };
  }

  raiz.criarNuvem = criarNuvem;
  raiz.alvosDaImagem = alvosDaImagem;
})(window);
