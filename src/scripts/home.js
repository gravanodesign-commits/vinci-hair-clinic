/* ============ Content (from Figma: Vinci Hair Clinic — New Website) ============ */
const IMG = h => `/assets/img/${h}.jpg`;
const ICON = n => `/assets/icons/${n.replace(/^icon\//,'').replace(/\//g,'-')}.svg`;
const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/&/g,' ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const P = (t,d,c,img,href) => ({t,d,c,img,href});

const pin='icon/menu/clinic-pin';
const clinic = (region,name,addr,img) => ({label:name, icon:pin, href:`/clinics/${region}/${slug(name)}`, p:P(`Vinci Hair Clinic ${name.replace(' - ',' – ')}`, addr, `View ${name.replace(' - ',' – ')} clinic`, img, `/clinics/${region}/${slug(name)}`)});

const MENUS = {
  hair:{ label:'Hair Loss Solutions', cols:3, items:[
    {title:'Male Hair Loss', desc:'Advanced solutions for fuller, healthier hair.', icon:'icon/service/male-hair-loss', href:'/male-hair-loss',
      p:P('Solutions for Male Hair Loss','From FUE hair transplants to non-surgical treatments, our specialists build a plan around your hair loss pattern and goals.','Explore men’s treatments','241d877d2d1d80326dd0e16f7669fc2699f52c08','/male-hair-loss'),
      links:[
        {label:'Hair Transplant',icon:'icon/service/hair-transplant',href:'/hair-transplant',p:P('Natural, Permanent Results','Our FUE hair transplants move healthy follicles to thinning areas, planned around your hairline and goals by specialist surgeons.','Explore hair transplant','6031fdf2edfe2ef7d00fa3c27eea9cd0aeb98862')},
        {label:'Beard Transplant',icon:'icon/service/beard-transplant',href:'/beard-transplant',p:P('A Fuller, Defined Beard','Fill patchy areas and shape your beard line with grafts taken from your own hair, for a natural look.','Explore beard transplant','e1e598232173453b4af263ded6bedb1e45e80369')},
        {label:'Mesotherapy Treatment',icon:'icon/service/mesotherapy',href:'/mesotherapy',p:P('Nourish Hair From Within','Micro-injections of vitamins and nutrients into the scalp help support stronger, healthier hair growth.','Explore mesotherapy','8f9be60eebb75d140d9283438d757cb116209ae6')},
        {label:'Platelet-Rich Plasma Treatment',icon:'icon/service/prp',href:'/prp',p:P('Your Body’s Own Growth Factors','Platelet-rich plasma from a small blood sample is applied to the scalp to help stimulate thinning follicles.','Explore PRP treatment','bd2ff1b7c143f2327f01e81c33100a864c8f640d')},
        {label:'Micro Scalp Pigmentation',icon:'icon/service/micro-scalp-pigmentation',href:'/micro-scalp-pigmentation',p:P('The Look of Fuller Hair, Instantly','Micro Scalp Pigmentation recreates the appearance of follicles to add density, with a five-year warranty.','Explore MSP','b24bb410c1ee23f4d911f84574d7d08a06e0e3b0')},
        {label:'Laser Cap',icon:'icon/service/laser-cap',href:'/laser-cap',p:P('Hair Care You Can Do at Home','Low-level laser therapy in a discreet cap, designed to support hair growth with regular use at home.','Explore the Laser Cap','9a1b06bc0a05cb698a093fd2c5e6d9b033029755')}]},
    {title:'Female Hair Loss', desc:'Personalised solutions for hair restoration.', icon:'icon/service/female-hair-loss', href:'/female-hair-loss',
      p:P('Solutions for Female Hair Loss','Thinning hair affects women differently. Our specialists offer transplants and treatments planned around female hair loss.','Explore women’s treatments','dd285c80175a647fe39a1edd2e03e4f8ade960a9','/female-hair-loss'),
      links:[
        {label:'Hair Transplant',icon:'icon/service/hair-transplant',href:'/female-hair-transplant',p:P('Hair Transplants for Women','Restore density along the parting and hairline with a treatment planned around female hair loss patterns.','Explore hair transplant','2391db71a925963052d0d19e050af65ee7697204')},
        {label:'Eyebrow Transplant',icon:'icon/service/eyebrow-transplant',href:'/eyebrow-transplant',p:P('Fuller, Natural Brows','Restore thin or over-plucked eyebrows with individually placed grafts that grow like your own.','Explore eyebrow transplant','2fa733e85cbf75537e713c5277e11e639396940d')},
        {label:'Mesotherapy Treatment',icon:'icon/service/mesotherapy',href:'/mesotherapy',p:P('Nourish Hair From Within','Micro-injections of vitamins and nutrients into the scalp help support stronger, healthier hair growth.','Explore mesotherapy','ebb3684bb2db1911cb23045198bbfc219b3ac83a')},
        {label:'Platelet-Rich Plasma Treatment',icon:'icon/service/prp',href:'/prp',p:P('Your Body’s Own Growth Factors','Platelet-rich plasma from a small blood sample is applied to the scalp to help stimulate thinning follicles.','Explore PRP treatment','051c311686121c38a01da078cceb1c0d77a50b02')},
        {label:'Micro Scalp Pigmentation',icon:'icon/service/micro-scalp-pigmentation',href:'/micro-scalp-pigmentation',p:P('The Look of Fuller Hair, Instantly','Micro Scalp Pigmentation recreates the appearance of follicles to add density, with a five-year warranty.','Explore MSP','fb920df1143fe4cb6b7c30d0db54baa547a0d9d6')},
        {label:'Laser Cap',icon:'icon/service/laser-cap',href:'/laser-cap',p:P('Hair Care You Can Do at Home','Low-level laser therapy in a discreet cap, designed to support hair growth with regular use at home.','Explore the Laser Cap','304b523aad8cf0ebcf5d8d01a7a6c8d58785e0f7')}]},
    {title:'Hair Growth Products', desc:'Supporting stronger, healthier hair growth.', icon:'icon/service/hair-growth-products', href:'/hair-growth-products',
      p:P('Hair Growth Products','Products recommended by Vinci specialists to support healthy hair and protect your results at home.','Shop all products','857072abad601ea4e1a822e9f77453a1beeefbe2','/hair-growth-products'),
      links:[
        {label:'Vitruvian Line',icon:'icon/service/product-pump',href:'/products/vitruvian-line',p:P('The Vitruvian Line','Vinci’s own hair care range, created to support your results before and after treatment.','Shop the Vitruvian Line','7fd63a35ec45957f414dea37f878322df4149310')},
        {label:'Maxogaine Forte',icon:'icon/service/hair-growth-products',href:'/products/maxogaine-forte',p:P('Maxogaine Forte','A topical solution designed to support hair growth as part of your treatment plan.','Shop Maxogaine Forte','e2192164f5dd33108976e0a01af4483f930776e1')},
        {label:'Maxogaine for Women',icon:'icon/service/hair-growth-products',href:'/products/maxogaine-for-women',p:P('Maxogaine for Women','A topical solution formulated for women, to support hair growth as part of your treatment plan.','Shop Maxogaine for Women','e2192164f5dd33108976e0a01af4483f930776e1')},
        {label:'Minoxidil',icon:'icon/service/hair-growth-products',href:'/products/minoxidil',p:P('Oral Minoxidil','Low-dose oral minoxidil, prescribed by our doctors where suitable, to help slow hair loss and support regrowth.','Learn about Oral Minoxidil','b4f08b28dcb20a6d345f3a00d97f970127108df4')},
        {label:'Dutasteride',icon:'icon/service/product-capsule',href:'/products/dutasteride',p:P('Dutasteride','A prescription treatment for hair loss, available after a consultation with a Vinci doctor.','Learn about Dutasteride','d15c341b0feda18ee7338f85d4627f885f5247fe')},
        {label:'Tricho-Science Line',icon:'icon/service/product-pump',href:'/products/tricho-science',p:P('Tricho-Science Line','A professional scalp and hair care range to keep your results healthy every day.','Shop Tricho-Science','8186ad08a67ba23eb8fc46bb81f1ed1939959efd')}]}
  ]},
  clinics:{ label:'Our Clinics', cols:3, items:[
    {title:'United Kingdom', desc:'Harley Street expertise in cities nationwide.', icon:'icon/region/united-kingdom', href:'/clinics/uk',
      p:P('18 Clinics Across the UK','From our Harley Street headquarters to Aberdeen, find specialist hair restoration close to you.','Find your nearest clinic','30e56de04101b270ccfca1764ea441aa39921558','/clinics/uk'),
      links:[['London','130 Harley Street, London, W1G 7JU','30e56de04101b270ccfca1764ea441aa39921558'],['Aberdeen','7 Queen’s Gardens, Aberdeen, AB15 4YD','b204866f22bab1f33283ad6971a77121bebc9a9d'],['Belfast','Cathedral Quarter, 3rd Floor, Arnott House, Belfast, BT1 1LU','470812d74e019110af44793f200b418eb32608ed'],['Birmingham','156 Great Charles Street, Birmingham, B3 3HN','c2b195e010d458669ed4f901c8501d168f2b47a4'],['Brentwood','3 Jubilee House, Warley, Brentwood, CM13 3FR','b204866f22bab1f33283ad6971a77121bebc9a9d'],['Bristol','Castlemead, Lower Castle Street, Bristol, BS1 3AG','3ec11e2b4cfbbb074a0b7ee00dde68e7acce7b76'],['Cambridge','Wellington House, East Road, Cambridge, CB1 1BH','434029918f3cf0629816d6d43fc5543de5f4c27e'],['Cardiff','1 Capital Quarter, Tyndall Street, Cardiff, CF10 4QB','d200610a181d9e6505a7869e273d6282a49cd43f'],['Edinburgh','7 N St David Street, Edinburgh, EH2 1AW','0b9eb2f40ae7e838d1bec1288c2e03d7a074fa9d'],['Exeter','The Senate, Southernhay Gardens, Exeter, EX1 1UG','f3fb91f5fc7ee1ca6205cf47b53bdd2e870afa61'],['Glasgow','24 St Enoch Square, Glasgow, G1 4DB','b0a554ca4f8bdd8a36eeccca22fde73200a494d2'],['Leeds','The Pinnacle, 67 Albion Street, Leeds, LS1 5HH','286410a24541eef1370cd8f36eb0faff45a3033e'],['Liverpool','Horton House, Exchange Flags, Liverpool, L2 3PF','896bf651ab4e9378301e8251c16ba63f4f229d71'],['Manchester','4th Floor, 1 St Ann Street, Manchester, M2 7LR','1151dd513129c18e8d9057c8f4184436d6020097'],['Newcastle','38 Collingwood St, Newcastle upon Tyne, NE1 1JF','44242b181a6be65ed68ab624a44499023f15cdde'],['Nottingham','Address to be confirmed','286410a24541eef1370cd8f36eb0faff45a3033e'],['Sheffield','Acero Works, 1 Concourse Way, Sheffield, S1 2BJ','00c393ca9ccd461da4250cdd6e5b6db8ed499236'],['Southampton','Cumberland House, Grosvenor Square, Southampton, SO15 2BG','b68036c8fc59e197979aea1e2a0b5379e0bb2501'],['Tunbridge Wells','6 Vale Avenue, Tunbridge Wells, TN1 1DJ','e43e0e5dc08e1a550770a4904fcd223e7a94e922'],['York','Address to be confirmed','286410a24541eef1370cd8f36eb0faff45a3033e']].map(c=>clinic('uk',...c))},
    {title:'Europe', desc:'Trusted hair restoration in Ireland and Spain.', icon:'icon/region/europe', href:'/clinics/europe',
      p:P('Vinci in Europe','Clinics in Málaga, Madrid and Dublin, following the same protocols as our Harley Street headquarters.','View European clinics','30e56de04101b270ccfca1764ea441aa39921558','/clinics/europe'),
      links:[['Málaga','Av. de Andalucía, 11, 29002 Málaga, España','690b0e6f1ccddf3d4ca2b63ef8f70a417f4d0609'],['Madrid','Calle de las Delicias, 03, 28045 Madrid, España','79fa15c78558dcb371645fd49c65774629583b57'],['Dublin','28–32 Pembroke Street Upper, Dublin, D02 NT28','889585e7fa59724cffc41194dbbe9ee09865f3fb']].map(c=>clinic('europe',...c))},
    {title:'South America', desc:'Leading hair restoration clinics across Brazil.', icon:'icon/region/south-america', href:'/clinics/south-america',
      p:P('Vinci in Brazil','Clinics across Brazil, from São Paulo to João Pessoa, delivering the Vinci standard of care.','View Brazilian clinics','30e56de04101b270ccfca1764ea441aa39921558','/clinics/south-america'),
      links:[['São Paulo - Alphaville','Avenida Copacabana, 112 – Alphaville, Barueri – SP','3bf97984f6851d6f202385b281ace3cb1cd835b5'],['São Paulo - Brooklin','Avenida das Nações Unidas, 12399 – Brooklin Paulista, São Paulo – SP','3a16a640b371343257a2c765c0892e1f2a56c0e2'],['São Paulo - Vila Olímpia','Address to be confirmed','3a16a640b371343257a2c765c0892e1f2a56c0e2'],['São Paulo - Tatuapé','Rua Itapeti, 692 – Tatuapé, São Paulo – SP','44352c75a05a4e7d2a214154e0be95ec6f2ab365'],['São Paulo - Santo André','Avenida Portugal, 1285 – Centro, Santo André – SP','bc3491858d87dcc7b5e3a42ad1160f9a6aa2e483'],['São Paulo - Campinas','Avenida Barão de Itapura, 610 – Vila Itapura, Campinas – SP','10f1785243c1baa54c4132f6322390b829d1856d'],['São Paulo - Ribeirão Preto','Avenida Presidente Vargas, 1265 – Jardim América, Ribeirão Preto – SP','21fe4dcf6bf4b8363e044ebb585d05aeb3299581'],['São Paulo - Santos','Rua São Paulo, 41 – Vila Belmiro, Santos – SP','ffae4a045804b6f26bbf0544e4b6585c1d56ab89'],['Rio de Janeiro - Barra da Tijuca','Avenida das Américas, 3500 – Barra da Tijuca, Rio de Janeiro – RJ','6163f4f517fe618571dbb497df3989bebcf3dd4b'],['Santa Catarina - Itajaí','Rua Carlos Hugo Praun, 128 – Centro, Itajaí – SC','12beb0f4efc82856e0eefa78db23ade874d3d453'],['Paraná - Foz do Iguaçu','Avenida República Argentina, 2256 – Maracanã, Foz do Iguaçu – PR','064fb276b00ef48796966738387176829586eb1c'],['Paraná - Cascavel','Address to be confirmed','064fb276b00ef48796966738387176829586eb1c'],['Distrito Federal - Brasília','SCN Quadra 1, Brasília Trade Center – Asa Norte, Brasília – DF','01d2b9960ef47d58bb60f070408e6875c325db73'],['Paraíba - João Pessoa','Rua Presidente Kennedy, 45 – Tambauzinho, João Pessoa – PB','a5e8b8853db39c346b8b4e7d53b5880e085f6901']].map(c=>clinic('south-america',...c))},
    {title:'Africa', desc:'Expert hair restoration in Nigeria and Ghana.', icon:'icon/region/africa', href:'/clinics/africa',
      p:P('Vinci in Africa','Clinics in Lagos, Abuja and Accra, bringing specialist hair restoration to West Africa.','View African clinics','30e56de04101b270ccfca1764ea441aa39921558','/clinics/africa'),
      links:[['Lagos','3b Adekunle Lawal Road, Ikoyi','4eb425a209140e992ca138653367f1d22ba20c41'],['Abuja','1st Floor, CVS Plaza, Plot 145, Ademola Adetokunbo Crescent, Wuse 2','de370bff7ed973dd5bbed19c1a2d915a1b4aeec3'],['Accra','23 Independence Avenue, Afrikoko Leisure Complex, Kanda','6293d584325508776164504f431544a94e5c0df7']].map(c=>clinic('africa',...c))},
    {title:'Middle East', desc:'Clinics in Dubai, Abu Dhabi and Beirut.', icon:'icon/region/middle-east', href:'/clinics/middle-east',
      p:P('Vinci in the Middle East','Clinics in Dubai, Abu Dhabi and Beirut, offering the same specialist care as every Vinci clinic.','View Middle East clinics','30e56de04101b270ccfca1764ea441aa39921558','/clinics/middle-east'),
      links:[['Dubai','Saba 1, Suite 2804, Cluster E, Jumeirah Lake Towers','efeccc05f13bec659a195f4bca315cd8e88e1aa1'],['Abu Dhabi','Rixos Marine, Marina Mall Ring Rd, Al Kasir, Al Marina','f49f57dfb6b72b1f496101f6bc58387e5c8a1bda'],['Beirut','Antelias-Naccache Old Street, Advanced Eye Care Building','7aeac7ab375f6fb1bf09368193d0acc742578100']].map(c=>clinic('middle-east',...c))},
    {title:'North America', desc:'Our clinic in Miami, USA.', icon:'icon/region/middle-east', href:'/clinics/usa',
      p:P('Vinci in North America','Our Miami clinic offers the same specialist care and Harley Street standards as every Vinci clinic.','View North America clinics','30e56de04101b270ccfca1764ea441aa39921558','/clinics/usa'),
      links:[['Miami','Address to be confirmed','efeccc05f13bec659a195f4bca315cd8e88e1aa1']].map(c=>clinic('usa',...c))}
  ]},
  info:{ label:'Information', cols:2, items:[
    ['Why Choose Vinci','Harley Street standards in every clinic.','icon/ui/shield-check','/about/why-choose-vinci',['Why Patients Choose Vinci','Specialist surgeons, Harley Street standards and lifetime aftercare — the same quality in every Vinci clinic worldwide.','Why choose Vinci']],
    ['Team Members','Meet the doctors behind your care.','icon/menu/team-members','/about/team',['The People Behind Every Result','Since 2006, our specialists have helped more than 100,000 patients regain their confidence. Get to know the team, our foundation and how to work with us.','Meet our team']],
    ['Vinci Franchise','Open a Vinci clinic with a proven global brand.','icon/menu/franchise','/franchise',['Grow With a Proven Global Brand','Join a network trusted by more than 100,000 patients. Our franchise model gives you proven clinical protocols, training and ongoing support.','Explore franchise opportunities']],
    ['Vinci Foundation','Free hair restoration for people in need.','icon/menu/foundation','/foundation',['Restoring Confidence, Giving Back','The Vinci Foundation offers free hair restoration to people in need, through clinics across our international network.','Learn about the Foundation']],
    ['Vinci Academy','Training in Vinci’s hair restoration techniques.','icon/menu/academy','/academy',['Learn From the Specialists','Hands-on training in Vinci’s hair restoration techniques, taught by the doctors who perform them every day.','Discover the Academy']],
    ['Collaboration Proposal Form','Partner with us on projects and campaigns.','icon/menu/proposal-form','/collaboration-proposal',['Let’s Work Together','Brands, creators and partners: tell us about your idea and our team will get back to you.','Send a proposal']],
    ['FAQs','Answers to common hair loss questions.','icon/menu/faqs','/faqs',['Your Questions, Answered','From costs and recovery to results and aftercare, find clear answers to the questions patients ask most.','Read the FAQs']],
    ['Finance','Flexible monthly payment plans.','icon/ui/chart','/finance',['Pay Monthly with Vinci','Spread the cost of your treatment with flexible monthly payment plans, and check your rate before you book.','Explore finance options']],
    ['Contact Us','Speak to our team or book a consultation.','icon/menu/contact','/contact',['We’re Here to Help','Speak to our team, find your nearest clinic or book a consultation with a specialist.','Get in touch']]
  ].map(([title,desc,icon,href,[t,d,c]])=>({title,desc,icon,href,p:P(t,d,c,'26b08247434f2cbe7da7810ad8b3bb9fedb072bb',href)}))}
};
const LANGS=[['English','uk','/','en'],['Português','br','/pt/','pt'],['Español','es','/es/','es'],['Français','fr','/fr/','fr']];

