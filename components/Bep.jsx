export default function Bep() {
  return (
    <section className="tab" id="tab-bep" aria-labelledby="title-bep">
  <div className="head"><div><p>ETAPA 08</p><h1 id="title-bep">BEP e equipotencialização</h1></div><span>NBR 5419-3 / 5410</span></div>
  <div className="guide-grid">
    <article className="guide concept"><b>CONCEITO</b><p>O BEP organiza a equipotencialização principal.</p></article>
    <article className="guide input"><b>MARQUE</b><p>PE, SPDA, estrutura metálica, tubulações, QGBT, DPS e linhas metálicas aplicáveis.</p></article>
    <article className="guide source"><b>CUIDADO</b><p>Equipotencializar não significa interligar fases, neutro e PE indiscriminadamente.</p></article>
    <article className="guide example"><b>EXEMPLO</b><p>SPDA + PE + QGBT + estrutura metálica + DPS → todos avaliados em relação ao BEP.</p></article>
    <article className="guide why"><b>POR QUE IMPORTA?</b><p>Diferenças de potencial podem causar centelhamento e tensões perigosas.</p></article>
    <article className="guide next"><b>PARA AVANÇAR</b><p>Marque os elementos aplicáveis e registre o critério de ligação ou interface para o cenário.</p></article>
  </div>
  <article className="panel grid2">
    <div>
      <div className="checks two">
        <label><input data-bep="PE" type="checkbox" defaultChecked /> PE principal</label>
        <label><input data-bep="SPDA" type="checkbox" defaultChecked /> SPDA</label>
        <label><input data-bep="Estrutura" type="checkbox" defaultChecked /> Estrutura metálica</label>
        <label><input data-bep="Tubulações" type="checkbox" /> Tubulações</label>
        <label><input data-bep="QGBT" type="checkbox" defaultChecked /> QGBT</label>
        <label><input data-bep="DPS" type="checkbox" defaultChecked /> DPS</label>
        <label><input data-bep="Telecom" type="checkbox" /> Telecom</label>
      </div>
      <label>Observações<textarea id="bepNotes" rows="5"></textarea></label>
    </div>
    <div><div className="svgbox"><svg id="bepSvg" viewBox="0 0 760 450" role="img" aria-label="Esquema dos elementos marcados para análise de equipotencialização"></svg></div>
    <figure className="technical"><img src="./assets/bep.webp" alt="Barra equipotencial em cobre instalada em isoladores com três condutores identificados" /><figcaption>Vista didática de uma barra equipotencial. O esquema acima indica elementos a avaliar. DPS e linhas de telecomunicações exigem tratamento conforme sua interface e o projeto.</figcaption></figure></div>
  </article>
    </section>
  );
}
