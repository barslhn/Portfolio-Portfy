
const data={"tr": {"role": "Junior Full-Stack Developer · Backend odaklı", "summary": "NestJS ve TypeScript ile API’ler, PostgreSQL ile veri katmanı geliştiriyorum. Standup Platform’da bu becerileri, ekiplerin günlük ilerlemeyi takip edebildiği bir uygulamada bir araya getirdim.", "location": "İstanbul, Türkiye", "english": "İngilizce B2", "cv": "Türkçe CV’yi indir", "explore": "Projeyi incele", "languageLabel": "Dil", "theme": "Tema", "modes": ["Açık", "Koyu"], "featured": "Öne çıkan proje", "capstone": "Bitirme projesi", "problem": "Çalışanlar günlük güncelleme girer, yöneticiler ekibin ilerlemesini ve işi engelleyen sorunları tek yerden takip eder.", "repo": "Kodu GitHub’da gör", "arch": "Bir güncellemenin yolculuğu", "nodes": ["Güncelleme formu", "REST API ve iş kuralları", "Sürüm geçmişi"], "realtime": "Bir engel bildirildiğinde yöneticiye anlık uyarı gider.", "decisions": [["Role göre erişim", "JWT ile çalışan ve yönetici yetkilerini ayırdım."], ["Önceki sürümler kaybolmaz", "Güncelleme düzenlendiğinde önceki sürümü PostgreSQL’de sakladım."], ["Google Cloud’a dağıtım", "Servisleri Docker Compose ile çalıştırıp Nginx üzerinden yayına aldım."]], "expTitle": "Eğitim ve deneyim", "exp": [["2023–2025 · Ön Lisans", "Kapadokya Üniversitesi", "Bilgisayar Programcılığı"], ["Kasım 2025 – Nisan 2026", "Neon Apps Academy", "Full-Stack geliştirme programı. Next.js ile form, NestJS ile REST API geliştirme."], ["Ağustos 2025 – Eylül 2025", "Transay · Yazılım stajı", "Küçük backend uygulamalarında çalıştım ve SQL sorguları yazdım."]], "skillsTitle": "Teknik yetkinlikler", "data": "Veri", "ship": "Dağıtım ve araçlar", "certTitle": "Sertifikalar", "certs": [["Docker Temelleri", "BTK Akademi · 2026"], ["API ve API Testi", "BTK Akademi · 2025"], ["SQL ile Veritabanı Sorgulama 101", "Turkcell Geleceği Yazanlar · 2025"], ["CSS Eğitimi", "BTK Akademi · 2025"], ["Microsoft Excel Temel Eğitimi", "BTK Akademi · 2025"], ["Bilgi Güvenliğine Giriş", "Cisco Networking Academy · 2024"], ["Algoritma ve Veri Yapılarına Giriş", "BTK Akademi · 2024"], ["NDG Linux Essentials", "Cisco Networking Academy · 2023"], ["NDG Linux Unhatched", "Cisco Networking Academy · 2023"]], "contact": "İletişim", "contactCopy": "Junior backend ve backend ağırlıklı full-stack pozisyonlarına açığım.", "email": "E-posta", "portfolio": "Portföy", "back": "Yukarı dön", "greetings": ["Merhaba!", "Hoş geldiniz!", "Portföyüme göz atın."]}, "en": {"role": "Junior Full-Stack Developer · Backend focused", "summary": "I build APIs with NestJS and TypeScript and work with PostgreSQL for data storage. I brought those skills together in Standup Platform, a tool that helps teams track daily progress.", "location": "Istanbul, Türkiye", "english": "English B2", "cv": "Download English CV", "explore": "Explore the project", "languageLabel": "Language", "theme": "Theme", "modes": ["Light", "Dark"], "featured": "Featured project", "capstone": "Capstone project", "problem": "Employees share daily updates, and managers can see the team’s progress and blockers in one place.", "repo": "View code on GitHub", "arch": "How an update moves through the app", "nodes": ["Update form", "REST API and logic", "Version history"], "realtime": "Managers receive a real-time alert when a blocker is reported.", "decisions": [["Role-based access", "I separated employee and manager permissions using JWT-based authentication."], ["Previous versions stay available", "I stored the previous version in PostgreSQL whenever an update was edited."], ["Deployment to Google Cloud", "I ran the services with Docker Compose and deployed them behind Nginx."]], "expTitle": "Education and experience", "exp": [["2023–2025 · Associate Degree", "Cappadocia University", "Computer Programming"], ["Nov 2025 – Apr 2026", "Neon Apps Academy", "Full-Stack Development Program. Built forms in Next.js and REST APIs in NestJS."], ["August 2025 – September 2025", "Transay · Software Internship", "Worked on small backend applications and wrote SQL queries."]], "skillsTitle": "Technical skills", "data": "Data", "ship": "Deployment & tools", "certTitle": "Certificates", "certs": [["Docker Fundamentals", "BTK Academy · 2026"], ["API and API Testing", "BTK Academy · 2025"], ["SQL Database Querying 101", "Turkcell Future Writers · 2025"], ["CSS Training", "BTK Academy · 2025"], ["Microsoft Excel Fundamentals", "BTK Academy · 2025"], ["Introduction to Cybersecurity", "Cisco Networking Academy · 2024"], ["Introduction to Algorithms and Data Structures", "BTK Academy · 2024"], ["NDG Linux Essentials", "Cisco Networking Academy · 2023"], ["NDG Linux Unhatched", "Cisco Networking Academy · 2023"]], "contact": "Contact", "contactCopy": "Open to junior backend and backend-focused full-stack roles.", "email": "Email", "portfolio": "Portfolio", "back": "Back to top", "greetings": ["Hello!", "Welcome!", "Take a look around."]}};
const cvBase='';
const github='https://github.com/barslhn';
const linked='https://tr.linkedin.com/in/baris-ilhan';
const emailAddress='barslhn@gmail.com';
const certFiles=['docker_temelleri.pdf','api-test-btk.pdf','sql-101-turkcell.pdf','css-egitim-btk.pdf','excel-temel-btk.pdf','bilgi-guvenligi-cisco.pdf','algoritma-veri-btk.pdf','linux-essentials-cisco.pdf','linux-unhatched-cisco.pdf'];

