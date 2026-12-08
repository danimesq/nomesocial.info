/* Registros iniciais transcritos de Tasks.txt: apontamentos históricos, não auditorias atuais. */
const organizations = [
{name:"Nubank",sector:"Finanças",status:"partial",label:"Histórico de falhas e relatos",href:"organizacoes/nubank.html"},
{name:"C6 Bank",sector:"Finanças",status:"enabling",label:"Relato favorável"},
{name:"Vivo",sector:"Telecomunicações",status:"ignoring",label:"Relato de dificuldade"},
{name:"Claro",sector:"Telecomunicações",status:"ignoring",label:"Relato de dificuldade"},
{name:"ClickBus",sector:"Transporte e viagens",status:"ignoring",label:"Relato de dificuldade"},
{name:"iFood",sector:"Comércio e entregas",status:"enabling",label:"Relato favorável"},
{name:"Rappi",sector:"Comércio e entregas",status:"enabling",label:"Relato favorável"},
{name:"Dr. Consulta",sector:"Saúde",status:"enabling",label:"Relato favorável"}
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
 list.innerHTML=results.map(item=>`<article class="organization-row status-${item.status}"><div>${item.href ? `<a class="organization-name organization-name-link" href="${item.href}">${item.name}</a>` : `<span class="organization-name">${item.name}</span>`}<div class="organization-sector">${item.sector}</div></div><div class="organization-status"><span class="status-dot" aria-hidden="true"></span><span>${item.label}</span></div><p class="organization-meta">Apontamento preliminar do planejamento do projeto; ainda requer verificação datada e fonte específica.</p></article>`).join("");
}
form.addEventListener("submit",event=>{event.preventDefault();renderOrganizations();document.querySelector("#diretorio").scrollIntoView({behavior:"smooth"});});
search.addEventListener("input",renderOrganizations);sector.addEventListener("change",renderOrganizations);status.addEventListener("change",renderOrganizations);
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector("#primary-nav");
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")==="true";menu.setAttribute("aria-expanded",String(!open));nav.classList.toggle("is-open",!open);});
nav.addEventListener("click",event=>{if(event.target.closest("a")){menu.setAttribute("aria-expanded","false");nav.classList.remove("is-open");}});
renderOrganizations();