/* ============ Helpers ============ */
const el=(tag,attrs={},html='')=>{const n=document.createElement(tag); for(const[k,v] of Object.entries(attrs)) n.setAttribute(k,v); n.innerHTML=html; return n;};
const arrowSvg='<span class="arrow-slot"><svg class="arrow" viewBox="0 0 16 16"><path fill="currentColor" d="M11.4333 8.5H3.16667C3.02223 8.5 2.90001 8.45555 2.80001 8.36667C2.71112 8.26667 2.66667 8.14444 2.66667 8C2.66667 7.85555 2.71112 7.73333 2.80001 7.63333C2.90001 7.54444 3.02223 7.5 3.16667 7.5H11.4333L7.65001 3.71666C7.55001 3.61666 7.50001 3.5 7.50001 3.36666C7.50001 3.23333 7.55001 3.11666 7.65001 3.01666C7.75001 2.91666 7.86667 2.86666 8.00001 2.86666C8.13334 2.86666 8.25001 2.91666 8.35001 3.01666L12.9833 7.65C13.0389 7.70555 13.0778 7.76111 13.1 7.81667C13.1222 7.87222 13.1333 7.93333 13.1333 8C13.1333 8.06667 13.1222 8.12778 13.1 8.18333C13.0778 8.23889 13.0389 8.29444 12.9833 8.35L8.35001 12.9833C8.25001 13.0833 8.13334 13.1333 8.00001 13.1333C7.86667 13.1333 7.75001 13.0833 7.65001 12.9833C7.55001 12.8833 7.50001 12.7667 7.50001 12.6333C7.50001 12.5 7.55001 12.3833 7.65001 12.2833L11.4333 8.5Z"/></svg></span>';
const chevSvg='<svg class="chev" viewBox="0 0 16 16"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const iconImg=n=>`<img class="icon" src="${ICON(n)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`;