const outbound=(href,label)=>'<a class="btn" href="'+href+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
const directContact=(href,label,primary=false)=>'<a class="btn '+(primary?'primary':'')+'" href="'+href+'" target="_top">'+label+'</a>';

function certificateList(d,lang){
 const label=lang==='en'?'Open PDF':'PDF’yi aç';
 return '<ul class="cert-list">'+d.certs.map((v,i)=>'<li class="cert-record"><div><b>'+v[0]+'</b><span class="cert-issuer">'+v[1]+'</span></div><a class="cert-pdf" href="'+cvBase+'/certificates/'+certFiles[i]+'" target="_blank" rel="noopener noreferrer" aria-label="'+label+': '+v[0]+'">'+label+'</a></li>').join('')+'</ul>';
}
const labelsTr=['Proje','Deneyim','Yetenekler','Sertifikalar','İletişim'];
const labelsEn=['Project','Experience','Skills','Certificates','Contact'];
const ids=['project','experience','skills','certificates','contact'];
const header=(i,t)=>'<div class="section-head"><h2>'+t+'</h2></div>';
const button=(href,label,primary=false)=>'<a class="btn '+(primary?'primary':'')+'" href="'+href+'">'+label+'</a>';
const arrowPaths={'↗':'M4 12 12 4m-6 0h6v6','↘':'M4 4l8 8m-6 0h6V6','↓':'M8 3v10m-4-4 4 4 4-4','↑':'M8 13V3m-4 4 4-4 4 4'};
function arrowIcon(c){return '<svg class="inline-icon" aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+arrowPaths[c]+'"/></svg>';}
const mobileCopy={
  tr:{summary:'Backend odaklıyım. NestJS ve TypeScript ile API, PostgreSQL ile veri katmanı geliştiriyorum.',menu:'Menü',cv:'Türkçe CV',project:'Projeyi gör',tech:'Teknik detaylar',certs:'9 sertifikayı gör'},
  en:{summary:'I focus on backend: building APIs with NestJS and TypeScript and working with PostgreSQL.',menu:'Menu',cv:'English CV',project:'View project',tech:'Technical details',certs:'View 9 certificates'}
};
const disclosure=(key,label,controls)=>'<button class="details-switch" type="button" data-disclosure="'+key+'" aria-controls="'+controls+'" aria-expanded="false">'+label+'<span class="disc-icon" aria-hidden="true">+</span></button>';

export function portfolioMarkup(lang,mode){
const d=data[lang],m=mobileCopy[lang],nav=lang==='tr'?labelsTr:labelsEn;
return `
<div id="top" aria-hidden="true"></div>
<header class="top"><div class="wrap">
<a class="brand" href="#top"><span class="mark">Bİ</span>Barış İlhan</a>
<nav class="nav">${nav.map((t,i)=>'<a href="#'+ids[i]+'">'+t+'</a>').join('')}</nav>
<div class="toggles"><div class="group" aria-label="${d.languageLabel}">${['tr','en'].map(k=>'<button data-lang="'+k+'" aria-pressed="'+(k===lang)+'">'+k.toUpperCase()+'</button>').join('')}</div><div class="group" aria-label="${d.theme}">${['light','dark'].map((k,i)=>'<button data-mode="'+k+'" aria-pressed="'+(k===mode)+'">'+d.modes[i]+'</button>').join('')}</div></div>
</div></header>
<nav class="section-nav-mobile" aria-label="${m.menu}"><div class="wrap">${nav.map((t,i)=>'<a href="#'+ids[i]+'">'+t+'</a>').join('')}</div></nav>
<main class="wrap">
<section class="hero"><div><div class="welcome" aria-hidden="true"><span data-greeting>${d.greetings[0]}</span><span class="caret"></span></div><div class="kicker">${d.role}</div><h1>Barış İlhan</h1><p>${d.summary}</p><div class="hero-actions">${button(cvBase+'/cv/baris-ilhan-cv-'+lang+'.pdf',d.cv+'',true)}${button('#project',d.explore+'')}</div></div><aside class="portrait"><img src="/baris.jpg" alt="Barış İlhan"></aside>
<div class="mobile-intro"><div class="welcome" aria-hidden="true"><span data-greeting>${d.greetings[0]}</span><span class="caret"></span></div><div class="identity"><img src="/baris.jpg" alt=""><div><h1>Barış İlhan</h1><div class="role">Junior Full-Stack Developer</div></div></div><p class="short-summary">${m.summary}</p><div class="hero-actions">${button(cvBase+'/cv/baris-ilhan-cv-'+lang+'.pdf',m.cv,true)}${button('#project',m.project)}</div></div>
</section>
<section class="section" id="project">${header(0,d.featured)}<article class="case"><div class="case-main"><div><div class="micro">Neon Apps Academy · ${d.capstone}</div><h3>Standup Platform</h3><p>${d.problem}</p><div class="link-row"><a class="project-link" href="${github}/Standup-Platform">${d.repo}</a><a class="project-link" href="https://standup-platform-seven.vercel.app/" target="_blank" rel="noopener noreferrer">${lang==='en'?'Live Demo':'Canlı Demo'}</a></div></div>
${disclosure("tech",m.tech,"project-arch project-decisions")}<figure class="arch" id="project-arch" data-mobile-panel="tech" hidden><figcaption class="micro">${d.arch}</figcaption><div class="flow">${['Next.js','NestJS','PostgreSQL'].map((s,i)=>(i?'<span class="arr">→</span>':'')+'<div class="node"><b>'+s+'</b><small>'+d.nodes[i]+'</small></div>').join('')}</div><p><b>Socket.IO</b> → ${d.realtime}</p></figure></div>
<div class="decisions" id="project-decisions" data-mobile-panel="tech" hidden>${d.decisions.map((v,i)=>'<article class="decision"><h4>'+v[0]+'</h4><p>'+v[1]+'</p></article>').join('')}</div></article></section>
<section class="section" id="experience">${header(1,d.expTitle)}<div class="timeline">${d.exp.map(v=>'<article class="entry"><div class="micro">'+v[0]+'</div><h3>'+v[1]+'</h3><p>'+v[2]+'</p></article>').join('')}</div></section>
<section class="section" id="skills">${header(2,d.skillsTitle)}<div class="skills">${[
['Backend',['Node.js','NestJS','TypeScript','REST API','JWT','Socket.IO']],
[d.data,['PostgreSQL','SQL','Drizzle ORM','Redis']],
[d.ship,['Docker Compose','Google Cloud','Nginx','GitHub Actions']],
['Frontend',['Next.js','React','TypeScript','Tailwind CSS','Zod']]
].map(v=>'<article class="skill"><h3>'+v[0]+'</h3><div class="chips">'+v[1].map(x=>'<span>'+x+'</span>').join(' ')+'</div></article>').join('')}</div></section>
<section class="section" id="certificates">${header(3,d.certTitle)}${certificateList(d,lang)}</section>
<section class="section" id="contact">${header(4,d.contact)}<div class="contact"><p>${d.contactCopy}</p><div class="link-row">${directContact('mailto:'+emailAddress,lang==='en'?'Write email':'E-posta yaz',true)}${directContact(linked,'LinkedIn')}${outbound(github,'GitHub')}</div></div></section>
<footer class="foot"><small>Barış İlhan · ${d.portfolio}</small><a href="#top">${d.back}</a></footer>
</main>`.replace(/[↗↘↓↑]/g,arrowIcon);
}

export {data};
