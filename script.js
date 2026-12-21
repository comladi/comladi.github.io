let welcomeTimer=null,curso101PptTimers=[],activeAntiFear=null;document.addEventListener("DOMContentLoaded",()=>{try{typeof particlesJS<"u"&&particlesJS("particles-js",{particles:{number:{value:60,density:{enable:!0,value_area:800}},color:{value:"#00ccff"},shape:{type:"circle"},opacity:{value:.5,random:!0},size:{value:3,random:!0},line_linked:{enable:!0,distance:150,color:"#00ccff",opacity:.2,width:1},move:{enable:!0,speed:2,direction:"none",random:!0,straight:!1,out_mode:"out",bounce:!1}},interactivity:{detect_on:"canvas",events:{onhover:{enable:!0,mode:"grab"},onclick:{enable:!0,mode:"push"}},modes:{grab:{distance:140,line_linked:{opacity:.6}}}},retina_detect:!0})}catch(e){console.warn("Particles.js init:",e)}setupQRInteractions(),initMarketDashboardSimulation(),welcomeTimer=setTimeout(()=>{skipWelcome()},7500),loadAprende(),loadDescargoResponsabilidad(),loadAvisoPrivacidad(),loadCreditos(),setTimeout(syncAllVisibleCarousels,150),window.addEventListener("resize",()=>{syncAllVisibleCarousels()})});function skipWelcome(){document.body.classList.add("intro-done"),welcomeTimer&&(clearTimeout(welcomeTimer),welcomeTimer=null);const e=document.getElementById("welcome-section");e&&!e.classList.contains("hidden")&&(e.classList.add("hidden"),setTimeout(()=>{e.style.setProperty("display","none","important");try{window.pJSDom&&window.pJSDom.length&&window.pJSDom[0].pJS.fn.vendors.destroypJS()}catch(t){}},1200))}function toggleAntiFear(e){if(e!=="no"&&e!=="yes")return;activeAntiFear=activeAntiFear===e?null:e;const s=document.getElementById("anti-fear-no"),o=document.getElementById("anti-fear-yes"),t=document.getElementById("btn-anti-fear-no"),n=document.getElementById("btn-anti-fear-yes"),a=document.getElementById("cursos-minor-pane"),i=document.getElementById("cursos-learn-more"),c=activeAntiFear==="no",l=activeAntiFear==="yes",r=activeAntiFear!==null;s&&(s.classList.toggle("hidden",!c),c&&(s.classList.remove("is-revealing"),s.offsetWidth,s.classList.add("is-revealing"))),o&&(o.classList.toggle("hidden",!l),l&&(o.classList.remove("is-revealing"),o.offsetWidth,o.classList.add("is-revealing"))),t&&(t.classList.toggle("is-toggled-danger",c),t.setAttribute("aria-expanded",c?"true":"false"),t.setAttribute("aria-pressed",c?"true":"false")),n&&(n.classList.toggle("is-toggled",l),n.setAttribute("aria-expanded",l?"true":"false"),n.setAttribute("aria-pressed",l?"true":"false")),a&&(a.classList.toggle("is-compact",!r),a.classList.toggle("has-revealed",r)),i&&(i.style.marginTop=r?"auto":"0",i.style.paddingTop=r?"0.5rem":"0")}function clearCurso101PptTimers(){curso101PptTimers.length>0&&(curso101PptTimers.forEach(e=>clearTimeout(e)),curso101PptTimers=[])}function playCurso101PPT(e){clearCurso101PptTimers();const s=document.getElementById("carousel-inner-curso");if(!s)return;const o=e?440:160,t=e?640:360;s.querySelectorAll(".course-101-module").forEach((a,i)=>{const c=a.querySelector(".course-101-module-title"),l=a.querySelectorAll(".course-101-topic-card");if(c&&(c.classList.remove("course-101-title-ppt"),c.classList.add("course-101-title-pending"),i===currentSlideCurso)){const r=setTimeout(()=>{c.classList.remove("course-101-title-pending"),c.offsetWidth,c.classList.add("course-101-title-ppt")},o);curso101PptTimers.push(r)}l.forEach(r=>{r.classList.remove("is-ppt-visible"),r.classList.add("is-ppt-pending")}),i===currentSlideCurso&&l.forEach((r,d)=>{const u=t+d*540,f=setTimeout(()=>{r.classList.remove("is-ppt-pending"),r.classList.add("is-ppt-visible")},u);curso101PptTimers.push(f)})})}function showContent(e){skipWelcome(),document.querySelectorAll(".content").forEach(l=>{l.classList.remove("active")}),document.querySelectorAll(".nav-links a").forEach(l=>{l.classList.remove("active")});const t=document.getElementById(`${e}-content`);t&&(t.classList.add("active"),(!t.innerHTML||t.innerHTML.trim()===""||t.dataset.loadError)&&(e==="aprende"?loadAprende():e==="descargo-responsabilidad"?loadDescargoResponsabilidad():e==="aviso-privacidad"?loadAvisoPrivacidad():e==="creditos"&&loadCreditos()),setTimeout(()=>{syncSectionCarouselHeight(t)},50));let n=e;(e==="curso-101"||e==="curso-nft"||e==="curso-web3"||e==="diagnostico")&&(n="cursos");const a=document.querySelector(`.nav-links a[href="#${n}"]`);if(a&&a.classList.add("active"),e==="cursos"){const l=document.getElementById("courses-flash-stage");if(l){l.classList.remove("courses-flash-stage"),l.offsetWidth,l.classList.add("courses-flash-stage");const r=l.querySelector(".courses-light-sweep");r&&(r.classList.remove("courses-light-sweep"),r.offsetWidth,r.classList.add("courses-light-sweep")),l.querySelectorAll(".golden-course-tile").forEach(d=>{["tile-stagger-1","tile-stagger-2","tile-stagger-3"].forEach(u=>{d.classList.contains(u)&&(d.classList.remove(u),d.offsetWidth,d.classList.add(u))})})}}e==="curso-101"?(currentSlideCurso=0,updateCarouselCurso(!1)):e==="curso-nft"?(currentSlideNFT=0,updateCarouselNFT()):e==="curso-web3"&&(currentSlideWeb3=0,updateCarouselWeb3());const i=document.querySelector(".hamburger"),c=document.querySelector(".nav-links");i&&c&&i.classList.contains("active")&&(i.classList.remove("active"),c.classList.remove("active"),i.setAttribute("aria-expanded","false")),window.scrollTo({top:0,behavior:"smooth"})}function toggleMenu(){const e=document.querySelector(".hamburger"),s=document.querySelector(".nav-links");if(e&&s){e.classList.toggle("active"),s.classList.toggle("active");const o=e.classList.contains("active");e.setAttribute("aria-expanded",o?"true":"false")}}function syncSectionCarouselHeight(e){if(!e)return;(e.querySelectorAll?e.querySelectorAll(".carousel"):[]).forEach(o=>{const t=o.querySelectorAll(".module");if(!t||t.length===0)return;t.forEach(a=>{a.style.minHeight="",a.style.height=""}),o.style.minHeight="";if(o.classList.contains("carousel-adaptive")){const a=[...o.querySelectorAll(".carousel-dot")],i=Math.max(0,a.findIndex(s=>s.classList.contains("active"))),c=t[i],d=o.querySelector(".carousel-dots"),f=d?d.offsetHeight+parseFloat(getComputedStyle(d).marginTop)+parseFloat(getComputedStyle(d).marginBottom):0;if(c&&c.offsetHeight>0){const g=o.querySelector(".carousel-inner");g&&(g.style.height=c.offsetHeight+"px"),o.style.height=c.offsetHeight+f+"px"}return}let n=0;t.forEach(a=>{const i=a.offsetHeight;i>n&&(n=i)}),n>0&&(t.forEach(a=>{a.style.minHeight=`${n}px`}),o.style.minHeight=`${n}px`)})}function syncAllVisibleCarousels(){const e=document.querySelectorAll(".content.active, #welcome-section:not(.hidden)");e.length>0?e.forEach(s=>syncSectionCarouselHeight(s)):document.querySelectorAll(".content").forEach(s=>{window.getComputedStyle(s).display!=="none"&&syncSectionCarouselHeight(s)})}let currentSlideCurso=0;const totalSlidesCurso=4;function updateCarouselCurso(e=!0){const s=document.getElementById("carousel-inner-curso");s&&(s.style.transform=`translateX(-${currentSlideCurso*100}%)`),document.querySelectorAll("#carousel-dots-curso .carousel-dot").forEach((a,i)=>{a.classList.toggle("active",i===currentSlideCurso)});const t=document.getElementById("prev-button-curso");t&&(currentSlideCurso===0?(t.style.opacity="0.35",t.style.cursor="default"):(t.style.opacity="1",t.style.cursor="pointer"));const n=document.getElementById("next-button-curso");n&&(n.classList.remove("hidden"),currentSlideCurso===totalSlidesCurso-1?(n.innerHTML="&#x2193;",n.classList.add("nav-to-actions"),n.setAttribute("title","Ir a la siguiente secci\xF3n"),n.setAttribute("aria-label","Ir a la siguiente secci\xF3n")):(n.innerHTML="&gt;",n.classList.remove("nav-to-actions"),n.setAttribute("title","M\xF3dulo siguiente"),n.setAttribute("aria-label","M\xF3dulo siguiente"))),playCurso101PPT(e)}function moveSlideCurso(e){if(e>0&&currentSlideCurso===totalSlidesCurso-1){const s=document.getElementById("plan-seccion");s&&s.scrollIntoView({behavior:"smooth",block:"start"});return}e<0&&currentSlideCurso===0||(currentSlideCurso=currentSlideCurso+e,updateCarouselCurso(!0))}function goToSlideCurso(e){e<0||e>=totalSlidesCurso||e===currentSlideCurso||(currentSlideCurso=e,updateCarouselCurso(!0))}let currentSlideSobre=0;const totalSlidesSobre=4;function updateCarouselSobre(){const e=document.getElementById("carousel-inner-sobre");e&&(e.style.transform=`translateX(-${currentSlideSobre*100}%)`),document.querySelectorAll("#carousel-dots-sobre .carousel-dot").forEach((n,a)=>{n.classList.toggle("active",a===currentSlideSobre)});const o=document.getElementById("next-button-sobre");o&&o.classList.toggle("hidden",currentSlideSobre===totalSlidesSobre-1)}function moveSlideSobre(e){currentSlideSobre=(currentSlideSobre+e+totalSlidesSobre)%totalSlidesSobre,updateCarouselSobre()}function goToSlideSobre(e){currentSlideSobre=e,updateCarouselSobre()}let currentSlideRazones=0;const totalSlidesRazones=7;function updateCarouselRazones(){const e=document.getElementById("carousel-inner-razones");e&&(e.style.transform=`translateX(-${currentSlideRazones*100}%)`),document.querySelectorAll("#carousel-dots-razones .carousel-dot").forEach((n,a)=>{n.classList.toggle("active",a===currentSlideRazones)});const o=document.getElementById("next-button-razones");o&&o.classList.toggle("hidden",currentSlideRazones===totalSlidesRazones-1);const p=document.getElementById("prev-button-razones");p&&p.classList.toggle("hidden",currentSlideRazones===0);const t=document.getElementById("razones-content");t&&syncSectionCarouselHeight(t)}function moveSlideRazones(e){currentSlideRazones=Math.max(0,Math.min(totalSlidesRazones-1,currentSlideRazones+e)),updateCarouselRazones()}function goToSlideRazones(e){currentSlideRazones=e,updateCarouselRazones()}let currentSlidePresentacion=0;const totalSlidesPresentacion=7;function updateCarouselPresentacion(){const e=document.getElementById("carousel-inner-presentacion");e&&(e.style.transform=`translateX(-${currentSlidePresentacion*100}%)`),document.querySelectorAll("#carousel-dots-presentacion .carousel-dot").forEach((n,a)=>{n.classList.toggle("active",a===currentSlidePresentacion)});const o=document.getElementById("next-button-presentacion"),t=document.getElementById("back-button-presentacion");o&&t&&(currentSlidePresentacion===totalSlidesPresentacion-1?(o.classList.add("hidden"),t.classList.remove("hidden")):(o.classList.remove("hidden"),t.classList.add("hidden")))}function moveSlidePresentacion(e){currentSlidePresentacion=(currentSlidePresentacion+e+totalSlidesPresentacion)%totalSlidesPresentacion,updateCarouselPresentacion()}function goToSlidePresentacion(e){currentSlidePresentacion=e,updateCarouselPresentacion()}function highlightActions(e){const s=document.getElementById(e);s&&(s.scrollIntoView({behavior:"smooth",block:"start"}),s.classList.remove("course-actions-highlight"),s.offsetWidth,s.classList.add("course-actions-highlight"))}let currentSlideNFT=0;const totalSlidesNFT=3;function updateCarouselNFT(){const e=document.getElementById("carousel-inner-nft");e&&(e.style.transform=`translateX(-${currentSlideNFT*100}%)`),document.querySelectorAll("#carousel-dots-nft .carousel-dot").forEach((n,a)=>{n.classList.toggle("active",a===currentSlideNFT)});const o=document.getElementById("prev-button-nft");o&&(currentSlideNFT===0?(o.style.opacity="0.35",o.style.cursor="default"):(o.style.opacity="1",o.style.cursor="pointer"));const t=document.getElementById("next-button-nft");t&&(t.classList.remove("hidden"),currentSlideNFT===totalSlidesNFT-1?(t.innerHTML="&#x2193;",t.classList.add("nav-to-actions"),t.setAttribute("title","Ver opciones: Volver o Siguiente Curso"),t.setAttribute("aria-label","Ver opciones: Volver o Siguiente Curso")):(t.innerHTML="&gt;",t.classList.remove("nav-to-actions"),t.setAttribute("title","M\xF3dulo siguiente"),t.setAttribute("aria-label","M\xF3dulo siguiente")))}function moveSlideNFT(e){if(e>0&&currentSlideNFT===totalSlidesNFT-1){highlightActions("curso-nft-actions");return}e<0&&currentSlideNFT===0||(currentSlideNFT=currentSlideNFT+e,updateCarouselNFT())}function goToSlideNFT(e){currentSlideNFT=e,updateCarouselNFT()}let currentSlideWeb3=0;const totalSlidesWeb3=3;function updateCarouselWeb3(){const e=document.getElementById("carousel-inner-web3");e&&(e.style.transform=`translateX(-${currentSlideWeb3*100}%)`),document.querySelectorAll("#carousel-dots-web3 .carousel-dot").forEach((n,a)=>{n.classList.toggle("active",a===currentSlideWeb3)});const o=document.getElementById("prev-button-web3");o&&(currentSlideWeb3===0?(o.style.opacity="0.35",o.style.cursor="default"):(o.style.opacity="1",o.style.cursor="pointer"));const t=document.getElementById("next-button-web3");t&&(t.classList.remove("hidden"),currentSlideWeb3===totalSlidesWeb3-1?(t.innerHTML="&#x2193;",t.classList.add("nav-to-actions"),t.setAttribute("title","Ver opciones: Volver a Cursos"),t.setAttribute("aria-label","Ver opciones: Volver a Cursos")):(t.innerHTML="&gt;",t.classList.remove("nav-to-actions"),t.setAttribute("title","M\xF3dulo siguiente"),t.setAttribute("aria-label","M\xF3dulo siguiente")))}function moveSlideWeb3(e){if(e>0&&currentSlideWeb3===totalSlidesWeb3-1){highlightActions("curso-web3-actions");return}e<0&&currentSlideWeb3===0||(currentSlideWeb3=currentSlideWeb3+e,updateCarouselWeb3())}function goToSlideWeb3(e){currentSlideWeb3=e,updateCarouselWeb3()}const questionnaireSteps=["q1","q2","q3","description1","q5","description2","q7","q8"];function updateProgressBar(e){const s=document.getElementById("progress-bar-fill");if(!s)return;let o=questionnaireSteps.indexOf(e);e==="contactOptions"&&(o=questionnaireSteps.length),o===-1&&(o=0);const t=Math.round((o+1)/(questionnaireSteps.length+1)*100);s.style.width=`${t}%`}function showNext(e){const s=document.querySelector("#questionnaire > div:not(.hidden)"),o=document.getElementById(e);s&&o&&(s.classList.add("slide-out-fade"),setTimeout(()=>{s.classList.add("hidden"),s.classList.remove("slide-out-fade"),o.classList.remove("hidden"),o.classList.add("slide-in-fade"),setTimeout(()=>o.classList.remove("slide-in-fade"),450),updateProgressBar(e);const t=document.getElementById("questionnaire");t&&t.scrollIntoView({behavior:"smooth",block:"start"})},300))}function showDescription(e){showNext(e)}function showFinalWindow(){showPage()}function showContactOptions(){showPage()}function showPage(){const e=document.getElementById("finalMessageModal");if(e){e.parentElement!==document.body&&document.body.appendChild(e),e.classList.add("open"),e.style.display="flex",e.scrollTop=0,document.body.style.overflow="hidden";const s=e.querySelector(".modal-content");s&&(s.scrollTop=0)}}function closeModal(){const e=document.getElementById("finalMessageModal");if(e){e.style.display="none",e.classList.remove("open"),e.scrollTop=0,document.body.style.overflow="";const s=e.querySelector(".modal-content");s&&(s.scrollTop=0)}typeof showContent=="function"&&showContent("contacto")}document.addEventListener("keydown",function(e){if(e.key==="Escape"||e.key==="Esc"){const s=document.getElementById("finalMessageModal");s&&(s.classList.contains("open")||s.style.display==="flex")&&closeModal()}});function setupQRInteractions(){const e=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent);[document.getElementById("whatsapp-link"),document.getElementById("whatsapp-link-contacto"),document.getElementById("modal-whatsapp-link")].forEach(t=>{t&&t.addEventListener("click",function(n){if(!e){n.preventDefault();let a="qr-whatsapp",i="qr-telefono";this.id==="whatsapp-link-contacto"?(a="qr-whatsapp-contacto",i="qr-telefono-contacto"):this.id==="modal-whatsapp-link"&&(a="modal-qr-whatsapp",i="modal-qr-telefono");const c=document.getElementById(a),l=document.getElementById(i);l&&(l.style.display="none",l.classList.remove("active")),c&&(c.style.display==="block"||c.classList.contains("active")?(c.style.display="none",c.classList.remove("active")):(c.style.display="block",c.classList.add("active")))}})}),[document.getElementById("telefono-link"),document.getElementById("telefono-link-contacto"),document.getElementById("modal-telefono-link")].forEach(t=>{t&&t.addEventListener("click",function(n){if(!e){n.preventDefault();let a="qr-telefono",i="qr-whatsapp";this.id==="telefono-link-contacto"?(a="qr-telefono-contacto",i="qr-whatsapp-contacto"):this.id==="modal-telefono-link"&&(a="modal-qr-telefono",i="modal-qr-whatsapp");const c=document.getElementById(a),l=document.getElementById(i);l&&(l.style.display="none",l.classList.remove("active")),c&&(c.style.display==="block"||c.classList.contains("active")?(c.style.display="none",c.classList.remove("active")):(c.style.display="block",c.classList.add("active")))}})})}const WORKER_ENDPOINT=typeof window<"u"&&window.CLOUDFLARE_WORKER_URL?window.CLOUDFLARE_WORKER_URL:"https://cloudflare-worker.curso-cripto.workers.dev";function initLiveClock(){function e(){const o=new Date().toLocaleTimeString("es-MX",{hour:"2-digit",minute:"2-digit",second:"2-digit"});document.querySelectorAll(".badge-live").forEach(n=>{n.innerText=`\u{1F7E2} En vivo: ${o}`})}e(),setInterval(e,1e3)}function initMarketDashboardSimulation(){const e={usd:{decimals:2,unit:" MXN",prefix:"$",isRate:!1},cetes:{decimals:2,unit:"%",isRate:!0},banxico:{decimals:2,unit:"%",isRate:!0,fixed:!0},btc:{decimals:2,unit:" USD",prefix:"$",isRate:!1},eth:{decimals:2,unit:" USD",prefix:"$",isRate:!1},etc:{decimals:2,unit:" USD",prefix:"$",isRate:!1},xrp:{decimals:2,unit:" USD",prefix:"$",isRate:!1},gold:{decimals:2,unit:" USD",prefix:"$",isRate:!1},silver:{decimals:2,unit:" USD",prefix:"$",isRate:!1}};function s(n,a){const i=e[n];if(a==null||isNaN(Number(a)))return"Dato no disponible";let c="";i.prefix&&(c+=i.prefix);const r=Number(a).toFixed(i.decimals).split(".");return r[0]=r[0].replace(/\B(?=(\d{3})+(?!\d))/g,","),c+=r.join("."),i.unit&&(c+=i.unit),c}function o0(n,a,i,c,l){const r=document.getElementById(`val-${n}`),d=document.getElementById(`chg-${n}`);if(c||a===null||a===void 0){r&&(r.innerText="Dato no disponible",r.style.color="var(--text-muted)",r.style.fontSize="0.85rem"),d&&(d.innerText=l||"Sin conexi\xF3n",d.className="indicator-change negative");return}if(r&&(r.innerText=s(n,a),r.style.color="",r.style.fontSize=""),d)if(n==="banxico")d.innerText="\u25CF Tasa oficial",d.className="indicator-change stable";else if(i==null||isNaN(Number(i)))d.innerText="\u25CF En tiempo real",d.className="indicator-change stable";else{const u=Number(i),f=u>=0,m=f?"\u25B2 +":"\u25BC ";d.innerText=`${m}${Math.abs(u).toFixed(2)}%`,d.className="indicator-change "+(f?"positive":"negative")}}const seen=new Set;function o(n,a,i,c,l){!c&&a!=null&&seen.add(n),o0(n,a,i,c,l),typeof window.syncTickerItem=="function"&&window.syncTickerItem(n)}async function t(){seen.clear();if(WORKER_ENDPOINT)try{const n=await fetch(WORKER_ENDPOINT);if(n.ok){const a=await n.json();for(const i in e){const c=a[i];c&&c.valor!==void 0&&c.valor!==null?o(i,c.valor,c.cambio,!1):c&&typeof c=="number"&&o(i,c,null,!1)}}}catch(n){console.warn("Worker fetch fallback:",n)}try{const n=await fetch('https://api.binance.com/api/v3/ticker/24hr?symbols=["BTCUSDT","ETHUSDT","ETCUSDT","XRPUSDT","PAXGUSDT"]');n.ok&&(await n.json()).forEach(i=>{const c=parseFloat(i.lastPrice),l=parseFloat(i.priceChangePercent);i.symbol==="BTCUSDT"&&o("btc",c,l,!1),i.symbol==="ETHUSDT"&&o("eth",c,l,!1),i.symbol==="ETCUSDT"&&o("etc",c,l,!1),i.symbol==="XRPUSDT"&&o("xrp",c,l,!1),i.symbol==="PAXGUSDT"&&o("gold",c,l,!1)})}catch{try{const a=await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,ethereum-classic,ripple,tether-gold&vs_currencies=usd&include_24hr_change=true");if(a.ok){const i=await a.json();i.bitcoin&&o("btc",i.bitcoin.usd,i.bitcoin.usd_24h_change,!1),i.ethereum&&o("eth",i.ethereum.usd,i.ethereum.usd_24h_change,!1),i["ethereum-classic"]&&o("etc",i["ethereum-classic"].usd,i["ethereum-classic"].usd_24h_change,!1),i.ripple&&o("xrp",i.ripple.usd,i.ripple.usd_24h_change,!1),i["tether-gold"]&&o("gold",i["tether-gold"].usd,i["tether-gold"].usd_24h_change,!1)}}catch(a){console.warn("CoinGecko fallback error:",a)}}try{const n=await fetch("https://api.frankfurter.app/latest?from=USD&to=MXN");if(n.ok){const a=await n.json();a.rates&&a.rates.MXN&&o("usd",a.rates.MXN,null,!1)}}catch(n){console.warn("USD/MXN fallback error:",n)}for(const k in e)seen.has(k)||o(k,null,null,!0,"Sin conexi\xF3n")}initLiveClock(),t(),setInterval(t,3e4)}async function loadSectionPartial(e,s){const o=document.getElementById(s);if(o)try{const t=await fetch(e,{cache:"no-cache"});if(t.ok){const n=await t.text();if(n&&n.trim().length>0){o.innerHTML=n,delete o.dataset.loadError;return}}throw new Error(`Respuesta no v\xE1lida (${t.status}) para ${e}`)}catch(t){console.warn(`[Carga parcial] Error al cargar ${e} v\xEDa fetch:`,t);const n=s.replace(/-content$/,""),a=location.protocol==="file:"?"Este contenido se carga desde un archivo aparte y el navegador no lo permite cuando abres la p\xE1gina directamente desde tu computadora. \xC1brela desde tu hosting o un servidor local.":"No pudimos cargar este contenido. Revisa tu conexi\xF3n e int\xE9ntalo de nuevo.";o.dataset.loadError="1",o.innerHTML=`<div class="article-card" style="text-align:center"><p>${a}</p><button type="button" class="cta-button" onclick="showContent('${n}')">Reintentar</button></div>`}}async function loadAprende(){return loadSectionPartial("aprende.html","aprende-content")}async function loadDescargoResponsabilidad(){return loadSectionPartial("descargo-responsabilidad.html","descargo-responsabilidad-content")}async function loadAvisoPrivacidad(){return loadSectionPartial("aviso-privacidad.html","aviso-privacidad-content")}async function loadCreditos(){return loadSectionPartial("creditos.html","creditos-content")}window.skipWelcome=skipWelcome,window.showContent=showContent,window.toggleAntiFear=toggleAntiFear,window.toggleMenu=toggleMenu,window.moveSlideCurso=moveSlideCurso,window.goToSlideCurso=goToSlideCurso,window.moveSlideSobre=moveSlideSobre,window.goToSlideSobre=goToSlideSobre,window.moveSlideRazones=moveSlideRazones,window.goToSlideRazones=goToSlideRazones,window.moveSlidePresentacion=moveSlidePresentacion,window.goToSlidePresentacion=goToSlidePresentacion,window.moveSlideNFT=moveSlideNFT,window.goToSlideNFT=goToSlideNFT,window.moveSlideWeb3=moveSlideWeb3,window.goToSlideWeb3=goToSlideWeb3,window.showNext=showNext,window.showDescription=showDescription,window.showFinalWindow=showFinalWindow,window.showContactOptions=showContactOptions,window.showPage=showPage,window.closeModal=closeModal,window.syncSectionCarouselHeight=syncSectionCarouselHeight,window.syncAllVisibleCarousels=syncAllVisibleCarousels;const THEME_STORAGE_KEY="cursocripto-theme",THEME_META_COLORS={dark:"#0b132b",light:"#f3f6fb"};function getSavedTheme(){try{const e=localStorage.getItem(THEME_STORAGE_KEY);return e==="light"||e==="dark"?e:null}catch{return null}}function getSystemTheme(){return window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}function applyTheme(e){document.documentElement.setAttribute("data-theme",e);const o=document.getElementById("theme-toggle");if(o){const n=e==="dark"?"Cambiar a modo claro":"Cambiar a modo oscuro";o.setAttribute("aria-label",n),o.setAttribute("title",n)}const t=document.getElementById("theme-color-meta");t&&t.setAttribute("content",THEME_META_COLORS[e])}function toggleTheme(){const e=document.documentElement,s=e.getAttribute("data-theme")==="dark"?"light":"dark";e.classList.add("theme-transition"),applyTheme(s);try{localStorage.setItem(THEME_STORAGE_KEY,s)}catch{}setTimeout(()=>e.classList.remove("theme-transition"),400)}function initTheme(){if(applyTheme(getSavedTheme()||getSystemTheme()),window.matchMedia){const e=window.matchMedia("(prefers-color-scheme: light)"),s=()=>{getSavedTheme()||applyTheme(getSystemTheme())};e.addEventListener?e.addEventListener("change",s):e.addListener&&e.addListener(s)}}function initNavbarScroll(){const e=document.querySelector(".navbar");if(!e)return;const s=()=>e.classList.toggle("is-scrolled",window.scrollY>12);s(),window.addEventListener("scroll",s,{passive:!0})}document.addEventListener("DOMContentLoaded",()=>{initTheme(),initNavbarScroll()}),window.toggleTheme=toggleTheme;

/* ==========================================================================
   CURSOS · cubo 3D, inclinación de tarjetas y entradas (fusión)
   ========================================================================== */
const PHI = 1.618;

function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

/* --- Tarjetas: inclinación 3D + destello que sigue al puntero --- */
function initCourseDeck() {
    const cards = document.querySelectorAll('.courses-stage .golden-course-tile');
    if (!cards.length) return;

    const canTilt = !prefersReducedMotion() &&
        window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const MAX_TILT = 7; // grados

    cards.forEach(card => {
        card.addEventListener('pointermove', e => {
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width;
            const y = (e.clientY - r.top) / r.height;
            card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
            card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
            if (canTilt) {
                card.style.setProperty('--ry', ((x - 0.5) * 2 * MAX_TILT).toFixed(2) + 'deg');
                card.style.setProperty('--rx', ((0.5 - y) * 2 * MAX_TILT).toFixed(2) + 'deg');
            }
        });
        card.addEventListener('pointerleave', () => {
            card.style.removeProperty('--rx');
            card.style.removeProperty('--ry');
            card.style.removeProperty('--mx');
            card.style.removeProperty('--my');
        });
    });
}

/* --- Cubo: parallax con el mouse + arrastre para girarlo --- */
function initCube() {
    const stage = document.querySelector('.cube-stage');
    if (!stage) return;
    const rig = stage.querySelector('.cube-rig');
    const hero = stage.closest('.gtk-golden-paned') || stage;
    if (!rig) return;

    const reduce = prefersReducedMotion();
    const BASE_PITCH = -24;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

    let pitch = BASE_PITCH, yaw = 0;            // valores mostrados
    let dragPitch = 0, dragYaw = 0;             // acumulado por arrastre
    let parPitch = 0, parYaw = 0;               // parallax por puntero
    let dragging = false, lastX = 0, lastY = 0;
    let visible = false, raf = 0;

    function frame() {
        const tPitch = BASE_PITCH + dragPitch + parPitch;
        const tYaw = dragYaw + parYaw;
        pitch += (tPitch - pitch) * 0.14;
        yaw += (tYaw - yaw) * 0.14;
        rig.style.transform = 'rotateX(' + pitch.toFixed(2) + 'deg) rotateY(' + yaw.toFixed(2) + 'deg)';
        raf = visible ? requestAnimationFrame(frame) : 0;
    }

    // Solo animar mientras la sección está visible
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
            visible = entries.some(en => en.isIntersecting);
            if (visible && !raf) raf = requestAnimationFrame(frame);
        }).observe(stage);
    } else {
        visible = true;
        raf = requestAnimationFrame(frame);
    }

    hero.addEventListener('pointermove', e => {
        if (dragging) {
            dragYaw += (e.clientX - lastX) * 0.6;
            dragPitch = clamp(dragPitch - (e.clientY - lastY) * 0.6, -70, 70);
            lastX = e.clientX; lastY = e.clientY;
        } else if (!reduce && e.pointerType === 'mouse') {
            const r = hero.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            parPitch = -y * 28;
            parYaw = x * 40;
        }
    });
    hero.addEventListener('pointerleave', () => { parPitch = 0; parYaw = 0; });

    stage.addEventListener('pointerdown', e => {
        dragging = true;
        lastX = e.clientX; lastY = e.clientY;
        stage.classList.add('is-dragging');
        try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    });
    const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        stage.classList.remove('is-dragging');
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
}


/* --- Entrada con volteo 3D de las tarjetas informativas al hacerse visibles --- */
function initRevealOnScroll() {
    const targets = document.querySelectorAll('.course-101-details-phi .info-card');
    if (!targets.length || !('IntersectionObserver' in window) || prefersReducedMotion()) return;
    const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(en => {
            if (!en.isIntersecting) return;
            en.target.classList.remove('reveal-pending');
            en.target.classList.add('reveal-in');
            obs.unobserve(en.target);
        });
    }, { threshold: 0.18 });
    targets.forEach(t => { t.classList.add('reveal-pending'); io.observe(t); });
}

