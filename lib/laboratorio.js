import Engenharia from './engenharia.mjs';

export function iniciarLaboratorio(root, onNavigate) {
  const abort = new AbortController();
  const $ = id => root.querySelector('#' + CSS.escape(id));
  const $$ = selector => [...root.querySelectorAll(selector)];
  const n=v=>Number(v)||0,fmt=(v,d=2)=>!Number.isFinite(v)?'—':v.toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[char]);
  const field = (id, fallback = '—') => escapeHtml($(id).value || fallback);
  const readNumber = id => $(id).value === '' ? NaN : Number($(id).value);
  let wennerPoints = [];
  const STORE='spda_v2_1_guiado';
  const LPS={I:{sphere:20,mesh:5,down:10},II:{sphere:30,mesh:10,down:10},III:{sphere:45,mesh:15,down:15},IV:{sphere:60,mesh:20,down:20}};
  function go(t){$$('.tab').forEach(x=>x.classList.toggle('active',x.id==='tab-'+t));onNavigate(t);if(t==='relatorio')report();if(t==='validacao')validate();window.scrollTo({top:0})}

  function dims(){return{L:readNumber('L'),W:readNumber('W'),H:readNumber('H')}}
  function renderNgSourceGuide(){
   const v=root.querySelector('input[name="ngSourceType"]:checked')?.value||'nbr';
   const box=$('ngSourceGuide');
   const data={
    nbr:{title:'Fonte selecionada: ABNT NBR 5419-2 — referência oficial',steps:['Abra a edição vigente da NBR 5419-2.','Consulte o Anexo F e a tabela municipal da ABNT NBR 5419-2:2026, incluindo correções vigentes.','Localize a UF e o município da obra; não substitua o valor normativo por estimativa geográfica.','Anote o Ng correspondente à localização.','Registre na plataforma o valor, a edição da norma e como a consulta foi feita.'],where:'O aluno precisa entender que o número não “nasce” na plataforma: ele vem da fonte normativa consultada.'},
    inpe:{title:'Fonte selecionada: INPE',steps:['Acesse os dados abertos de Tempo e Clima do INPE.','Procure o conjunto “Raios - Descargas Atmosféricas (Ng)”.','Use a localização/grade disponível para identificar o dado correspondente.','Registre o valor consultado e a fonte.','Para projeto normativo, confronte o dado com a edição vigente da NBR 5419-2.'],where:'O INPE informa publicamente conjuntos de dados de descargas atmosféricas/Ng. Use-os como apoio técnico e didático.'},
    teacher:{title:'Fonte selecionada: valor fornecido pelo docente',steps:['Confirme o valor fornecido para o cenário da atividade.','Registre a UF/município do exercício.','Digite o Ng exatamente como informado.','Na referência, escreva “Valor didático fornecido pelo docente”.','Não apresente esse valor como consulta normativa realizada pelo aluno.'],where:'Esta opção serve para exercícios em que o foco é aprender as etapas seguintes sem exigir a consulta completa do referência oficial.'}
   };
   const g=data[v];box.innerHTML=`<h3>${g.title}</h3><ol>${g.steps.map(x=>`<li>${x}</li>`).join('')}</ol><div class="where"><b>De onde vem a informação?</b> ${g.where}</div>`;
  }

  function recalc(){
   renderNgSourceGuide();
   const d=dims(),P=2*(d.L+d.W);
   $('area').textContent=fmt(d.L*d.W,1)+' m²';$('perim').textContent=fmt(P,1)+' m';$('volume').textContent=fmt(d.L*d.W*d.H,1)+' m³';$('ngStat').textContent=$('ng').value?fmt(n($('ng').value),1):'—';
   const localReady=n($('ng').value)>0&&$('ngSource').value.trim().length>5&&$('ngMethod').value.trim().length>=15;
   $('localAssist').className='assist '+(localReady?'ok':'warn');
   $('localAssist').innerHTML=localReady?'<b>Etapa pronta.</b> O aluno registrou localização, Ng, referência e método de obtenção.':'<b>Pendência:</b> informe o Ng, a referência exata e explique em pelo menos 15 caracteres como o valor foi obtido.';
   renderRisk();renderWenner();renderLps();capture();sphereSection();downs();separation();bep();earth();dps();validate();report();
  }
  function renderRisk(){
   const {L,W,H}=dims();
   const exposure=Engenharia.exposicao(L,W,H,readNumber('ng'),readNumber('exposureCd'));
   $('exposureResult').textContent=exposure
    ? `Aᴅ = ${fmt(exposure.ad)} m² · ${exposure.nd===null?'Nᴅ aguarda Ng não negativo e Cᴅ positivo.':'Nᴅ = '+fmt(exposure.nd,6)+' eventos/ano'}`
    : 'Informe as três dimensões positivas da edificação.';
   const R=readNumber('riskR'), RT=readNumber('riskRT');
   $('riskComparison').textContent=Number.isFinite(R)&&Number.isFinite(RT)&&R>=0&&RT>0
    ? `${R<=RT?'R ≤ Rₜ · Dentro do limite informado':'R > Rₜ · Acima do limite informado'} · R/Rₜ = ${fmt(R/RT,4)}`
    : 'Informe R ≥ 0 e Rₜ > 0.';

   const f=[['Ng',$('ng').value?'informado':'ausente',$('ng').value?'warn':'bad'],['Ocupação',$('people').checked?'regular':'não marcada',$('people').checked?'warn':'ok'],['Incêndio',$('fire').checked?'elevado':'normal',$('fire').checked?'bad':'ok'],['Explosão',$('explosion').checked?'sim':'não',$('explosion').checked?'bad':'ok'],['Energia externa',$('power').checked?'sim':'não',$('power').checked?'warn':'ok'],['Telecom',$('telecom').checked?'sim':'não',$('telecom').checked?'warn':'ok'],['Eletrônicos sensíveis',$('sensitive').checked?'sim':'não',$('sensitive').checked?'warn':'ok']];
   $('riskFactors').innerHTML=f.map(x=>`<div><span><b>${x[0]}</b> — ${x[1]}</span><i class="badge ${x[2]}">${x[2]==='bad'?'ATENÇÃO':x[2]==='warn'?'CONSIDERAR':'REGISTRADO'}</i></div>`).join('');
  }
  function renderLps(){
   const p=LPS[$('lps').value];
   $('lpsCard').innerHTML=p?`<small>CONSEQUÊNCIAS DA CLASSE</small><h2>Classe ${$('lps').value}</h2><p>Raio da esfera: <b>${p.sphere} m</b></p><p>Malha de referência: <b>${p.mesh} × ${p.mesh} m</b></p><p>Espaçamento típico de descidas: <b>${p.down} m</b></p>`:'<b>Selecione uma classe.</b><p>A ferramenta só calcula malha e descidas após essa decisão.</p>';
  }
  function capture(){
   const p=LPS[$('lps').value],d=dims(),svg=$('roofSvg');if(!p || ![d.L,d.W].every(x=>Number.isFinite(x)&&x>0&&x<=2500)){$('meshL').textContent=$('meshW').textContent=$('meshLength').textContent=$('sphereR').textContent='—';svg.innerHTML='<text x="450" y="250" text-anchor="middle" fill="#687d8d">Para desenhar, selecione a classe e use dimensões positivas em planta de até 2.500 m.</text>';return}
   const a=Math.max(1,Math.ceil(d.L/p.mesh)),b=Math.max(1,Math.ceil(d.W/p.mesh)),P=2*(d.L+d.W),len=P+Math.max(0,a-1)*d.W+Math.max(0,b-1)*d.L;
   $('meshL').textContent=a;$('meshW').textContent=b;$('meshLength').textContent=fmt(len,1)+' m';$('sphereR').textContent=p.sphere+' m';
   const scale=Math.min(720/d.L,340/d.W);let w=d.L*scale,h=d.W*scale,x=(900-w)/2,y=(490-h)/2,s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#eef6fb" stroke="#005ca9" stroke-width="4"/><text x="${x+w/2}" y="38" text-anchor="middle" fill="#173f5b">${fmt(d.L,1)} m</text><text x="35" y="${y+h/2}" transform="rotate(-90 35 ${y+h/2})" text-anchor="middle" fill="#173f5b">${fmt(d.W,1)} m</text>`;
   for(let i=1;i<a;i++){let xx=x+w*i/a;s+=`<line x1="${xx}" y1="${y}" x2="${xx}" y2="${y+h}" stroke="#f58220" stroke-width="3"/>`}for(let j=1;j<b;j++){let yy=y+h*j/b;s+=`<line x1="${x}" y1="${yy}" x2="${x+w}" y2="${yy}" stroke="#f58220" stroke-width="3"/>`}
   let q=Math.max(2,Math.ceil(P/p.down)),per=2*(w+h);for(let k=0;k<q;k++){let z=k*per/q,px,py;if(z<w){px=x+z;py=y}else if(z<w+h){px=x+w;py=y+z-w}else if(z<2*w+h){px=x+w-(z-w-h);py=y+h}else{px=x;py=y+h-(z-2*w-h)}s+=`<circle cx="${px}" cy="${py}" r="7" fill="#16844b" stroke="white" stroke-width="2"/>`}
   s+=`<text x="${x+12}" y="${y+24}" fill="#5a7183">Malha didática — Classe ${$('lps').value}</text>`;svg.innerHTML=s;
  }
  function sphereSection(){
   const raio=LPS[$('lps').value]?.sphere, vao=readNumber('sphereSpan'),
     ponta=readNumber('sphereTip'), obstaculo=readNumber('sphereObject');
   const result=Engenharia.esfera(raio,vao,ponta,obstaculo), svg=$('sphereSvg');
   if(!result){
    $('sphereResult').textContent='Selecione uma classe e informe alturas válidas e vão entre 0 e 2r (0 excluído).';
    svg.innerHTML='';
    return;
   }
   const {penetracao,folga}=result;
   $('sphereResult').textContent=`r = ${raio} m · p = ${fmt(penetracao,3)} m · Folga no centro: ${fmt(folga,3)} m. ${folga>1e-9?'Obstáculo abaixo da esfera neste corte.':'Esfera alcança o obstáculo neste corte.'}`;
   const scaleY=110/Math.max(ponta,obstaculo,penetracao), base=205;
   const y=height=>base-height*scaleY;
   const coords=Array.from({length:51},(_,i)=>{
    const x=vao*(i/50-.5);
    const corda=(vao/2)**2-x**2;
    const queda=i===0||i===50?0:corda/(Math.sqrt(Math.max(0,raio**2-x**2))+Math.sqrt(raio**2-(vao/2)**2));
    return `${105+i*10.2},${y(ponta-queda)}`;
   }).join(' ');
   svg.innerHTML=`<text x="360" y="33" text-anchor="middle" fill="#173f5b">Corte esquemático · escalas horizontal e vertical independentes</text>
   <path d="M65 ${base}H655" stroke="#173f5b" stroke-width="4"/>
   <path d="M105 ${base}V${y(ponta)} M615 ${base}V${y(ponta)}" stroke="#0874a3" stroke-width="6"/>
   <rect x="353" y="${y(obstaculo)}" width="14" height="${base-y(obstaculo)}" fill="#f58220"/>
   <polyline points="${coords}" fill="none" stroke="#ad4905" stroke-width="4" stroke-dasharray="7 4"/>
   <text x="360" y="298" text-anchor="middle" fill="#173f5b">Vão de ${fmt(vao)} m · ponto de análise no centro</text>`;
  }
  function downs(){
   const p=LPS[$('lps').value],d=dims(),result=Engenharia.descidas(d.L,d.W,p?.down);$('downP').textContent=result?fmt(result.perimetro,1)+' m':'—';if(!result){$('downE').textContent=$('downN').textContent='—';return}$('downE').textContent=p.down+' m';$('downN').textContent=result.quantidade;
  }
  function separation(){
   const ki=n($('ki').value),km=n($('km').value),kc=n($('kc').value),l=n($('sepL').value),a=readNumber('sepAvailable'),box=$('sepResult'),tutor=$('sepTutor');
   $('kiClass').textContent=$('lps').value?`Classe ${$('lps').value}`:'não definida — volte à etapa 04';
   let tips=[];
   if(!$('lps').value)tips.push('Defina primeiro a classe do LPS; kᵢ depende dessa decisão.');
   if(!ki)tips.push('Consulte o valor de kᵢ correspondente à classe do LPS na referência normativa.');
   if(!$('kmMedium').value)tips.push('Identifique o meio de separação antes de escolher kₘ.');
   if(!km)tips.push('Consulte kₘ para o material/meio identificado.');
   if(!$('kcContext').value)tips.push('Descreva como a corrente se distribui entre as descidas antes de escolher k_c.');
   if(!(kc>0&&kc<=1))tips.push('Consulte ou determine k_c para a configuração real.');
   if(!$('sepPoint').value.trim())tips.push('Identifique exatamente o ponto onde a distância s está sendo verificada.');
   if(!l)tips.push('Meça l ao longo do caminho do SPDA até o ponto de equipotencialização/aterramento mais próximo.');
   if(!$('sepSource').value.trim())tips.push('Registre a fonte normativa dos coeficientes.');
   if(!$('sepLMethod').value.trim())tips.push('Explique como o comprimento l foi medido.');
   tutor.innerHTML=`<h3>Tutor da distância de separação</h3>${tips.length?`<ol>${tips.map(x=>`<li>${x}</li>`).join('')}</ol>`:'<p><b>Dados de origem preenchidos.</b> Agora confira se os coeficientes realmente correspondem à geometria analisada antes de aceitar o resultado.</p>'}`;
   const result=Engenharia.separacao(ki,km,kc,l,a);if(!result){box.className='assist warn';box.innerHTML='<b>Cálculo ainda não liberado.</b> A plataforma exige kᵢ, kₘ, k_c e l porque cada termo representa uma condição física diferente do projeto.';return}
   const {s,compara,favoravel}=result;box.className='assist '+(compara?(favoravel?'ok':'bad'):'warn');
   box.innerHTML=`<b>s = (kᵢ/kₘ) × k_c × l = ${fmt(s,3)} m.</b><br>${compara?`Distância disponível = ${fmt(a,3)} m → <b>${favoravel?'condição geométrica favorável neste modelo simplificado':'distância insuficiente; revisar solução'}</b>.`:'Informe a distância física disponível para comparar.'}<br><small>Ponto analisado: ${field('sepPoint','não identificado')}.</small>`;
  }
  function bep(){
   const items=$$('[data-bep]').filter(x=>x.checked).map(x=>x.dataset.bep),svg=$('bepSvg'),cx=380,cy=225,r=150;let s=`<rect x="315" y="190" width="130" height="70" rx="12" fill="#f58220"/><text x="380" y="222" text-anchor="middle" fill="white" font-size="26" font-weight="900">BEP</text><text x="380" y="244" text-anchor="middle" fill="white" font-size="12">equipotencialização</text>`;
   items.forEach((it,i)=>{let a=2*Math.PI*i/Math.max(items.length,1)-Math.PI/2,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;s+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#16844b" stroke-width="4"/><rect x="${x-55}" y="${y-20}" width="110" height="40" rx="8" fill="#eef6fb" stroke="#8ab3d0"/><text x="${x}" y="${y+4}" text-anchor="middle" fill="#173f5b" font-size="12">${it}</text>`});svg.innerHTML=s;
  }
  function currentWenner(){
   const a=readNumber('wennerA'),b=readNumber('wennerB'),r=readNumber('wennerR');
   return {a,b,r,rho:Engenharia.wenner(a,b,r)};
  }
  function renderWenner(){
   const {rho,a,b}=currentWenner();
   $('wennerResult').textContent=rho===null?'Informe a e R positivos e 0 ≤ b ≤ a.'
    : `ρₐ = ${fmt(rho)} Ω·m${b>a/10?' · b > a/10. Revise a montagem e a aproximação de eletrodos pontuais.':''}`;
   $('addWenner').disabled=rho===null||wennerPoints.length>=30;
   $('adoptWenner').disabled=rho===null;
  }
  function renderWennerSeries(){
   const rows=wennerPoints.map((point,i)=>`<tr><td>${fmt(point.a,3)}</td><td>${fmt(point.b,3)}</td><td>${fmt(point.r,4)}</td><td>${fmt(point.rho)}</td><td><button class="btn ghost" data-remove-point="${i}" aria-label="Excluir ponto ${i+1}">Excluir</button></td></tr>`).join('');
   $('wennerSeries').innerHTML=rows?`<table class="engineering-table"><caption>Leituras registradas · ${wennerPoints.length}/30</caption><thead><tr><th>a (m)</th><th>b (m)</th><th>R (Ω)</th><th>ρₐ (Ω·m)</th><th>Ação</th></tr></thead><tbody>${rows}</tbody></table>`:'';
  }
  function earthVals(){
   return Engenharia.hastes(readNumber('rho'),readNumber('rodL'),readNumber('rodD')/1000,readNumber('rodN'),readNumber('rodN')===1?0:readNumber('rodS'));
  }
  function earth(){
   const e=earthVals(),box=$('earthResult'),svg=$('earthSvg');
   box.className='assist '+(e?'':'warn');
   if(!e){
    box.textContent='Informe ρ e diâmetro positivos, L ≥ 20d, 1 a 40 hastes inteiras e, para duas ou mais hastes, s ≥ máx(10d, L/10). Esses limites pertencem ao modelo.';
    svg.innerHTML='';
    return;
   }
   const medido=readNumber('rMeasured');
   box.innerHTML=`<b>Uma haste: ${fmt(e.R)} Ω · Conjunto: ${fmt(e.Req)} Ω</b><br>Paralelo ideal sem influência mútua: ${fmt(e.ideal)} Ω${e.N>1?' · Extensão em linha: '+fmt((e.N-1)*e.sp)+' m':''}.${medido>0?`<br>Medição: ${fmt(medido)} Ω · (estimativa − medição)/medição = ${fmt(100*(e.Req/medido-1),1)}%.`:''}`;
   const passo=780/e.N, maior=Math.max(...e.fracoes);
   const barras=e.fracoes.map((valor,i)=>{
    const x=70+i*passo, h=valor/maior*170;
    return `<rect x="${x}" y="${250-h}" width="${passo*.68}" height="${h}" rx="3" fill="#0874a3"><title>Haste ${i+1} · ${fmt(100*valor,2)}%</title></rect>${e.N<=12?`<text x="${x+passo*.34}" y="${235-h}" text-anchor="middle" fill="#173f5b">${fmt(100*valor,1)}%</text>`:''}<text x="${x+passo*.34}" y="275" text-anchor="middle" fill="#173f5b">${i+1}</text>`;
   }).join('');
   svg.innerHTML=`<text x="45" y="36" fill="#173f5b" font-size="24">Parcela da corrente por haste</text><path d="M55 251H860" stroke="#a5b7c8"/>${barras}<text x="450" y="313" text-anchor="middle" fill="#173f5b">Posição da haste na linha</text>`;
  }
  $('addWenner').onclick=()=>{
   const ponto=currentWenner();
   if(ponto.rho===null||wennerPoints.length>=30)return;
   wennerPoints.push(ponto);
   wennerPoints.sort((p,q)=>p.a-q.a);
   renderWennerSeries();
   recalc();
  };
  $('adoptWenner').onclick=()=>{
   const ponto=currentWenner();
   if(ponto.rho===null)return;
   $('rho').value=ponto.rho.toFixed(4);
   $('rhoSource').value='Ensaio de resistividade';
   $('rhoEvidence').value=`Wenner: a=${ponto.a} m, b=${ponto.b} m, R=${ponto.r} Ω. Confirmar origem dos dados e adequação ao modelo homogêneo.`;
   recalc();
  };
  $('wennerSeries').onclick=event=>{
   const i=event.target.dataset.removePoint;
   if(i===undefined)return;
   wennerPoints.splice(Number(i),1);
   renderWennerSeries();
   recalc();
  };
  function dps(){
   const profile=$('dpsLocation').value==='origin'&&$('hasSpda').value==='yes'?'Pesquisar DPS Tipo 1 ou combinado, conforme aplicação e norma':$('dpsLocation').value==='load'?'Pesquisar DPS Tipo 3 coordenado':'Pesquisar DPS Tipo 2 / combinado, conforme aplicação';
   $('dpsAdvice').innerHTML=`<small>PERFIL DIDÁTICO DE PESQUISA</small><h2>${profile}</h2><p>Confirme no catálogo: Uc, Up, In, Imax, Iimp quando aplicável, polos, retaguarda e capacidade frente ao curto-circuito.</p>`;
   const uc=n($('uc').value),up=n($('up').value),uw=n($('uw').value),v=n($('vfn').value),src=$('dpsSource').value.trim(),why=$('dpsWhy').value.trim(),box=$('dpsCheck');let issues=[];if(!(uc>0&&up>0&&uw>0&&v>0))issues.push('informe Uc, Up, Uw e VFN positivos');if(uc>0&&v>0&&uc<v)issues.push('Uc abaixo da tensão fase-neutro informada');if(up&&uw&&up>=uw)issues.push('Up não está abaixo de Uw');if(!src)issues.push('fonte/catálogo ausente');if(why.length<20)issues.push('justificativa muito curta');box.className='assist '+(issues.length?'warn':'ok');box.innerHTML=issues.length?'<b>Revisar:</b> '+issues.join(' • '):'<b>Triagem preenchida.</b> Ainda é necessário conferir aplicação e catálogo do fabricante.';
  }
  function requirements(){
   return [
    ['local','Ng, fonte e método',n($('ng').value)>0&&$('ngSource').value.trim().length>5&&$('ngMethod').value.trim().length>=15,'Informe Ng, referência exata e como o valor foi obtido.'],
    ['levantamento','Dimensões da edificação',dims().L>0&&dims().W>0&&dims().H>0,'Preencha L, W e H.'],
    ['risco','Registro didático de risco (não aprovação normativa)',$('riskText').value.trim().length>=30,'Escreva uma conclusão ≥ 30 caracteres.'],
    ['nivel','Classe justificada',!!$('lps').value&&$('lpsWhy').value.trim().length>=20,'Selecione a classe e justifique.'],
    ['captacao','Método justificado',$('captureWhy').value.trim().length>=20,'Justifique o método de captação.'],
    ['descidas','Descidas especificadas',$('downConductor').value.trim().length>2&&$('downNotes').value.trim().length>5,'Informe condutor e observações.'],
    ['separacao','Distância de separação orientada',(($('sepNote').value.trim().length>=10)||((n($('ki').value)>0&&n($('km').value)>0&&n($('kc').value)>0&&n($('sepL').value)>0)&&$('sepSource').value.trim().length>5&&$('sepPoint').value.trim().length>3)),'Calcule com origem documentada ou registre tecnicamente a pendência.'],
    ['bep','BEP documentado',$$('[data-bep]').filter(x=>x.checked).length>=1&&$('bepNotes').value.trim().length>5,'Marque elementos e registre observações.'],
    ['terra','Aterramento documentado',!!earthVals(),'Informe solo/eletrodos.'],
    ['dps','DPS documentado',$('dpsMaker').value.trim()&&$('dpsModel').value.trim()&&$('dpsSource').value.trim()&&$('dpsWhy').value.trim().length>=20,'Complete fabricante, modelo, fonte e justificativa.']
   ]}
  function validate(){
   const r=requirements(),ok=r.filter(x=>x[2]).length,p=Math.round(ok/r.length*100);$('pct').textContent=p+'%';$('bar').style.width=p+'%';$('pend').textContent=p===100?'Pronto para revisão docente.':`${r.length-ok} pendência(s).`;$('finalTag').textContent=p===100?'Pronto para revisão':'Em andamento';
   $('validation').innerHTML=r.map(x=>`<div class="validation-row"><div><b>${x[1]}</b><small>${x[3]}</small></div><button class="btn ${x[2]?'ghost':''}" data-jump="${x[0]}">${x[2]?'REGISTRADO':'CORRIGIR'}</button></div>`).join('');$$('[data-jump]').forEach(b=>b.onclick=()=>go(b.dataset.jump));
  }
  function report(){
   const d=dims(),p=LPS[$('lps').value],s=Engenharia.descidas(d.L,d.W,p?.down)?.quantidade??'—';
   $('report').innerHTML=`<h1>Caderno Técnico Didático — SPDA + BEP + Aterramento + DPS</h1><p>SPDA-AUD-2026-12-09-01. Cálculos geométricos e resistivos testados; não constitui análise normativa completa. ABNT NBR 5419:2026 (conferir erratas); IEEE 81-2025 como referência de medição.</p><p><b>Projeto:</b> ${field('code', '—')} • <b>Equipe:</b> ${field('team', '—')}</p><p><b>Local:</b> ${field('city')}/${field('uf')} • Ng = ${field('ng', '—')} descargas/km²/ano • Fonte: ${field('ngSource', '—')}</p>
   <h2>1. Levantamento</h2><p>${fmt(d.L,1)} × ${fmt(d.W,1)} × ${fmt(d.H,1)} m • Área ${fmt(d.L*d.W,1)} m² • Uso ${field('use')} • Cobertura ${field('roof')}.</p>
   <h2>2. Risco</h2><div class="calc">${escapeHtml($('exposureResult').textContent)} • Cᴅ = ${field('exposureCd')} • ${field('exposureSource','Origem pendente')}.</div><p>R = ${field('riskR')} • Rₜ = ${field('riskRT')} • ${escapeHtml($('riskComparison').textContent)}</p><p>${field('riskText', 'Conclusão não preenchida.')}</p>
   <h2>3. Nível de proteção</h2><p>Classe ${field('lps', '—')} • Origem: ${field('lpsOrigin')} • ${field('lpsWhy', 'Sem justificativa.')}</p>
   <h2>4. Captação</h2><p>Método: ${field('capture')}. ${field('captureWhy', 'Sem justificativa.')}</p><p>${escapeHtml($('sphereResult').textContent)}</p>
   <h2>5. Descidas</h2><p>Estimativa preliminar: ${s}. Condutor: ${field('downConductor', '—')}. Observações: ${field('downNotes', '—')}.</p>
   <h2>6. Distância de separação</h2><p><b>Ponto analisado:</b> ${field('sepPoint', '—')} • <b>Meio:</b> ${field('kmMedium', '—')} • <b>Distribuição:</b> ${field('kcContext', '—')}.</p><p>kᵢ=${field('ki', '—')}; kₘ=${field('km', '—')}; k_c=${field('kc', '—')}; l=${field('sepL', '—')} m. Fonte: ${field('sepSource', '—')}.</p><p>${escapeHtml($('sepResult').textContent)}</p><p>${field('sepNote', '')}</p>
   <h2>7. BEP</h2><p>Elementos: ${$$('[data-bep]').filter(x=>x.checked).map(x=>x.dataset.bep).join(', ')}. ${field('bepNotes', '')}</p>
   <h2>8. Aterramento</h2><div class="calc">${escapeHtml($('earthResult').textContent)}</div><p>ρ = ${field('rho')} Ω·m • N = ${field('rodN')} • L = ${field('rodL')} m • d = ${field('rodD')} mm • s = ${field('rodS')} m. Fonte: ${field('rhoSource')}. ${field('rhoEvidence','')}</p><p>Wenner: ${wennerPoints.map(p=>`a=${fmt(p.a,3)} m, b=${fmt(p.b,3)} m, R=${fmt(p.r,4)} Ω, ρₐ=${fmt(p.rho)} Ω·m`).join(' | ')||'Sem leituras registradas.'}</p><p>Modelo de baixa frequência em solo homogêneo com hastes em linha. Exclui efeitos impulsivos, condutor enterrado e verificação de passo e toque.</p>
   <h2>9. DPS</h2><p>${field('dpsMaker', '—')} ${field('dpsModel', '')} • ${field('dpsType')} • Uc=${field('uc', '—')} V • Up=${field('up', '—')} kV • In=${field('in', '—')} kA • Imax=${field('imax', '—')} kA • Iimp=${field('iimp', '—')} kA • Retaguarda=${field('backup', '—')} A.</p><p>Fonte: ${field('dpsSource', '—')}. Justificativa: ${field('dpsWhy', '—')}.</p>
   <h2>10. Situação final</h2><p>Progresso de preenchimento: ${$('pct').textContent}. Documento educacional para revisão do docente.</p>`;
  }
  function state(){let bep={};$$('[data-bep]').forEach(x=>bep[x.dataset.bep]=x.checked);let o={};$$('main input,main select,main textarea').forEach(x=>{if(x.id)o[x.id]=x.type==='checkbox'?x.checked:x.value});return{schema:'SPDA-ENGENHARIA-1',wennerPoints,savedAt:new Date().toISOString(),fields:o,bep,ngSourceType:root.querySelector('input[name="ngSourceType"]:checked')?.value||'nbr',progress:$('pct').textContent}}
  function save(){
   try {
    localStorage.setItem(STORE,JSON.stringify(state()));
    $('saveStatus').textContent='Projeto salvo neste navegador.';
   } catch {
    $('saveStatus').textContent='Falha no salvamento local. Exporte o JSON para guardar os dados.';
   }
  }
  function restore(project) {
    const fields = project?.fields;
    if (!fields || typeof fields !== 'object' || Array.isArray(fields)) {
      throw new Error('Estrutura de projeto inválida.');
    }

    const readings = Array.isArray(project.wennerPoints) ? project.wennerPoints.slice(0, 30) : [];
    wennerPoints = readings.filter(point => point && typeof point === 'object')
      .map(({ a, b, r }) => ({ a, b, r, rho: Engenharia.wenner(a, b, r) }))
      .filter(point => point.rho !== null);

    for (const input of $$('main input[id], main select[id], main textarea[id]')) {
      const value = fields[input.id];
      if (input.type === 'checkbox' && typeof value === 'boolean') input.checked = value;
      if (input.type !== 'checkbox' && typeof value === 'string') input.value = value;
    }
    for (const element of $$('[data-bep]')) {
      const value = project.bep?.[element.dataset.bep];
      if (typeof value === 'boolean') element.checked = value;
    }
    for (const radio of $$('input[name="ngSourceType"]')) {
      if (radio.value === project.ngSourceType) radio.checked = true;
    }
  }

  function load() {
    try {
      const saved = localStorage.getItem(STORE);
      if (saved) restore(JSON.parse(saved));
    } catch {
      $('saveStatus').textContent = 'Não foi possível recuperar o projeto salvo.';
    }
  }

  const fileInput = $('projectFile');
  $('importJson').onclick = () => fileInput.click();
  fileInput.addEventListener('change', async () => {
    const [file] = fileInput.files;
    if (!file) return;

    try {
      if (file.size > 1024 * 1024) throw new Error('Arquivo maior que 1 MB.');
      restore(JSON.parse(await file.text()));
      renderWennerSeries();
      recalc();
      $('saveStatus').textContent = 'Projeto importado. Use Salvar projeto para guardar nesta instalação.';
    } catch {
      $('saveStatus').textContent = 'Importação indisponível. Selecione um JSON de projeto SPDA de até 1 MB.';
    } finally {
      fileInput.value = '';
    }
  }, { signal: abort.signal });
  function exportJson(){let a=document.createElement('a'),blob=new Blob([JSON.stringify(state(),null,2)],{type:'application/json'});a.href=URL.createObjectURL(blob);a.download=($('code').value||'SPDA')+'_SPDA_Engenharia.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
  $$('main input,main select,main textarea').forEach(x=>x.addEventListener(x.type==='checkbox'||x.tagName==='SELECT'?'change':'input',recalc,{signal:abort.signal}));
  $('save').onclick=save;$('exportJson').onclick=exportJson;$('print').onclick=$('print2').onclick=()=>{report();go('relatorio');setTimeout(()=>print(),200)};
  load();renderWennerSeries();recalc();
  return {
   go,
   dispose() {
    abort.abort();
    for (const id of ['addWenner','adoptWenner','wennerSeries','save','importJson','exportJson','print','print2']) $(id).onclick = null;
   }
  };
}