/* ============ Desktop mega menus ============ */
function renderPreview(box,p){
  const img=box.querySelector('.preview__img'); const src=IMG(p.img);
  if(img.getAttribute('src')!==src){ img.style.opacity=.4; img.onload=()=>img.style.opacity=1; img.src=src; }
  box.querySelector('.preview__title').textContent=p.t;
  box.querySelector('.preview__desc').textContent=p.d;
  const cta=box.querySelector('.preview__cta'); cta.firstChild.textContent=p.c; cta.href=p.href||'#';
}
const intent=(node,fn)=>{let t;node.addEventListener('mouseenter',()=>{t=setTimeout(fn,90)});node.addEventListener('mouseleave',()=>clearTimeout(t));node.addEventListener('focus',fn);};
function buildMega(key){
  const M=MENUS[key], host=document.querySelector(`[data-mega="${key}"]`);
  const inner=el('div',{class:'panel__inner'+(M.cols===2?' panel__inner--2':'')});
  const left=el('div',{class:'col'}), rows=el('div',{class:'rows',role:'list'}); left.append(rows);
  const mid=M.cols===3?el('div',{class:'col'}):null; const links=mid?el('div',{class:'links'}):null; if(mid) mid.append(links);
  const right=el('div',{class:'col preview'},`<img class="preview__img" alt="" decoding="async"><div class="preview__body"><p class="preview__title"></p><p class="preview__desc"></p><a class="preview__cta" href="#">x<svg class="cta-ico" viewBox="0 0 20 20"><path fill="currentColor" d="M9.77083 12.5417C9.70139 12.5139 9.63194 12.4653 9.5625 12.3958L5.4375 8.27083C5.3125 8.14583 5.25 8 5.25 7.83333C5.26389 7.65278 5.33333 7.5 5.45833 7.375C5.58333 7.25 5.73611 7.1875 5.91667 7.1875C6.08333 7.1875 6.22917 7.25 6.35417 7.375L10 11.0417L13.6667 7.375C13.7917 7.25 13.9375 7.19444 14.1042 7.20833C14.2708 7.20833 14.4167 7.27083 14.5417 7.39583C14.6667 7.52083 14.7292 7.66667 14.7292 7.83333C14.7292 8.01389 14.6667 8.16667 14.5417 8.29167L10.4375 12.3958C10.3681 12.4653 10.2986 12.5139 10.2292 12.5417C10.1597 12.5694 10.0833 12.5833 10 12.5833C9.91667 12.5833 9.84028 12.5694 9.77083 12.5417Z"/></svg></a></div>`);
  M.items.forEach((it,i)=>{
    const r=el('a',{class:'row',href:it.href,role:'listitem','data-i':i},`<span class="row__icon">${iconImg(it.icon)}</span><span class="row__text"><span class="row__title">${it.title}</span><span class="row__desc">${it.desc}</span></span>`);
    const activate=()=>{ rows.querySelectorAll('.row').forEach(x=>x.classList.toggle('is-active',x===r)); if(links) renderLinks(it); renderPreview(right,it.p); };
    intent(r,activate);
    rows.append(r); if(i===0) setTimeout(activate);
  });
  function renderLinks(it){
    links.innerHTML=''; links.scrollTop=0;
    it.links.forEach(l=>{
      const a=el('a',{class:'link',href:l.href},`${iconImg(l.icon)}<span>${l.label.replace(' - ',' – ')}</span>${arrowSvg}`);
      const on=()=>{ links.querySelectorAll('.link').forEach(x=>x.classList.toggle('is-active',x===a)); renderPreview(right,{...l.p,href:l.href}); };
      intent(a,on);
      links.append(a);
    });
  }
  inner.append(left); if(mid) inner.append(mid); inner.append(right);
  const panel=el('div',{class:'panel'}); panel.append(inner); host.append(panel);
}
Object.keys(MENUS).forEach(buildMega);

