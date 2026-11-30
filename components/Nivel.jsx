export default function Nivel() {
  return (
    <section className="tab" id="tab-nivel" aria-labelledby="title-nivel">
  <div className="head"><div><p>ETAPA 04</p><h1 id="title-nivel">Nível de proteção</h1></div><span>NBR 5419-3</span></div>
  <div className="guide-grid">
    <article className="guide concept"><b>CONCEITO</b><p>Classes I, II, III e IV representam níveis crescentes/decrescentes de rigor do LPS.</p></article>
    <article className="guide input"><b>INSIRA</b><p>Classe adotada, origem da decisão e justificativa.</p></article>
    <article className="guide source"><b>COMO DECIDIR?</b><p>Pelo resultado da análise de risco ou, em aula, pelo cenário explicitamente definido pelo docente.</p></article>
    <article className="guide example"><b>EXEMPLO</b><p>“Classe III adotada conforme resultado da análise de risco do exercício.”</p></article>
    <article className="guide why"><b>INFLUÊNCIA</b><p>A classe altera o raio da esfera, malha e espaçamento típico entre descidas.</p></article>
    <article className="guide next"><b>PARA AVANÇAR</b><p>Selecione uma classe e escreva uma justificativa com pelo menos 20 caracteres.</p></article>
  </div>
  <article className="panel grid2">
    <div>
      <label>Classe<select id="lps"><option value="">Selecione...</option><option>I</option><option>II</option><option>III</option><option>IV</option></select></label>
      <label>Origem<select id="lpsOrigin"><option>Análise de risco</option><option>Cenário didático do docente</option><option>Outro — justificar</option></select></label>
      <label>Justificativa<textarea id="lpsWhy" rows="5"></textarea></label>
    </div>
    <div id="lpsCard" className="result"></div>
  </article>
    </section>
  );
}