document.addEventListener('DOMContentLoaded', () => {
    initCourseDeck();
    initCube();
    initRevealOnScroll();
});

/* ==========================================================================
   APRENDE · recorrido automático y salto al inicio de la lectura (bloque añadido)
   Usa delegación porque aprende.html se inserta con innerHTML.
   ========================================================================== */
(function () {
    let run = null; // { box, timer, elapsed }

    const radiosOf = box => Array.from(box.querySelectorAll(':scope > input[type="radio"]'));
    const indexOf = box => radiosOf(box).findIndex(r => r.checked);

    // Coloca el elemento justo debajo del menú
    function goTo(el) {
        if (!el) return;
        const nav = document.querySelector('.navbar');
        const gap = (nav ? nav.offsetHeight : 70) + 12;
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - gap, behavior: 'smooth' });
    }

    // Tiempo de lectura según el largo del texto (7 a 16 segundos)
    function duration(box) {
        const caso = box.querySelectorAll('.ap-caso')[indexOf(box)];
        const words = caso ? caso.textContent.trim().split(/\s+/).length : 20;
        return Math.min(16000, Math.max(7000, 2500 + words * 280));
    }

    // En móvil, desliza la fila de pestañas sin mover la página
    function showTab(box) {
        const list = box.querySelector('.ap-caso-tabs');
        const tab = list && list.children[indexOf(box)];
        if (tab && list.scrollWidth > list.clientWidth) {
            list.scrollTo({ left: tab.offsetLeft - list.children[0].offsetLeft, behavior: 'smooth' });
        }
    }

    function paint(box, progress) {
        const bar = box.querySelector('.apx-auto');
        if (bar) bar.style.setProperty('--apx-t', progress);
    }

    function stop() {
        if (!run) return;
        clearInterval(run.timer);
        paint(run.box, 0);
        run = null;
    }

    function start(box) {
        stop();
        if (indexOf(box) >= radiosOf(box).length - 1) return;
        run = { box: box, elapsed: 0 };
        run.timer = setInterval(tick, 100);
    }

    function tick() {
        const box = run.box;
        // Se cerró el paso, se cambió de nivel o de sección
        if (!box.isConnected || !box.offsetParent) return stop();
        const r = box.getBoundingClientRect();
        const offScreen = r.bottom < 100 || r.top > window.innerHeight - 100;
        const reading = box.querySelector('.ap-caso-panel:hover') && window.matchMedia('(hover: hover)').matches;
        if (offScreen || reading || document.hidden) return;

        run.elapsed += 100;
        const total = duration(box);
        paint(box, Math.min(1, run.elapsed / total));
        if (run.elapsed < total) return;

        const radios = radiosOf(box);
        const next = indexOf(box) + 1;
        radios[next].checked = true;
        run.elapsed = 0;
        showTab(box);
        if (next === radios.length - 1) stop();
    }

    // En pantallas táctiles, tocar el texto detiene el avance para leer con calma
    document.addEventListener('touchstart', e => {
        if (run && e.target.closest && e.target.closest('.ap-caso') && run.box.contains(e.target)) stop();
    }, { passive: true });

    document.addEventListener('click', e => {
        const el = e.target.closest ? e.target : null;
        if (!el || !el.closest('#aprende-content')) return;

        // Elegir un punto o caso (pestaña, Anterior o Siguiente): va al inicio de la lectura
        const label = el.closest('.ap-caso-tab, .apx-caso-nav label');
        if (label) {
            const box = label.closest('.ap-casos');
            setTimeout(() => {
                showTab(box);
                goTo(box.querySelector('.ap-caso-tabs'));
                start(box);
            }, 60);
            return;
        }

        // "Leer más": va al inicio de la explicación
        const more = el.closest('.ap-more-btn');
        if (more) {
            setTimeout(() => {
                const check = document.getElementById(more.htmlFor);
                if (check && check.checked) goTo(more.parentElement.querySelector('.ap-leccion-detalle'));
            }, 60);
            return;
        }

        // Elegir nivel (desde cualquier botón): muestra el inicio de su contenido
        if (el.closest('label[for^="ap-n-"]')) {
            // 150 ms: después del desplazamiento propio de los botones de aprende.html
            setTimeout(() => {
                goTo(Array.from(document.querySelectorAll('#aprende-content .ap-panel')).find(n => n.offsetParent));
            }, 150);
        }
    });
})();

