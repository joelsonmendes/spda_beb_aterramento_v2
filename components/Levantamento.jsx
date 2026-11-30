export default function Levantamento() {
  return (
    <section className="tab" id="tab-levantamento" aria-labelledby="title-levantamento">
  <div className="head"><div><p>ETAPA 02</p><h1 id="title-levantamento">Levantamento da edificação</h1></div><span>Dados de entrada</span></div>
  <div className="guide-grid">
    <article className="guide concept"><b>O QUE É?</b><p>É o levantamento técnico da estrutura antes de definir qualquer captor.</p></article>
    <article className="guide input"><b>INSIRA</b><p>Comprimento, largura, altura, uso, cobertura, ocupação e linhas conectadas.</p></article>
    <article className="guide source"><b>DE ONDE VEM?</b><p>Planta, corte, fachada, visita técnica, memorial arquitetônico e informações do processo.</p></article>
    <article className="guide example"><b>EXEMPLO</b><p>Galpão industrial: 36 × 24 m, altura 7,2 m, cobertura metálica, energia + telecom.</p></article>
    <article className="guide why"><b>POR QUE IMPORTA?</b><p>A geometria influencia área exposta, malha, descidas, comprimentos e análise de risco.</p></article>
    <article className="guide next"><b>PARA AVANÇAR</b><p>L, W e H precisam ser maiores que zero e o uso da estrutura deve estar identificado.</p></article>
  </div>
  <article className="panel">
    <div className="form4">
      <label>Código do projeto<input id="code" defaultValue="SPDA-TRIO-001" /></label>
      <label>Equipe / empresa fictícia<input id="team" /></label>
      <label>Comprimento L (m)<input id="L" type="number" defaultValue="36" step="0.1" /></label>
      <label>Largura W (m)<input id="W" type="number" defaultValue="24" step="0.1" /></label>
      <label>Altura H (m)<input id="H" type="number" defaultValue="7.2" step="0.1" /></label>
      <label>Uso<select id="use"><option>Industrial / didático</option><option>Comercial</option><option>Residencial</option><option>Escola</option><option>Hospital</option><option>Armazém</option></select></label>
      <label>Cobertura<select id="roof"><option>Metálica</option><option>Concreto</option><option>Fibrocimento</option><option>Cerâmica</option></select></label>
      <label>Tipo construtivo<select id="construction"><option>Metálica / pré-moldada</option><option>Concreto</option><option>Alvenaria</option><option>Madeira</option></select></label>
    </div>
    <div className="checks">
      <label><input id="people" type="checkbox" defaultChecked /> Pessoas regularmente no local</label>
      <label><input id="fire" type="checkbox" /> Risco elevado de incêndio</label>
      <label><input id="explosion" type="checkbox" /> Processo explosivo</label>
      <label><input id="power" type="checkbox" defaultChecked /> Linha de energia</label>
      <label><input id="telecom" type="checkbox" defaultChecked /> Telecom/dados</label>
      <label><input id="sensitive" type="checkbox" defaultChecked /> Equipamentos sensíveis</label>
    </div>
  </article>
  <div className="stats">
    <div><small>ÁREA</small><strong id="area">—</strong></div>
    <div><small>PERÍMETRO</small><strong id="perim">—</strong></div>
    <div><small>VOLUME</small><strong id="volume">—</strong></div>
    <div><small>Ng</small><strong id="ngStat">—</strong></div>
  </div>
    </section>
  );
}