const header=document.getElementById('header');
let openKey=null, closeT=null;
const setLight=()=>header.classList.toggle('is-light', window.scrollY>10 || !!openKey || langOpen);
function openMega(key){
  clearTimeout(closeT);
  document.querySelectorAll('.mega').forEach(m=>m.classList.toggle('is-open',m.dataset.mega===key));
  document.querySelectorAll('.nav__item[data-menu]').forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.menu===key)));
  openKey=key; setLight();
}
function closeMega(delay=150){
  clearTimeout(closeT);
  closeT=setTimeout(()=>{ document.querySelectorAll('.mega').forEach(m=>m.classList.remove('is-open')); document.querySelectorAll('.nav__item[data-menu]').forEach(b=>b.setAttribute('aria-expanded','false')); openKey=null; setLight(); },delay);
}
document.querySelectorAll('.nav__item').forEach(b=>{
  b.addEventListener('mouseenter',()=> b.dataset.menu?openMega(b.dataset.menu):closeMega(0));
  b.addEventListener('click',e=>{ if(!b.dataset.menu) return; e.preventDefault(); openKey===b.dataset.menu?closeMega(0):openMega(b.dataset.menu); });
});
document.querySelector('.nav').addEventListener('mouseleave',()=>closeMega());
document.querySelectorAll('.mega').forEach(m=>{ m.addEventListener('mouseenter',()=>clearTimeout(closeT)); m.addEventListener('mouseleave',()=>closeMega()); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ closeMega(0); closeLang(); closeDrawer(); } });

