/* Registros do observatório. Cada item distingue relato pessoal, fonte pública e situação editorial. */
const organizations = [
{name:"Governo Federal",sector:"Serviços essenciais",status:"partial",label:"Disputa judicial · fluxos distintos",href:"organizacoes/governo-federal.html",meta:"MPF pediu nome social como único nome na CIN e retirada do campo sexo; a União recorreu, o TRF1 suspendeu a liminar e o MPF contestou a suspensão. CPF e gov.br seguem fluxo próprio pela Receita Federal."},
{name:"Nubank",sector:"Finanças",status:"partial",label:"Em acompanhamento · falhas documentadas",href:"organizacoes/nubank.html",meta:"Nota oficial de março de 2025 e relatos públicos posteriores; consulte a cronologia."},
{name:"C6 Bank",sector:"Finanças",status:"enabling",label:"Relato pessoal favorável",meta:"Experiência pessoal da criadora do projeto. Não é auditoria independente."},
{name:"PicNic (GnosisPay)",sector:"Finanças",status:"enabling",label:"Relato pessoal favorável",meta:"Experiência pessoal da criadora do projeto; fluxos específicos ainda não detalhados publicamente."},
{name:"Ripio",sector:"Finanças",status:"enabling",label:"Relato pessoal favorável",meta:"Experiência pessoal da criadora do projeto. Não é auditoria independente."},
{name:"Mercado Pago",sector:"Finanças",status:"ignoring",label:"Violação documentada judicialmente",href:"organizacoes/mercado-pago.html",meta:"TJDFT majorou indenização por uso de nome anterior em registros bancários; há relatos posteriores."},
{name:"Vivo",sector:"Telecomunicações",status:"ignoring",label:"Relatos públicos de falhas cadastrais",href:"organizacoes/vivo.html",meta:"Relatos de junho e outubro de 2026 sobre retorno ou manutenção do nome anterior."},
{name:"Claro",sector:"Telecomunicações",status:"ignoring",label:"Decisões judiciais documentadas",href:"organizacoes/claro.html",meta:"Decisões noticiadas envolvendo indenizações por desrespeito ao nome social."},
{name:"ClickBus",sector:"Transporte e viagens",status:"partial",label:"Caso relatado envolvendo transportadora",href:"organizacoes/clickbus.html",meta:"Relato de impedimento de embarque em viagem da Viação Cometa; responsabilidade da plataforma não estabelecida."},
{name:"Eucatur",sector:"Transporte e viagens",status:"ignoring",label:"Experiência pessoal negativa · atendimento com espera",href:"organizacoes/eucatur.html",meta:"Relato da criadora: funcionário precisou consultar o gerente, e o atendimento levou pelo menos 15 minutos para tratar do uso do nome social."},
{name:"Catarinense",sector:"Transporte e viagens",status:"ignoring",label:"Experiência pessoal negativa · detalhes pendentes",meta:"Experiência negativa relatada pela criadora; contexto e etapas do atendimento ainda serão documentados."},
{name:"Mercado Livre",sector:"Comércio e entregas",status:"ignoring",label:"Relatos públicos de falhas",href:"organizacoes/mercado-livre.html",meta:"Relatos sobre nome anterior em entregas e comunicações; empresa e fluxo devem ser distinguidos."},
{name:"iFood",sector:"Comércio e entregas",status:"enabling",label:"Relato favorável",meta:"Apontamento histórico do projeto; fonte e fluxo ainda precisam ser detalhados."},
{name:"Rappi",sector:"Comércio e entregas",status:"enabling",label:"Relato favorável",meta:"Apontamento histórico do projeto; fonte e fluxo ainda precisam ser detalhados."},
{name:"Acerto.com.br",sector:"Finanças",status:"enabling",label:"Relato pessoal favorável",meta:"Experiência pessoal da criadora do projeto. Não é auditoria independente."},
{name:"Zippi",sector:"Finanças",status:"enabling",label:"Relato pessoal favorável",meta:"Experiência pessoal da criadora do projeto. Não é auditoria independente."},
{name:"Enel",sector:"Serviços essenciais",status:"redeemed",label:"Redimida · correção relatada pessoalmente",href:"organizacoes/enel.html",meta:"Classificação baseada em experiência pessoal da criadora; histórico e escopo da correção devem permanecer transparentes."},
{name:"Dr. Consulta",sector:"Saúde",status:"enabling",label:"Relato favorável",meta:"Apontamento histórico do projeto; fonte e fluxo ainda precisam ser detalhados."}
];
const list=document.querySelector("#organization-list");
const search=document.querySelector("#organization-search");
const sector=document.querySelector("#sector-filter");
const status=document.querySelector("#status-filter");
const form=document.querySelector("#busca");
function renderOrganizations(){
 const query=search.value.trim().toLocaleLowerCase("pt-BR");
 const results=organizations.filter(item=>
  item.name.toLocaleLowerCase("pt-BR").includes(query)&&
  (!sector.value||item.sector===sector.value)&&(!status.value||item.status===status.value));
 if(!results.length){list.innerHTML='<p class="empty-message">Nenhuma organização encontrada com esses filtros. Tente outra busca.</p>';return;}
 list.innerHTML=results.map(item=>{
  const content=`<div><span class="organization-name">${item.name}</span><div class="organization-sector">${item.sector}</div></div><div class="organization-status"><span class="status-dot" aria-hidden="true"></span><span>${item.label}</span></div><p class="organization-meta">${item.meta}</p>`;
  return item.href
   ? `<a class="organization-row organization-row-link status-${item.status}" href="${item.href}" aria-label="Ver histórico de ${item.name}">${content}</a>`
   : `<article class="organization-row status-${item.status}">${content}</article>`;
 }).join("");
}
form.addEventListener("submit",event=>{event.preventDefault();renderOrganizations();document.querySelector("#diretorio").scrollIntoView({behavior:"smooth"});});
search.addEventListener("input",renderOrganizations);sector.addEventListener("change",renderOrganizations);status.addEventListener("change",renderOrganizations);
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector("#primary-nav");
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")==="true";menu.setAttribute("aria-expanded",String(!open));nav.classList.toggle("is-open",!open);});
nav.addEventListener("click",event=>{if(event.target.closest("a")){menu.setAttribute("aria-expanded","false");nav.classList.remove("is-open");}});
renderOrganizations();
