'use strict';

const Engenharia = (() => {
  function wenner(a, b, r) {
    if (![a, b, r].every(Number.isFinite) || a <= 0 || b < 0 || b > a || r <= 0) return null;
    const fator = 1 + 2 * a / Math.hypot(a, 2 * b) - a / Math.hypot(a, b);
    const rho = 4 * Math.PI * a * r / fator; return Number.isFinite(rho) && rho > 0 ? rho : null;
  }

  function exposicao(L, W, H, ng, cd) {
    if (![L, W, H].every(x => Number.isFinite(x) && x > 0)) return null;
    const ad = L * W + 6 * H * (L + W) + 9 * Math.PI * H ** 2;
    if (!Number.isFinite(ad) || ad <= 0) return null;
    const nd = Number.isFinite(ng) && ng >= 0 && Number.isFinite(cd) && cd > 0 ? ng * ad * cd / 1e6 : null;
    return { ad, nd: Number.isFinite(nd) ? nd : null };
  }

  function resistenciaMutua(rho, L, distancia) {
    const x = 2 * L / distancia;
    const integral = 2 * L * (Math.asinh(x) - x / (Math.hypot(1, x) + 1));
    return rho * integral / (4 * Math.PI * L ** 2);
  }

  // Resolve V = 1 V em todas as hastes usando Cholesky.
  function correntesUnitarias(matriz) {
    const triangular = matriz.map(row => row.map(() => 0));
    const y = [];
    for (let i = 0; i < matriz.length; i++) {
      for (let j = 0; j <= i; j++) {
        let residual = matriz[i][j];
        for (let k = 0; k < j; k++) residual -= triangular[i][k] * triangular[j][k];
        if (i === j && !(residual > 0)) return null;
        triangular[i][j] = i === j ? Math.sqrt(residual) : residual / triangular[j][j];
      }
      let residual = 1;
      for (let j = 0; j < i; j++) residual -= triangular[i][j] * y[j];
      y[i] = residual / triangular[i][i];
    }
    const correntes = [];
    for (let i = matriz.length - 1; i >= 0; i--) {
      let residual = y[i];
      for (let j = i + 1; j < matriz.length; j++) residual -= triangular[j][i] * correntes[j];
      correntes[i] = residual / triangular[i][i];
    }
    return correntes;
  }

  function hastes(rho, L, d, N, sp) {
    if (![rho, L, d, N, sp].every(Number.isFinite) || rho <= 0 || d <= 0 ||
        L < 20 * d || !Number.isInteger(N) || N < 1 || N > 40 ||
        sp < 0 || (N > 1 && sp < Math.max(10 * d, L / 10))) return null;
    const R = rho / (2 * Math.PI * L) * (Math.log(8 * L / d) - 1);
    if (!Number.isFinite(R) || R <= 0) return null;
    const mutuas = [R];
    for (let k = 1; k < N; k++) mutuas.push(resistenciaMutua(rho, L, k * sp));
    const matriz = mutuas.map((_, i) => mutuas.map((_, j) => mutuas[Math.abs(i - j)]));
    const correntes = correntesUnitarias(matriz);
    if (!correntes || correntes.some(x => !Number.isFinite(x) || x <= 0)) return null;
    const total = correntes.reduce((soma, i) => soma + i, 0);
    if (!Number.isFinite(total) || total <= 0 || !Number.isFinite(1/total)) return null;
    return { rho, L, d, N, sp, R, Req: 1 / total, ideal: R / N,
      fracoes: correntes.map(i => i / total) };
  }

  function esfera(raio, vao, ponta, obstaculo) {
    if (![raio, vao, ponta, obstaculo].every(Number.isFinite) ||
        raio <= 0 || vao <= 0 || vao > 2 * raio || ponta <= 0 || obstaculo < 0) return null;
    const meio = vao / 2;
    const u = meio / raio;
    const penetracao = raio * u * u / (1 + Math.sqrt(Math.max(0,(1-u)*(1+u))));
    const folga = ponta - penetracao - obstaculo;
    return Number.isFinite(penetracao) && Number.isFinite(folga) ? { penetracao, folga } : null;
  }

  function separacao(ki,km,kc,l,disponivel){
    if(![ki,km,kc,l].every(x=>Number.isFinite(x)&&x>0)||kc>1)return null;
    const s=ki/km*kc*l;
    if(!Number.isFinite(s)||s<=0)return null;
    const compara=Number.isFinite(disponivel)&&disponivel>=0;
    return {s,compara,favoravel:compara?disponivel>=s:null};
  }
  function descidas(L,W,espaco){
    if(![L,W,espaco].every(x=>Number.isFinite(x)&&x>0))return null;
    const perimetro=2*(L+W),quantidade=Math.max(2,Math.ceil(perimetro/espaco));
    return Number.isFinite(perimetro)&&Number.isSafeInteger(quantidade)?{perimetro,quantidade}:null;
  }
  return { wenner, exposicao, hastes, esfera, separacao, descidas };
})();

if (typeof module !== 'undefined') module.exports = Engenharia;