/* language */
let langOpen=false; const langBtn=document.getElementById('langBtn'), langMenu=document.getElementById('langMenu');
document.getElementById('langList').innerHTML=LANGS.map(([n,f,h,c])=>`<a class="link" href="${h}" hreflang="${c}" ${c==='en'?'aria-current="true"':''}><img class="flag flag--20" src="/assets/flags/${f}.svg" alt=""><span>${n}</span>${c==='en'?'<svg class="arrow" viewBox="0 0 16 16" fill="none" stroke="#BC955C" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"/></svg>':''}</a>`).join('');
function closeLang(){ langOpen=false; langMenu.classList.remove('is-open'); langBtn.setAttribute('aria-expanded','false'); setLight(); }
langBtn.addEventListener('click',e=>{ e.stopPropagation(); langOpen=!langOpen; langMenu.classList.toggle('is-open',langOpen); langBtn.setAttribute('aria-expanded',String(langOpen)); if(langOpen) closeMega(0); setLight(); });
document.addEventListener('click',e=>{ if(langOpen && !langMenu.contains(e.target)) closeLang(); });
window.addEventListener('scroll',setLight,{passive:true}); setLight();

/* ============ Mobile drawer (drill-down) ============ */
const views=document.getElementById('views'), drawer=document.getElementById('drawer'), burger=document.getElementById('burger');
const stack=[];
function view(id,title,backTo,body){
  const v=el('section',{class:'view','data-view':id});
  v.innerHTML=`<div class="view__scroll">${backTo?`<button class="back" data-back>${chevSvg}Back</button><h2 class="view__title">${title}</h2>`:''}${body}</div>${id==='root'?`<div class="drawer__foot"><div class="drawer__lang">${LANGS.map(([n,f,h,c])=>`<a href="${h}" hreflang="${c}" ${c==='en'?'aria-current="true"':''}><img class="flag flag--20" src="/assets/flags/${f}.svg" alt="">${n}</a>`).join('')}</div><a class="btn btn--primary" href="/evaluation">Book an evaluation</a></div>`:''}`;
  views.append(v); return v;
}
const row=(label,target,href)=> target?`<button class="navrow" data-go="${target}">${label}${chevSvg}</button>`:`<a class="navrow" href="${href}">${label}</a>`;
const mlink=(l,icon,href)=>`<a class="mlink" href="${href}">${iconImg(icon)}<span>${l}</span>${arrowSvg}</a>`;
view('root','',null, row('Hair Loss Solutions','hair')+row('Our Clinics','clinics')+row('Results',null,'/results')+row('Information','info')+row('Blog',null,'/blog')+row('Online Store',null,'https://store.vincihairclinic.com/uk'));
['hair','clinics'].forEach(k=>{
  const M=MENUS[k];
  view(k,M.label,'root', M.items.map((it,i)=>mlink(it.title,it.icon,'#').replace('href="#"',`href="#" data-go="${k}-${i}"`)).join(''));
  M.items.forEach((it,i)=> view(`${k}-${i}`,it.title,k, it.links.map(l=>mlink(l.label.replace(' - ',' – '),l.icon,l.href)).join('')));
});
view('info','Information','root', MENUS.info.items.map(it=>mlink(it.title,it.icon,it.href)).join(''));

