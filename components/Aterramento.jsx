export default function Aterramento() {
  return (
    <section className="tab" id="tab-terra" aria-labelledby="title-terra">
  <div className="head"><div><p>ETAPA 09</p><h1 id="title-terra">Aterramento</h1></div><span>Geometria + solo + equipotencialização</span></div>
  <div className="guide-grid">
    <article className="guide concept"><b>CONCEITO</b><p>O aterramento dispersa corrente e participa da equipotencialização.</p></article>
    <article className="guide input"><b>INSIRA</b><p>ρ, comprimento/diâmetro da haste, número de hastes e espaçamento.</p></article>
    <article className="guide source"><b>DE ONDE VEM ρ?</b><p>Preferencialmente de ensaio de resistividade. Se for valor didático, registre isso claramente.</p></article>
    <article className="guide example"><b>EXEMPLO</b><p>ρ = 100 Ω·m, haste 2,4 m × 16 mm, 4 hastes espaçadas 3 m.</p></article>
    <article className="guide why"><b>CUIDADO</b><p>Não use “atingir X Ω” como único objetivo. Considere geometria, continuidade, equipotencialização e passo/toque.</p></article>
    <article className="guide next"><b>PARA AVANÇAR</b><p>Informe a fonte da resistividade e revise a influência entre hastes.</p></article>
  </div>
  <article className="panel">
    <h2>Ensaio Wenner · quatro eletrodos</h2>
    <div className="grid2">
      <div>
        <p>Registre cada leitura R = V/I com o espaçamento a e a profundidade b dos eletrodos auxiliares.</p>
        <div className="form3">
          <label>a (m)<input id="wennerA" type="number" min="0.01" step="any" defaultValue="2" /></label>
          <label>b (m)<input id="wennerB" type="number" min="0" step="any" defaultValue="0.1" /></label>
          <label>R (Ω)<input id="wennerR" type="number" min="0.001" step="any" defaultValue="8" /></label>
        </div>
        <div className="formula">ρₐ = 4πaR / [1 + 2a/√(a² + 4b²) − a/√(a² + b²)]</div>
        <output id="wennerResult" className="assist" aria-live="polite"></output>
        <button className="btn topgap" id="addWenner">Registrar ponto</button>
        <button className="btn ghost topgap" id="adoptWenner">Adotar leitura no modelo</button>
      </div>
      <figure className="technical"><img src="./assets/wenner.webp" alt="Terrômetro de quatro terminais ligado a quatro eletrodos, com corrente nos externos e potencial nos internos" /><figcaption>Os eletrodos externos injetam corrente. Os internos medem a diferença de potencial.</figcaption></figure>
    </div>
    <div id="wennerSeries"></div>
  </article>
  <article className="panel grid2">
    <div>
      <div className="form3">
        <label>ρ (Ω·m)<input id="rho" type="number" defaultValue="100" /></label>
        <label>L haste (m)<input id="rodL" type="number" defaultValue="2.4" step="0.1" /></label>
        <label>d haste (mm)<input id="rodD" type="number" defaultValue="16" /></label>
        <label>Nº de hastes<input id="rodN" type="number" defaultValue="4" min="1" max="40" /></label>
        <label>Espaçamento (m)<input id="rodS" type="number" defaultValue="3" step="0.1" /></label>
        <label>R medido (Ω)<input id="rMeasured" type="number" step="0.01" /></label>
      </div>
      <label>Fonte de ρ<select id="rhoSource"><option>Valor didático fornecido pelo docente</option><option>Ensaio de resistividade</option><option>Estimativa preliminar</option></select></label>
      <label>Origem e condições do ensaio<textarea id="rhoEvidence" rows="2"></textarea></label>
      <div className="formula">R₁ ≈ [ρ/(2πL)] · [ln(8L/d) − 1]</div>
      <div id="earthResult" className="assist"></div>
    </div>
    <div>
      <div className="svgbox"><svg id="earthSvg" viewBox="0 0 900 330" role="img" aria-label="Distribuição calculada de corrente entre as hastes"></svg></div>
      <details className="topgap"><summary>Hipóteses do modelo e leitura do gráfico</summary>
      <p>Solo homogêneo e isotrópico, cálculo resistivo em baixa frequência, hastes verticais idênticas em linha com topo na superfície e interligação equipotencial ideal. A resistência própria usa a aproximação de haste delgada. A resistência mútua vem da integração do potencial de fontes lineares uniformes com imagem na superfície do solo.</p>
      <p>As barras indicam a fração de corrente de cada haste para um potencial comum. O modelo omite a contribuição do condutor enterrado, estratificação, efeitos impulsivos e tensões de passo e toque. A comparação com a medição só é representativa se envolver a mesma configuração de eletrodos e condições de ensaio registradas.</p></details>
      <figure className="technical"><img src="./assets/hastes.webp" alt="Corte de três hastes verticais interligadas, com cotas para comprimento L e espaçamento s" /><figcaption>Modelo de hastes em linha. O espaçamento s é medido entre eixos.</figcaption></figure>
    </div>
  </article>
    </section>
  );
}