/* ==========================================================================
   CARRUSELES DE ALTURA ADAPTABLE · se reajustan si cambia el contenido
   (por ejemplo, cuando llegan los precios del tablero en vivo)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    if (!('ResizeObserver' in window)) return;
    document.querySelectorAll('.carousel-adaptive').forEach(c => {
        const ro = new ResizeObserver(() => syncSectionCarouselHeight(c.parentElement));
        c.querySelectorAll('.module').forEach(m => ro.observe(m));
    });
});

/* ==========================================================================
   CINTA DE INDICADORES · se alimenta de los mismos datos que el tablero
   ========================================================================== */
window.syncTickerItem = function (k) {
    const v = document.getElementById('val-' + k), c = document.getElementById('chg-' + k);
    if (!v || !c) return;
    const st = c.classList.contains('positive') ? 'positive' : c.classList.contains('negative') ? 'negative' : 'stable';
    document.querySelectorAll('.tk-item[data-k="' + k + '"]').forEach(it => {
        const val = it.querySelector('.tk-val'), chg = it.querySelector('.tk-chg');
        if (val) val.textContent = v.textContent;
        if (chg) {
            chg.className = 'tk-chg ' + st;
            chg.textContent = st === 'stable' ? '●' : c.textContent;   // en reposo solo un punto, para no saturar
            chg.title = c.textContent;
        }
    });
};

