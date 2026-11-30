export default function Captacao() {
  return (
    <section className="tab" id="tab-captacao" aria-labelledby="title-captacao">
  <div className="head"><div><p>ETAPA 05</p><h1 id="title-captacao">Subsistema de captação</h1></div><span>Malha • Esfera • Ângulo</span></div>
  <div className="guide-grid">
    <article className="guide concept"><b>CONCEITO</b><p>Captação é o subsistema que intercepta a descarga.</p></article>
    <article className="guide input"><b>INSIRA</b><p>Método adotado e justificativa técnica.</p></article>
    <article className="guide source"><b>COMO ESCOLHER?</b><p>Malha é comum em coberturas planas; esfera é forte para geometrias complexas; ângulo tem limites de aplicação.</p></article>
    <article className="guide example"><b>EXEMPLO</b><p>Galpão regular → malha. Caixa-d’água saliente → verificar também esfera rolante.</p></article>
    <article className="guide why"><b>POR QUE IMPORTA?</b><p>O método determina como os pontos vulneráveis da cobertura serão verificados.</p></article>
    <article className="guide next"><b>PARA AVANÇAR</b><p>Escolha um método e justifique em pelo menos 20 caracteres.</p></article>
  </div>
  <article className="panel grid2">
    <div>
      <label>Método<select id="capture"><option>Malha condutora</option><option>Esfera rolante</option><option>Ângulo de proteção</option><option>Métodos combinados</option></select></label>
      <label>Justificativa<textarea id="captureWhy" rows="5"></textarea></label>
      <div className="stats mini">
        <div><small>DIVISÕES L</small><strong id="meshL">—</strong></div>
        <div><small>DIVISÕES W</small><strong id="meshW">—</strong></div>
        <div><small>CONDUTOR PRELIM.</small><strong id="meshLength">—</strong></div>
        <div><small>RAIO ESFERA</small><strong id="sphereR">—</strong></div>
      </div>
    </div>
    <div className="svgbox"><svg id="roofSvg" viewBox="0 0 900 500"></svg></div>
  </article>
  <article className="panel">
    <h2>Esfera rolante entre dois captores</h2>
    <div className="grid2">
      <div>
        <p>Corte vertical idealizado com pontas na mesma altura. O ponto analisado fica no centro do vão.</p>
        <div className="form3">
          <label>Vão entre pontas (m)<input id="sphereSpan" type="number" defaultValue="12" min="0" step="any" /></label>
          <label>Altura das pontas (m)<input id="sphereTip" type="number" defaultValue="2" min="0" step="any" /></label>
          <label>Altura do obstáculo (m)<input id="sphereObject" type="number" defaultValue="1.4" min="0" step="any" /></label>
        </div>
        <div className="formula">Penetração p = r − √[r² − (vão/2)²]</div>
        <output className="assist" id="sphereResult" aria-live="polite"></output>
        <p>Alturas medidas em relação à cobertura. A verificação deste corte não substitui a análise tridimensional da estrutura.</p>
      </div>
      <div className="svgbox"><svg id="sphereSvg" viewBox="0 0 720 320" role="img" aria-label="Corte da esfera entre os dois captores"></svg></div>
    </div>
  </article>
    </section>
  );
}
