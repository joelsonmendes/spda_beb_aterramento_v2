export default function Descidas() {
  return (
    <section className="tab" id="tab-descidas" aria-labelledby="title-descidas">
  <div className="head"><div><p>ETAPA 06</p><h1 id="title-descidas">Descidas</h1></div><span>Trajetos curtos e distribuídos</span></div>
  <div className="guide-grid">
    <article className="guide concept"><b>CONCEITO</b><p>As descidas conduzem a corrente captada até o sistema de aterramento.</p></article>
    <article className="guide input"><b>INSIRA</b><p>Material/seção, uso de componentes naturais e cuidados de proteção/inspeção.</p></article>
    <article className="guide source"><b>COMO DIMENSIONAR?</b><p>A plataforma fornece apenas uma estimativa geométrica. Confira critérios completos na NBR 5419-3.</p></article>
    <article className="guide example"><b>EXEMPLO</b><p>Perímetro 120 m e espaçamento 15 m → estimativa inicial de 8 descidas.</p></article>
    <article className="guide why"><b>CUIDADO</b><p>Não concentre descidas em um único lado. Procure distribuição uniforme, especialmente próximo a cantos.</p></article>
    <article className="guide next"><b>PARA AVANÇAR</b><p>Informe a especificação do condutor e uma observação de instalação.</p></article>
  </div>
  <article className="panel grid2">
    <div className="result">
      <small>ESTIMATIVA</small><div className="formula">n ≈ teto(P / e)</div>
      <p>Perímetro: <b id="downP">—</b></p><p>e: <b id="downE">—</b></p><p>Descidas preliminares: <b id="downN">—</b></p>
    </div>
    <div>
      <label>Condutor / seção<input id="downConductor" placeholder="Ex.: especificação conferida na norma" /></label>
      <label>Componentes naturais<select id="natural"><option>Não considerados</option><option>Avaliar componentes naturais</option></select></label>
      <label>Observações<textarea id="downNotes" rows="5" placeholder="Trajetos, curvas, proteção mecânica, caixas de inspeção..."></textarea></label>
    </div>
  </article>
    </section>
  );
}