function show(id,dir){
  views.querySelectorAll('.view').forEach(v=>{ v.classList.remove('is-active','is-left'); });
  const next=views.querySelector(`[data-view="${id}"]`); next.classList.add('is-active');
  if(dir==='fwd' && stack.length){ const prev=views.querySelector(`[data-view="${stack[stack.length-1]}"]`); prev.classList.add('is-left'); }
  next.querySelector('.view__scroll').scrollTop=0;
}
views.addEventListener('click',e=>{
  const go=e.target.closest('[data-go]'); const back=e.target.closest('[data-back]');
  if(go){ e.preventDefault(); const cur=views.querySelector('.view.is-active').dataset.view; stack.push(cur); show(go.dataset.go,'fwd'); }
  if(back){ show(stack.pop()||'root','back'); }
});
function openDrawer(){ stack.length=0; show('root'); drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden','false'); burger.setAttribute('aria-expanded','true'); document.body.style.overflow='hidden'; }
function closeDrawer(){ drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden','true'); burger.setAttribute('aria-expanded','false'); document.body.style.overflow=''; }
burger.addEventListener('click',openDrawer); document.getElementById('closeDrawer').addEventListener('click',closeDrawer);

/* ============ Sections ============ */
{
// Services: stacking cards (Harvest Hall style) — each card sticks, the one underneath
// scales to 0.8 and lifts 50px as the next cards slide over it (scrubbed to scroll).
const tabs=[...document.querySelectorAll('.tab')];
const cards=[...document.querySelectorAll('.split')];
const setTab=id=>tabs.forEach(t=>{const on=t.dataset.to===id;t.classList.toggle('is-active',on);t.setAttribute('aria-selected',on)});
const mqStack=matchMedia('(min-width:1024px) and (prefers-reduced-motion:no-preference)');
let nat=[],tops=[],step=0;
const measure=()=>{
  cards.forEach(c=>{c.style.transform='';c.style.top=''});
  const box=cards[0].parentElement,gap=parseFloat(getComputedStyle(box).rowGap)||0;let y=box.getBoundingClientRect().top+scrollY;
  nat=cards.map(c=>{const v=y;y+=c.offsetHeight+gap;return v});
  step=nat[1]-nat[0];
  const hdr=72,vh=innerHeight;
  tops=cards.map(c=>{const h=c.offsetHeight;return Math.round(Math.min(Math.max(hdr+24,(vh-h)/2+hdr/2),vh-h-24))});
  cards.forEach((c,i)=>c.style.top=mqStack.matches?tops[i]+'px':'');
};
const cur=cards.map(()=>0);let raf=0;
const tick=()=>{
  raf=0;let again=false;
  cards.forEach((c,i)=>{
    if(!mqStack.matches||i===cards.length-1){c.style.transform='';return;}
    const d=scrollY-(nat[i]-tops[i]);                 // px scrolled since this card stuck
    const p=Math.min(Math.max(d/(step*2.2),0),1);
    const target=1-(1-p)*(1-p);                       // easeOutQuad
    cur[i]+=(target-cur[i])*.18; if(Math.abs(target-cur[i])>.0005)again=true; else cur[i]=target;
    c.style.transform=cur[i]?`translateY(${(-50*cur[i]).toFixed(2)}px) scale(${(1-.2*cur[i]).toFixed(4)})`:'';
  });
  // active tab = last card whose stuck position has been reached
  let a=0;nat.forEach((n,i)=>{if(scrollY>=n-tops[i]-innerHeight*.35)a=i});setTab(cards[a].id);
  if(again)raf=requestAnimationFrame(tick);
};
const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
measure();kick();
addEventListener('scroll',kick,{passive:true});
addEventListener('resize',()=>{measure();kick()});
mqStack.addEventListener('change',()=>{measure();kick()});
addEventListener('load',()=>{measure();kick()});
tabs.forEach((t,i)=>t.addEventListener('click',()=>{const y=mqStack.matches?nat[i]-tops[i]:nat[i]-88;scrollTo({top:y,behavior:'smooth'})}));


}

/* How it works: auto-advancing steps; the card + nodes update per step */
{
const root=document.getElementById('how-it-works');
if(root){
  const data=JSON.parse(document.getElementById('hiwData').textContent);
  const steps=[...root.querySelectorAll('.step')], card=document.getElementById('hiwCard'), nodes=[...root.querySelectorAll('.node')];
  const DUR=6000, reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur=0, timer=0, visible=false;
  root.style.setProperty('--dur',DUR+'ms');
  const fill=i=>{
    const c=data[i].card;
    card.querySelector('[data-k="icon"]').src=c.icon;
    card.querySelector('[data-k="t"]').textContent=c.t;
    card.querySelector('[data-k="s"]').textContent=c.s;
    c.rows.forEach(([a,b],r)=>{card.querySelector(`[data-k="r${r}a"]`).textContent=a;card.querySelector(`[data-k="r${r}b"]`).textContent=b;});
    nodes.forEach((n,k)=>n.querySelector('span').textContent=data[i].nodes[k][0]);
  };
  const go=(i,user)=>{
    clearTimeout(timer);
    steps.forEach((s,k)=>{s.classList.toggle('is-active',k===i);s.classList.toggle('is-done',k<i);s.setAttribute('aria-selected',String(k===i));
      const bar=s.querySelector('.step__bar i'); bar.style.animation='none'; void bar.offsetWidth; bar.style.animation='';});
    if(i!==cur){
      [card,...nodes].forEach(e=>e.classList.add('is-swap'));
      setTimeout(()=>{fill(i);[card,...nodes].forEach(e=>e.classList.remove('is-swap'));},200);
    }
    cur=i;
    if(!reduce && visible) timer=setTimeout(()=>go((cur+1)%steps.length),DUR);
  };
  steps.forEach((s,i)=>s.addEventListener('click',()=>go(i,true)));
  new IntersectionObserver(([en])=>{visible=en.isIntersecting; visible?go(cur):clearTimeout(timer);},{threshold:.3}).observe(root);
}
}

/* Patient stories: thumbnails switch the featured video */
{
const thumbs=[...document.querySelectorAll('.thumb')];
if(thumbs.length){
  const poster=document.getElementById('tstPoster'), cap=document.getElementById('tstCap'), dur=document.getElementById('tstDur');
  thumbs.forEach(t=>t.addEventListener('click',()=>{
    thumbs.forEach(o=>{o.classList.toggle('is-active',o===t);o.setAttribute('aria-selected',String(o===t));});
    poster.style.opacity=0;
    setTimeout(()=>{poster.src=t.dataset.poster;poster.style.opacity=1;},150);
    cap.hidden=!t.dataset.name; document.getElementById('tstName').textContent=t.dataset.name; document.getElementById('tstMeta').textContent=t.dataset.meta;
    dur.hidden=!t.dataset.dur; dur.textContent=t.dataset.dur;
  }));
  // TODO: open the story video (thumb data-video) in a lightbox once URLs are available
}
}
