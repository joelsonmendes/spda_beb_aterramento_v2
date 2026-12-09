export default function Risco() {
  return (
    <section className="tab" id="tab-risco" aria-labelledby="title-risco">
  <div className="head"><div><p>ETAPA 03</p><h1 id="title-risco">Análise orientada de risco</h1></div><span>NBR 5419-2</span></div>
  <div className="guide-grid">
    <article className="guide concept"><b>CONCEITO</b><p>A análise de risco verifica se o risco calculado é aceitável.</p></article>
    <article className="guide input"><b>O QUE ANALISAR?</b><p>S1, S2, S3, S4; pessoas; incêndio/explosão; linhas conectadas; serviço; eletrônicos.</p></article>
    <article className="guide source"><b>NORMA</b><p>A metodologia completa pertence à NBR 5419-2. Esta tela apenas organiza os fatores. A edição de 2026 também exige considerar os riscos aplicáveis e a frequência de danos F; não substitui a análise completa.</p></article>
    <article className="guide example"><b>RELAÇÃO</b><p><strong>R ≤ RT</strong> → risco tolerável. <strong>R &gt; RT</strong> → medidas adicionais de proteção.</p></article>
    <article className="guide why"><b>CUIDADO</b><p>Não escolha “Nível III” por hábito. O nível deve resultar da análise ou ser explicitamente definido pelo docente em exercício.</p></article>
    <article className="guide next"><b>PARA AVANÇAR</b><p>Escreva uma conclusão com pelo menos 30 caracteres explicando os principais fatores.</p></article>
  </div>
  <article className="panel">
    <h2>Exposição a descargas diretas</h2>
    <p>Modelo geométrico para edificação retangular de altura uniforme sobre terreno plano. Registre o fator de localização a partir da referência aplicável.</p>
    <div className="grid2">
      <div><label>Fator de localização Cᴅ<input id="exposureCd" type="number" min="0" step="any" /></label>
      <label>Origem de Cᴅ<input id="exposureSource" placeholder="Referência e condição do entorno" /></label>
      <div className="formula">Aᴅ = L × W + 6H(L + W) + 9πH²<br />Nᴅ = Ng × Aᴅ × Cᴅ × 10⁻⁶</div>
      <output id="exposureResult" className="assist" aria-live="polite"></output></div>
      <figure className="technical"><img src="./assets/exposicao.webp" alt="Planta retangular cercada por faixa de largura 3H e cantos arredondados" /><figcaption>Área de exposição equivalente Aᴅ em planta. A faixa ilustrada tem largura 3H.</figcaption></figure>
    </div>
    <h2>Registro da análise de risco</h2>
    <p>Insira R e Rₜ provenientes do mesmo cenário e critério da análise externa. Nᴅ representa eventos por ano, enquanto R depende também da probabilidade de dano e das consequências. Registre externamente a frequência de danos F quando aplicável; esta tela compara apenas um par R/RT.</p>
    <div id="riskFactors" className="risk"></div>
    <div className="formula">R ≤ R<sub>T</sub></div>
    <label>Conclusão do aluno<textarea id="riskText" rows="5" placeholder="Ex.: A edificação possui linha de energia e telecom, ocupação regular e equipamentos sensíveis..."></textarea></label>
    <div className="form3 topgap">
      <label>R calculado (opcional)<input id="riskR" type="number" step="any" /></label>
      <label>RT aplicável (opcional)<input id="riskRT" type="number" step="any" /></label>
      <label>Comparação automática<output id="riskComparison" className="assist">Aguardando R e Rₜ.</output></label>
    </div>
  </article>
    </section>
  );
}