(function () {
    function init() {
        const track = document.querySelector('.ticker-track');
        if (!track) return;
        const group = track.querySelector('.tk-group');
        if (group && track.children.length === 1) {
            // segunda copia para que el desplazamiento no tenga cortes
            const copy = group.cloneNode(true);
            copy.setAttribute('aria-hidden', 'true');
            track.appendChild(copy);
        }
        const setSpeed = () => {
            if (!group) return;
            const w = group.getBoundingClientRect().width;
            if (w > 0) track.style.setProperty('--tk-dur', Math.max(25, w / 70).toFixed(1) + 's');   // ~70 px por segundo
        };
        setSpeed();
        window.addEventListener('load', setSpeed);
        window.addEventListener('resize', setSpeed);
        if ('ResizeObserver' in window && group) new ResizeObserver(setSpeed).observe(group);
    }
    document.addEventListener('DOMContentLoaded', init);
})();

/* ===== Cuestionario "¿Sabías que…?" ===== */
// Quiz unificado: una pantalla a la vez; se avanza solo al contestar.
(function () {
    var PROGRESS = { 'q1': 0, 'sq-r1': 1, 'q2': 2, 'sq-r2': 3, 'q3': 4, 'description1': 5, 'q5': 6, 'description2': 7, 'sq-r4': 8, 'sq-btc': 9, 'sq-eth': 10, 'sq-xrp': 11, 'q7': 12, 'q8': 13, 'sq-r6': 14 };
    var TOTAL = 14;
    var answers = {};          // respuestas elegidas (window.sqAnswers)
    window.sqAnswers = answers;
    var busy = false;          // evita dobles clics durante la transición
    // "Quiero unirme" abre WhatsApp con este mensaje ya escrito
    var WA_URL = 'https://wa.me/525531095907?text=' + encodeURIComponent('¡Hola! Deseo recibir informes sobre los cursos y las promociones.');

    function setProgress(pct) {
        document.getElementById('progress-bar-fill').style.width = pct + '%';
        document.getElementById('sq-progress').setAttribute('aria-valuenow', Math.round(pct));
    }
    function pick(btn) {
        if (!btn) return;
        var step = btn.closest('.sq-step');
        if (step) {
            step.querySelectorAll('.sq-option').forEach(function (b) { b.classList.remove('is-picked'); });
            answers[step.id] = btn.dataset.value;
        }
        btn.classList.add('is-picked');
    }
    function show(id, noScroll) {
        var target = document.getElementById(id);
        if (!target) return;
        document.querySelectorAll('#questionnaire .sq-step').forEach(function (el) { el.classList.add('hidden'); });
        target.classList.remove('hidden');
        setProgress((PROGRESS[id] / TOTAL) * 100);
        var box = document.getElementById('questionnaire');
        if (!noScroll && box && box.getBoundingClientRect().top < 0) box.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
    function goSection(section) {
        if (typeof showContent === 'function') showContent(section);
        else location.hash = section;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function resetQuiz() {
        Object.keys(answers).forEach(function (k) { delete answers[k]; });
        document.querySelectorAll('#questionnaire .sq-option').forEach(function (b) { b.classList.remove('is-picked'); });
        show('q1', true);
    }

    // Avanza a la pantalla indicada (con una breve pausa para ver la opción marcada)
    window.sqGo = function (id, btn) {
        if (busy) return;
        busy = true;
        pick(btn);
        setTimeout(function () { show(id); busy = false; }, btn ? 120 : 0);
    };

    // "¡Totalmente, quiero unirme!": abre WhatsApp con el mensaje de informes y lleva a Contacto
    window.sqJoin = function (btn) {
        if (busy) return;
        busy = true;
        pick(btn);
        setProgress(100);
        var w = window.open(WA_URL, '_blank');          // debe ocurrir dentro del clic para que no lo bloquee el navegador
        if (w) { try { w.opener = null; } catch (e) {} }
        else { window.location.href = WA_URL; }         // si bloquea la ventana nueva, abre en esta misma pestaña
        setTimeout(function () { goSection('contacto'); resetQuiz(); busy = false; }, 400);
    };

    // Termina el cuestionario y lleva a la sección indicada
    window.sqFinish = function (section) {
        setProgress(100);
        setTimeout(function () { goSection(section); resetQuiz(); }, 300);
    };
})();

/* ===== Desplazamientos ===== */
function irA(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}
function verMercado() {
    showContent('aprende');
    setTimeout(() => irA('mercado-bloque'), 700);
}

/* ===== Enlaces directos: /#seccion y /recursos.html ===== */
(function () {
    function abrirDesdeHash() {
        const id = location.hash.slice(1);
        if (id === 'recursos') { location.replace('/recursos.html'); return; }
        if (id && document.getElementById(id + '-content')) showContent(id);
    }
    document.addEventListener('DOMContentLoaded', abrirDesdeHash);
    window.addEventListener('hashchange', abrirDesdeHash);
})();


/* ==========================================================================
   DIAGNÓSTICO DE NIVEL (inicio) · antes quiz.html
   Tres cuestionarios (desde cero · intermedio · evaluación) y recomendación de curso.
   Página propia (#diagnostico-content), abierta con showContent("diagnostico"). Estilos en styles.css (#diagnostico). Inscripción: WhatsApp, igual que el resto del sitio.
   ========================================================================== */
(function () {
    const box = document.getElementById('diagnostico');
    if (!box) return;

    const $ = id => document.getElementById(id);
    const WA = 'https://wa.me/525531095907?text=';

    /* Mensaje de WhatsApp de cada botón (para cambiar a un enlace de inscripción, edita aquí) */
    const DESTINOS = {
        cripto: '¡Hola! Deseo inscribirme al curso "¿Qué son las criptomonedas?".',
        web3: '¡Hola! Deseo inscribirme al curso "Entiende la Web3".',
        nft: '¡Hola! Deseo inscribirme al curso "Creación de NFT".',
        muestra: '¡Hola! Deseo ver la clase muestra gratuita.'
    };

    /* Cuestionarios A y B: autodiagnóstico. Cada tarjeta: [área, pregunta, "sí", "más o menos", "no"] */
    const AUTO = {
        A: { tarjetas: [
            ["Poder de Compra y Dinero Digital", "¿Sabes por qué el dinero tradicional pierde poder de compra con el tiempo y qué alternativas digitales existen hoy?", "Sí, lo tengo claro", "Tengo una idea vaga", "No, nunca me lo han explicado"],
            ["Detección de Estafas y Promesas Falsas", "¿Sabes identificar las señales básicas de una estafa o promesa falsa de 'dinero rápido' antes de arriesgar tus ahorros?", "Sí, sé qué revisar", "Tengo dudas", "No sabría cómo detectarlo"],
            ["App Bancaria vs. Wallet Propia", "¿Entiendes la diferencia entre usar una app bancaria tradicional y usar una billetera digital (wallet) bajo tu propio control?", "Sí, sé cómo funciona", "Más o menos", "No, para mí es lo mismo"]] },
        B: { tarjetas: [
            ["Billetera", "¿Sabes para qué sirve una billetera (wallet) de criptomonedas?", "Sí, lo sé", "Tengo una idea", "No"],
            ["Blockchain en Términos Sencillos", "¿Comprendes en términos sencillos qué es una blockchain (cadena de bloques) y por qué no depende de un solo banco o gobierno?", "Sí, lo entiendo", "He oído el término pero no lo entiendo", "No"],
            ["Ruta Ordenada sin Tecnicismos", "¿Tienes una ruta ordenada de aprendizaje para entender el nuevo ecosistema financiero sin abrumarte con tecnicismos?", "Sí, tengo un plan", "Todo lo que veo me confunde", "No"]] }
    };

    /* Cuestionario C: evaluación real. "ok" = posición de la respuesta correcta (empieza en 0) */
    const EXAMEN = [
        { area: "Direcciones y contratos", p: "Vas a enviar fondos a una dirección que copiaste de tu historial. ¿Qué es lo más seguro?", ok: 1,
          o: ["Revisar solo los primeros y últimos 4 caracteres", "Confirmar la dirección completa con una fuente confiable y verificar la red", "Enviarla si la billetera no marca error"] },
        { area: "Respaldo y recuperación", p: "Si otra persona consigue tu frase semilla, ¿qué puede hacer?", ok: 2,
          o: ["Solo ver tu saldo", "Nada, si no tiene tu teléfono", "Controlar tus fondos desde otro dispositivo"] },
        { area: "Trazabilidad y registros", p: "¿Qué afirmación sobre la privacidad en blockchains públicas como Bitcoin es correcta?", ok: 0,
          o: ["Las transacciones son públicas y pueden llegar a vincularse con una persona", "Las transacciones son completamente anónimas", "Solo tu banco puede ver las transacciones"] },
        { area: "Riesgo y liquidez", p: "Un token tiene precio alto pero muy poca liquidez. ¿Qué riesgo implica?", ok: 1,
          o: ["Ninguno, el precio garantiza lo que recibirás", "Al vender podrías recibir mucho menos del precio mostrado", "La red te devolverá la diferencia"] }
    ];

    /* Preguntas del cuestionario C sin respuesta correcta: no suman al puntaje */
    const EXTRA_C = [
        ["Bitcoin, Stablecoins y Proyectos", "¿Sabes distinguir entre Bitcoin como reserva de valor digital, las stablecoins (dólares digitales) y otros proyectos tecnológicos?", "Sí, claramente", "Las confundo un poco", "No realmente"],
        ["Exchange vs. Billetera Propia", "¿Entiendes qué ocurre realmente cuando compras cripto en un exchange frente a retirarlo a tu propia billetera?", "Sí, conozco la diferencia", "Sé que no es lo mismo, pero no sé hacerlo", "No sabía que había diferencia"],
        ["Verificación de Redes Blockchain", "¿Sabes verificar qué red (blockchain) estás usando antes de enviar fondos para evitar perder tu dinero en una transferencia?", "Sí, siempre lo reviso", "A veces me confundo con las redes", "No sé cómo funciona eso"],
        ["Riesgos de Volatilidad y Custodia", "¿Conoces los riesgos reales de volatilidad, custodia y seguridad digital al interactuar con plataformas cripto?", "Sí, los gestiono", "Los conozco por encima", "No"]
    ];

    /* Orden del cuestionario C: de lo más simple a lo más complicado */
    const ORDEN_C = ["Bitcoin, Stablecoins y Proyectos", "Exchange vs. Billetera Propia", "Respaldo y recuperación", "Verificación de Redes Blockchain", "Direcciones y contratos", "Riesgos de Volatilidad y Custodia", "Trazabilidad y registros", "Riesgo y liquidez"];

    let nivel = null, preguntas = [], respuestas = [], actual = 0, busy = false;

    function pantalla(n, enfocar) {
        [1, 2, 3].forEach(i => $('dx-s' + i).classList.toggle('hidden', i !== n));
        if (enfocar) {
            // Cada respuesta deja la barra y la pregunta con sus opciones a la vista: no hay que volver a desplazarse
            $('dx-progress').scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (enfocar.focus) enfocar.focus({ preventScroll: true });
        }
    }
    function progreso(pct) {
        $('dx-progress-fill').style.width = pct + '%';
        $('dx-progress').setAttribute('aria-valuenow', Math.round(pct));
    }
    // Marca la opción elegida y avanza tras una breve pausa; evita dobles clics
    function elegir(btn, accion) {
        if (busy) return;
        busy = true;
        btn.parentNode.querySelectorAll('.dx-option').forEach(b => b.classList.remove('is-picked'));
        btn.classList.add('is-picked');
        setTimeout(() => { busy = false; accion(); }, 160);
    }

    function abrir(n) {
        nivel = n;
        respuestas = [];
        if (n === 'C') {
            const todas = EXAMEN.map(q => [q.area, q.p, q.o.map((t, i) => [t, i === q.ok ? 1 : 0])])
                .concat(EXTRA_C.map(t => [t[0], t[1], [[t[2], 0], [t[3], 0], [t[4], 0]]]));
            preguntas = ORDEN_C.map(a => todas.find(q => q[0] === a));
        } else {
            preguntas = AUTO[n].tarjetas.map(t => [t[0], t[1], [[t[2], 2], [t[3], 1], [t[4], 0]]]);
        }
        actual = 0;
        verPregunta(true);
    }

    function verPregunta(enfocar) {
        const q = preguntas[actual];
        $('dx-tag').textContent = 'Pregunta ' + (actual + 1) + ' de ' + preguntas.length;
        $('dx-pregunta').textContent = q[1];
        $('dx-opciones').replaceChildren(...q[2].map(([texto, valor], i) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'dx-option' + (respuestas[actual] && respuestas[actual].i === i ? ' is-picked' : '');
            b.textContent = texto;
            b.addEventListener('click', () => elegir(b, () => {
                respuestas[actual] = { i: i, v: valor };
                if (actual < preguntas.length - 1) { actual++; verPregunta(true); } else resultado();
            }));
            return b;
        }));
        progreso(((actual + 1) / (preguntas.length + 1)) * 100);
        pantalla(2, enfocar && $('dx-pregunta'));
    }

    function resultado() {
        const valores = respuestas.map(r => r.v);
        const total = valores.reduce((a, b) => a + b, 0);
        const perfecto = valores.every(v => v === 2);                 // 3 de 3 (cuestionarios 1 y 2)
        const invita = nivel !== 'C' && perfecto;
        const alto = nivel === 'C' && total === 4;                    // 4 de 4 en la evaluación

        $('dx-puntos').textContent = nivel === 'C' ? total + ' de 4 respuestas correctas' : '';
        $('dx-ir-siguiente').textContent = nivel === 'A' ? 'Continuar al cuestionario 2' : 'Continuar al cuestionario 3';
        $('dx-ir-siguiente').dataset.nivel = nivel === 'A' ? 'B' : 'C';
        $('dx-resultado').textContent = invita
            ? (nivel === 'A' ? 'Sabes más de lo que crees' : '¡Muy bien! Te invitamos al cuestionario 3')
            : alto ? 'Sí, tienes bases sólidas'
            : nivel === 'C' ? 'Conviene reforzar las bases'
            : 'Este es un buen punto de partida';
        $('dx-invitacion').classList.toggle('hidden', !invita);
        $('dx-cursos').classList.toggle('hidden', invita);
        $('dx-avanzados').classList.toggle('hidden', !alto);
        $('dx-basico').classList.toggle('hidden', alto);
        $('dx-muestra').classList.add('hidden');
        progreso(100);
        pantalla(3, $('dx-resultado'));
    }

    function reiniciar() {
        nivel = null; preguntas = []; respuestas = []; actual = 0;
        box.querySelectorAll('.dx-option').forEach(b => b.classList.remove('is-picked'));
        progreso(0);
        pantalla(1, $('dx-q-nivel'));
    }

    function irA(destino) {
        const url = WA + encodeURIComponent(DESTINOS[destino]);
        const w = window.open(url, '_blank');                         // dentro del clic, para que el navegador no lo bloquee
        if (w) { try { w.opener = null; } catch (e) {} }
        else window.location.href = url;
    }

    box.querySelectorAll('[data-dx-nivel]').forEach(b =>
        b.addEventListener('click', () => elegir(b, () => abrir(b.dataset.dxNivel))));

    $('dx-anterior').addEventListener('click', () => {
        if (actual === 0) { reiniciar(); return; }
        actual--; verPregunta(true);
    });
    $('dx-ir-siguiente').addEventListener('click', e => abrir(e.currentTarget.dataset.nivel));
    $('dx-ahora-no').addEventListener('click', () => {
        $('dx-cursos').classList.add('hidden');
        $('dx-muestra').classList.remove('hidden');
    });
    $('dx-reiniciar').addEventListener('click', reiniciar);
    box.querySelectorAll('[data-dx-destino]').forEach(b =>
        b.addEventListener('click', () => irA(b.dataset.dxDestino)));
})();

/* ==========================================================================
   CONTACTO · el curso elegido viaja en el mensaje de WhatsApp
   ========================================================================== */
(function () {
    const wa = document.getElementById('whatsapp-link-contacto');
    const chips = document.querySelectorAll('#contacto-content .ct-chip');
    const nota = document.getElementById('ct-chips-nota');
    if (!wa || !chips.length) return;
    const BASE = 'https://wa.me/525531095907?text=';
    chips.forEach(chip => chip.addEventListener('click', () => {
        chips.forEach(c => {
            c.classList.toggle('is-active', c === chip);
            c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
        });
        const curso = chip.dataset.curso;
        wa.href = BASE + encodeURIComponent(curso
            ? '¡Hola! Deseo informes sobre el curso "' + curso + '".'
            : '¡Hola! Deseo informes sobre los cursos de criptomonedas.');
        if (nota) nota.textContent = curso ? 'El chat se abrirá con el curso «' + curso + '».' : 'El chat se abrirá con tu consulta general.';
    }));
})();
