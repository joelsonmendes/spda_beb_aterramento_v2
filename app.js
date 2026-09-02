const $=id=>document.getElementById(id),$$=s=>[...document.querySelectorAll(s)];
const n=v=>Number(v)||0,fmt=(v,d=2)=>Number(v||0).toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});
const STORE='spda_v2_1_guiado';
const LPS={I:{sphere:20,mesh:5,down:10},II:{sphere:30,mesh:10,down:10},III:{sphere:45,mesh:15,down:15},IV:{sphere:60,mesh:20,down:20}};
function go(t){$$('.tab').forEach(x=>x.classList.toggle('active',x.id==='tab-'+t));$$('.nav').forEach(x=>x.classList.toggle('active',x.dataset.tab===t));if(t==='relatorio')report();if(t==='validacao')validate();scrollTo({top:0,behavior:'smooth'})}
$$('.nav').forEach(b=>b.onclick=()=>go(b.dataset.tab));
function dims(){return{L:n($('L').value),W:n($('W').value),H:n($('H').value)}}
function renderNgSourceGuide(){
 const v=document.querySelector('input[name="ngSourceType"]:checked')?.value||'nbr';
 const box=$('ngSourceGuide');
 const data={
  nbr:{title:'Fonte selecionada: ABNT NBR 5419-2 — Anexo F',steps:['Abra a edição vigente da NBR 5419-2.','Vá ao Anexo F, destinado aos valores/dados de Ng.','Localize a região da obra usando UF, município e, quando necessário, coordenadas.','Anote o Ng correspondente à localização.','Registre na plataforma o valor, a edição da norma e como a consulta foi feita.'],where:'O aluno precisa entender que o número não “nasce” na plataforma: ele vem da fonte normativa consultada.'},
  inpe:{title:'Fonte selecionada: INPE',steps:['Acesse os dados abertos de Tempo e Clima do INPE.','Procure o conjunto “Raios - Descargas Atmosféricas (Ng)”.','Use a localização/grade disponível para identificar o dado correspondente.','Registre o valor consultado e a fonte.','Para projeto normativo, confronte o dado com a edição vigente da NBR 5419-2.'],where:'O INPE informa publicamente conjuntos de dados de descargas atmosféricas/Ng. Use-os como apoio técnico e didático.'},
  teacher:{title:'Fonte selecionada: valor fornecido pelo docente',steps:['Confirme o valor fornecido para o cenário da atividade.','Registre a UF/município do exercício.','Digite o Ng exatamente como informado.','Na referência, escreva “Valor didático fornecido pelo docente”.','Não apresente esse valor como consulta normativa realizada pelo aluno.'],where:'Esta opção serve para exercícios em que o foco é aprender as etapas seguintes sem exigir a consulta completa do Anexo F.'}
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
 renderRisk();renderLps();capture();downs();separation();bep();earth();dps();validate();report();
}
function renderRisk(){
 const f=[['Ng',$('ng').value?'informado':'ausente',$('ng').value?'warn':'bad'],['Ocupação',$('people').checked?'regular':'não marcada',$('people').checked?'warn':'ok'],['Incêndio',$('fire').checked?'elevado':'normal',$('fire').checked?'bad':'ok'],['Explosão',$('explosion').checked?'sim':'não',$('explosion').checked?'bad':'ok'],['Energia externa',$('power').checked?'sim':'não',$('power').checked?'warn':'ok'],['Telecom',$('telecom').checked?'sim':'não',$('telecom').checked?'warn':'ok'],['Eletrônicos sensíveis',$('sensitive').checked?'sim':'não',$('sensitive').checked?'warn':'ok']];
 $('riskFactors').innerHTML=f.map(x=>`<div><span><b>${x[0]}</b> — ${x[1]}</span><i class="badge ${x[2]}">${x[2]==='bad'?'ATENÇÃO':x[2]==='warn'?'CONSIDERAR':'REGISTRADO'}</i></div>`).join('');
}
function renderLps(){
 const p=LPS[$('lps').value];
 $('lpsCard').innerHTML=p?`<small>CONSEQUÊNCIAS DA CLASSE</small><h2>Classe ${$('lps').value}</h2><p>Raio da esfera: <b>${p.sphere} m</b></p><p>Malha de referência: <b>${p.mesh} × ${p.mesh} m</b></p><p>Espaçamento típico de descidas: <b>${p.down} m</b></p>`:'<b>Selecione uma classe.</b><p>A ferramenta só calcula malha e descidas após essa decisão.</p>';
}
function capture(){
 const p=LPS[$('lps').value],d=dims(),svg=$('roofSvg');if(!p){$('meshL').textContent=$('meshW').textContent=$('meshLength').textContent=$('sphereR').textContent='—';svg.innerHTML='<text x="450" y="250" text-anchor="middle" fill="#687d8d">Selecione a classe de LPS para gerar a malha.</text>';return}
 const a=Math.max(1,Math.ceil(d.L/p.mesh)),b=Math.max(1,Math.ceil(d.W/p.mesh)),P=2*(d.L+d.W),len=P+Math.max(0,a-1)*d.W+Math.max(0,b-1)*d.L;
 $('meshL').textContent=a;$('meshW').textContent=b;$('meshLength').textContent=fmt(len,1)+' m';$('sphereR').textContent=p.sphere+' m';
 let x=90,y=70,w=720,h=340,s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#eef6fb" stroke="#005ca9" stroke-width="4"/><text x="${x+w/2}" y="38" text-anchor="middle" fill="#173f5b">${fmt(d.L,1)} m</text><text x="35" y="${y+h/2}" transform="rotate(-90 35 ${y+h/2})" text-anchor="middle" fill="#173f5b">${fmt(d.W,1)} m</text>`;
 for(let i=1;i<a;i++){let xx=x+w*i/a;s+=`<line x1="${xx}" y1="${y}" x2="${xx}" y2="${y+h}" stroke="#f58220" stroke-width="3"/>`}for(let j=1;j<b;j++){let yy=y+h*j/b;s+=`<line x1="${x}" y1="${yy}" x2="${x+w}" y2="${yy}" stroke="#f58220" stroke-width="3"/>`}
 let q=Math.max(2,Math.ceil(P/p.down)),per=2*(w+h);for(let k=0;k<q;k++){let z=k*per/q,px,py;if(z<w){px=x+z;py=y}else if(z<w+h){px=x+w;py=y+z-w}else if(z<2*w+h){px=x+w-(z-w-h);py=y+h}else{px=x;py=y+h-(z-2*w-h)}s+=`<circle cx="${px}" cy="${py}" r="7" fill="#16844b" stroke="white" stroke-width="2"/>`}
 s+=`<text x="${x+12}" y="${y+24}" fill="#5a7183">Malha didática — Classe ${$('lps').value}</text>`;svg.innerHTML=s;
}
function downs(){
 const p=LPS[$('lps').value],P=2*(dims().L+dims().W);$('downP').textContent=fmt(P,1)+' m';if(!p){$('downE').textContent=$('downN').textContent='—';return}$('downE').textContent=p.down+' m';$('downN').textContent=Math.max(2,Math.ceil(P/p.down));
}
function separation(){
 const ki=n($('ki').value),km=n($('km').value),kc=n($('kc').value),l=n($('sepL').value),a=n($('sepAvailable').value),box=$('sepResult'),tutor=$('sepTutor');
 $('kiClass').textContent=$('lps').value?`Classe ${$('lps').value}`:'não definida — volte à etapa 04';
 let tips=[];
 if(!$('lps').value)tips.push('Defina primeiro a classe do LPS; kᵢ depende dessa decisão.');
 if(!ki)tips.push('Consulte o valor de kᵢ correspondente à classe do LPS na referência normativa.');
 if(!$('kmMedium').value)tips.push('Identifique o meio de separação antes de escolher kₘ.');
 if(!km)tips.push('Consulte kₘ para o material/meio identificado.');
 if(!$('kcContext').value)tips.push('Descreva como a corrente se distribui entre as descidas antes de escolher k_c.');
 if(!kc)tips.push('Consulte ou determine k_c para a configuração real.');
 if(!$('sepPoint').value.trim())tips.push('Identifique exatamente o ponto onde a distância s está sendo verificada.');
 if(!l)tips.push('Meça l ao longo do caminho do SPDA até o ponto de equipotencialização/aterramento mais próximo.');
 if(!$('sepSource').value.trim())tips.push('Registre a fonte normativa dos coeficientes.');
 if(!$('sepLMethod').value.trim())tips.push('Explique como o comprimento l foi medido.');
 tutor.innerHTML=`<h3>Tutor da distância de separação</h3>${tips.length?`<ol>${tips.map(x=>`<li>${x}</li>`).join('')}</ol>`:'<p><b>Dados de origem preenchidos.</b> Agora confira se os coeficientes realmente correspondem à geometria analisada antes de aceitar o resultado.</p>'}`;
 if(!(ki>0&&km>0&&kc>0&&l>0)){box.className='assist warn';box.innerHTML='<b>Cálculo ainda não liberado.</b> A plataforma exige kᵢ, kₘ, k_c e l porque cada termo representa uma condição física diferente do projeto.';return}
 const s=ki/km*kc*l;box.className='assist '+(a?(a>=s?'ok':'bad'):'warn');
 box.innerHTML=`<b>s = (kᵢ/kₘ) × k_c × l = ${fmt(s,3)} m.</b><br>${a?`Distância disponível = ${fmt(a,3)} m → <b>${a>=s?'condição geométrica favorável':'distância insuficiente; revisar solução'}</b>.`:'Informe a distância física disponível para comparar.'}<br><small>Ponto analisado: ${$('sepPoint').value||'não identificado'}.</small>`;
}
function bep(){
 const items=$$('[data-bep]').filter(x=>x.checked).map(x=>x.dataset.bep),svg=$('bepSvg'),cx=380,cy=225,r=150;let s=`<rect x="315" y="190" width="130" height="70" rx="12" fill="#f58220"/><text x="380" y="222" text-anchor="middle" fill="white" font-size="26" font-weight="900">BEP</text><text x="380" y="244" text-anchor="middle" fill="white" font-size="12">equipotencialização</text>`;
 items.forEach((it,i)=>{let a=2*Math.PI*i/Math.max(items.length,1)-Math.PI/2,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;s+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#16844b" stroke-width="4"/><rect x="${x-55}" y="${y-20}" width="110" height="40" rx="8" fill="#eef6fb" stroke="#8ab3d0"/><text x="${x}" y="${y+4}" text-anchor="middle" fill="#173f5b" font-size="12">${it}</text>`});svg.innerHTML=s;
}
function earthVals(){let rho=Math.max(1,n($('rho').value)),L=Math.max(.1,n($('rodL').value)),d=Math.max(.001,n($('rodD').value)/1000),N=Math.max(1,Math.round(n($('rodN').value))),sp=Math.max(.1,n($('rodS').value)),R=(rho/(2*Math.PI*L))*(Math.log(4*L/d)-1),ratio=sp/L,eta=ratio<.75?.42:ratio<1?.50:ratio<1.5?.62:ratio<2?.72:.82,Req=R/(N*eta);return{rho,L,d,N,sp,R,ratio,eta,Req}}
function earth(){
 const e=earthVals(),box=$('earthResult');box.className='assist '+(e.ratio<1?'warn':'ok');box.innerHTML=`<b>1 haste ≈ ${fmt(e.R)} Ω</b><br>s/L = ${fmt(e.ratio)} • eficiência didática = ${fmt(e.eta*100,0)}% • associação estimada ≈ ${fmt(e.Req)} Ω.<br><small>O fator de eficiência é pedagógico; confirme o sistema real por projeto e medição.</small>`;
 const svg=$('earthSvg'),m=80,y=205,w=740,N=Math.min(e.N,10),step=N>1?w/(N-1):0;let s=`<rect y="${y}" width="900" height="195" fill="#ead8b8"/><line x1="20" y1="${y}" x2="880" y2="${y}" stroke="#527a43" stroke-width="5"/><text x="30" y="30" fill="#173f5b">Regiões de influência — visualização didática</text>`;for(let i=0;i<N;i++){let x=N===1?450:m+i*step,rr=Math.min(82,34+50/Math.max(.5,e.ratio));s+=`<circle cx="${x}" cy="${y+55}" r="${rr}" fill="#f582201f" stroke="#f58220" stroke-dasharray="7 6"/><line x1="${x}" y1="${y-5}" x2="${x}" y2="${y+130}" stroke="#8b5a2b" stroke-width="6"/>`}svg.innerHTML=s;
}
function dps(){
 const profile=$('dpsLocation').value==='origin'&&$('hasSpda').value==='yes'?'Pesquisar DPS Tipo 1 ou combinado, conforme aplicação e norma':$('dpsLocation').value==='load'?'Pesquisar DPS Tipo 3 coordenado':'Pesquisar DPS Tipo 2 / combinado, conforme aplicação';
 $('dpsAdvice').innerHTML=`<small>PERFIL DIDÁTICO DE PESQUISA</small><h2>${profile}</h2><p>Confirme no catálogo: Uc, Up, In, Imax, Iimp quando aplicável, polos, retaguarda e capacidade frente ao curto-circuito.</p>`;
 const uc=n($('uc').value),up=n($('up').value),uw=n($('uw').value),v=n($('vfn').value),src=$('dpsSource').value.trim(),why=$('dpsWhy').value.trim(),box=$('dpsCheck');let issues=[];if(uc&&uc<v)issues.push('Uc abaixo da tensão fase-neutro informada');if(up&&uw&&up>=uw)issues.push('Up não está abaixo de Uw');if(!src)issues.push('fonte/catálogo ausente');if(why.length<20)issues.push('justificativa muito curta');box.className='assist '+(issues.length?'warn':'ok');box.innerHTML=issues.length?'<b>Revisar:</b> '+issues.join(' • '):'<b>Triagem preenchida.</b> Ainda é necessário conferir aplicação e catálogo do fabricante.';
}
function requirements(){
 return [
  ['local','Ng, fonte e método',n($('ng').value)>0&&$('ngSource').value.trim().length>5&&$('ngMethod').value.trim().length>=15,'Informe Ng, referência exata e como o valor foi obtido.'],
  ['levantamento','Dimensões da edificação',dims().L>0&&dims().W>0&&dims().H>0,'Preencha L, W e H.'],
  ['risco','Conclusão de risco',$('riskText').value.trim().length>=30,'Escreva uma conclusão ≥ 30 caracteres.'],
  ['nivel','Classe justificada',!!$('lps').value&&$('lpsWhy').value.trim().length>=20,'Selecione a classe e justifique.'],
  ['captacao','Método justificado',$('captureWhy').value.trim().length>=20,'Justifique o método de captação.'],
  ['descidas','Descidas especificadas',$('downConductor').value.trim().length>2&&$('downNotes').value.trim().length>5,'Informe condutor e observações.'],
  ['separacao','Distância de separação orientada',(($('sepNote').value.trim().length>=10)||((n($('ki').value)>0&&n($('km').value)>0&&n($('kc').value)>0&&n($('sepL').value)>0)&&$('sepSource').value.trim().length>5&&$('sepPoint').value.trim().length>3)),'Calcule com origem documentada ou registre tecnicamente a pendência.'],
  ['bep','BEP documentado',$$('[data-bep]').filter(x=>x.checked).length>=3&&$('bepNotes').value.trim().length>5,'Marque elementos e registre observações.'],
  ['terra','Aterramento documentado',n($('rho').value)>0&&n($('rodN').value)>0,'Informe solo/eletrodos.'],
  ['dps','DPS documentado',$('dpsMaker').value.trim()&&$('dpsModel').value.trim()&&$('dpsSource').value.trim()&&$('dpsWhy').value.trim().length>=20,'Complete fabricante, modelo, fonte e justificativa.']
 ]}
function validate(){
 const r=requirements(),ok=r.filter(x=>x[2]).length,p=Math.round(ok/r.length*100);$('pct').textContent=p+'%';$('bar').style.width=p+'%';$('pend').textContent=p===100?'Pronto para revisão docente.':`${r.length-ok} pendência(s).`;$('finalTag').textContent=p===100?'Pronto para revisão':'Em andamento';
 $('validation').innerHTML=r.map(x=>`<div class="validation-row"><div><b>${x[1]}</b><small>${x[3]}</small></div><button class="btn ${x[2]?'ghost':''}" data-jump="${x[0]}">${x[2]?'ATINGIDO':'CORRIGIR'}</button></div>`).join('');$$('[data-jump]').forEach(b=>b.onclick=()=>go(b.dataset.jump));
}
function report(){
 const d=dims(),e=earthVals(),p=LPS[$('lps').value],s=p?Math.max(2,Math.ceil(2*(d.L+d.W)/p.down)):'—';
 $('report').innerHTML=`<h1>Caderno Técnico Didático — SPDA + BEP + Aterramento + DPS</h1><p><b>Projeto:</b> ${$('code').value||'—'} • <b>Equipe:</b> ${$('team').value||'—'}</p><p><b>Local:</b> ${$('city').value}/${$('uf').value} • Ng = ${$('ng').value||'—'} descargas/km²/ano • Fonte: ${$('ngSource').value||'—'}</p>
 <h2>1. Levantamento</h2><p>${fmt(d.L,1)} × ${fmt(d.W,1)} × ${fmt(d.H,1)} m • Área ${fmt(d.L*d.W,1)} m² • Uso ${$('use').value} • Cobertura ${$('roof').value}.</p>
 <h2>2. Risco</h2><div class="calc"><b>R ≤ RT</b></div><p>${$('riskText').value||'Conclusão não preenchida.'}</p>
 <h2>3. Nível de proteção</h2><p>Classe ${$('lps').value||'—'} • Origem: ${$('lpsOrigin').value} • ${$('lpsWhy').value||'Sem justificativa.'}</p>
 <h2>4. Captação</h2><p>Método: ${$('capture').value}. ${$('captureWhy').value||'Sem justificativa.'}</p>
 <h2>5. Descidas</h2><p>Estimativa preliminar: ${s}. Condutor: ${$('downConductor').value||'—'}. Observações: ${$('downNotes').value||'—'}.</p>
 <h2>6. Distância de separação</h2><p><b>Ponto analisado:</b> ${$('sepPoint').value||'—'} • <b>Meio:</b> ${$('kmMedium').value||'—'} • <b>Distribuição:</b> ${$('kcContext').value||'—'}.</p><p>kᵢ=${$('ki').value||'—'}; kₘ=${$('km').value||'—'}; k_c=${$('kc').value||'—'}; l=${$('sepL').value||'—'} m. Fonte: ${$('sepSource').value||'—'}.</p><p>${$('sepResult').textContent}</p><p>${$('sepNote').value||''}</p>
 <h2>7. BEP</h2><p>Elementos: ${$$('[data-bep]').filter(x=>x.checked).map(x=>x.dataset.bep).join(', ')}. ${$('bepNotes').value||''}</p>
 <h2>8. Aterramento</h2><div class="calc">R₁ ≈ ${fmt(e.R)} Ω • Associação didática ≈ ${fmt(e.Req)} Ω • ρ=${fmt(e.rho)} Ω·m • ${e.N} hastes de ${fmt(e.L,1)} m.</div><p>Fonte de ρ: ${$('rhoSource').value}.</p>
 <h2>9. DPS</h2><p>${$('dpsMaker').value||'—'} ${$('dpsModel').value||''} • ${$('dpsType').value} • Uc=${$('uc').value||'—'} V • Up=${$('up').value||'—'} kV • In=${$('in').value||'—'} kA • Imax=${$('imax').value||'—'} kA • Iimp=${$('iimp').value||'—'} kA • Retaguarda=${$('backup').value||'—'} A.</p><p>Fonte: ${$('dpsSource').value||'—'}. Justificativa: ${$('dpsWhy').value||'—'}.</p>
 <h2>10. Situação final</h2><p>Progresso de preenchimento: ${$('pct').textContent}. Documento educacional para revisão do docente.</p>`;
}
function state(){let bep={};$$('[data-bep]').forEach(x=>bep[x.dataset.bep]=x.checked);let o={};$$('input,select,textarea').forEach(x=>{if(x.id)o[x.id]=x.type==='checkbox'?x.checked:x.value});return{schema:'SPDA-V2.3-DISTANCIA-GUIADA-PEI',savedAt:new Date().toISOString(),fields:o,bep,ngSourceType:document.querySelector('input[name="ngSourceType"]:checked')?.value||'nbr',progress:$('pct').textContent}}
function save(){localStorage.setItem(STORE,JSON.stringify(state()));alert('Projeto salvo neste navegador.')}
function load(){try{let s=JSON.parse(localStorage.getItem(STORE)||'null');if(!s)return;Object.entries(s.fields||{}).forEach(([id,v])=>{if($(id))$(id).type==='checkbox'?$(id).checked=v:$(id).value=v});Object.entries(s.bep||{}).forEach(([k,v])=>{let x=document.querySelector(`[data-bep="${k}"]`);if(x)x.checked=v});if(s.ngSourceType){let r=document.querySelector(`input[name="ngSourceType"][value="${s.ngSourceType}"]`);if(r)r.checked=true}}catch(e){}}
function exportJson(){let a=document.createElement('a'),blob=new Blob([JSON.stringify(state(),null,2)],{type:'application/json'});a.href=URL.createObjectURL(blob);a.download=($('code').value||'SPDA')+'_SPDA_V2_1.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
$$('input,select,textarea').forEach(x=>x.addEventListener(x.type==='checkbox'||x.tagName==='SELECT'?'change':'input',recalc));
$('save').onclick=save;$('exportJson').onclick=exportJson;$('print').onclick=$('print2').onclick=()=>{report();go('relatorio');setTimeout(()=>print(),200)};
load();recalc();