export default function Dps() {
  return (
    <section className="tab" id="tab-dps" aria-labelledby="title-dps">
  <div className="head"><div><p>ETAPA 10</p><h1 id="title-dps">DPS — selecionar, comparar e justificar</h1></div><span>NBR 5419-4 / NBR 5410</span></div>
  <div className="guide-grid">
    <article className="guide concept"><b>CONCEITO</b><p>DPS limita sobretensões transitórias. SPDA externo sozinho não protege equipamentos eletrônicos.</p></article>
    <article className="guide input"><b>INSIRA</b><p>VFF, VFN, esquema, ponto de instalação, presença de SPDA, Uw e dados reais de catálogo.</p></article>
    <article className="guide source"><b>O QUE PESQUISAR?</b><p>Tipo, Uc, Up, In, Imax, Iimp, polos, retaguarda, capacidade de curto e fonte.</p></article>
    <article className="guide example"><b>EXEMPLO</b><p>QGBT + SPDA externo → perfil de pesquisa pode exigir Tipo 1 ou combinado, mas o produto deve ser confirmado no catálogo.</p></article>
    <article className="guide why"><b>POR QUE?</b><p>Uc evita atuação indevida; Up precisa ser coordenado com Uw; Iimp é essencial quando há corrente parcial de raio.</p></article>
    <article className="guide next"><b>PARA AVANÇAR</b><p>Preencha um candidato completo, selecione-o e escreva por que ele foi escolhido.</p></article>
  </div>
  <article className="panel grid2">
    <div className="form3">
      <label>VFF (V)<input id="vff" type="number" defaultValue="380" /></label>
      <label>VFN (V)<input id="vfn" type="number" defaultValue="220" /></label>
      <label>Esquema<select id="scheme"><option>TN-S</option><option>TN-C-S</option><option>TT</option><option>IT</option></select></label>
      <label>Ponto<select id="dpsLocation"><option value="origin">Origem / QGBT</option><option value="distribution">Quadro de distribuição</option><option value="load">Próximo à carga</option></select></label>
      <label>Existe SPDA?<select id="hasSpda"><option value="yes">Sim</option><option value="no">Não</option></select></label>
      <label>Uw (kV)<input id="uw" type="number" defaultValue="2.5" step="0.1" /></label>
    </div>
    <div id="dpsAdvice" className="result"></div>
  </article>
  <article className="panel">
    <h2>Candidato escolhido</h2>
    <div className="form4">
      <label>Fabricante<input id="dpsMaker" /></label>
      <label>Modelo<input id="dpsModel" /></label>
      <label>Tipo<select id="dpsType"><option>Tipo 1</option><option>Tipo 2</option><option>Tipo 3</option><option>Tipo 1+2</option><option>Tipo 2+3</option></select></label>
      <label>Polos<input id="dpsPoles" /></label>
      <label>Uc (V)<input id="uc" type="number" /></label>
      <label>Up (kV)<input id="up" type="number" step="0.1" /></label>
      <label>In (kA)<input id="in" type="number" step="0.1" /></label>
      <label>Imax (kA)<input id="imax" type="number" step="0.1" /></label>
      <label>Iimp (kA)<input id="iimp" type="number" step="0.1" /></label>
      <label>Retaguarda (A)<input id="backup" type="number" /></label>
      <label className="span2">Fonte / catálogo<input id="dpsSource" /></label>
    </div>
    <label>Justificativa da escolha<textarea id="dpsWhy" rows="5"></textarea></label>
    <div id="dpsCheck" className="assist"></div>
  </article>
    </section>
  );
}
