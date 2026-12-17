/* Denver Rescue Mission shared navigation. All links relative to this script's location. */
(function(){
"use strict";
const current=document.currentScript;
if(!current)return;
const base=new URL("../",current.src);
const local=p=>new URL(p,base).href;
const donate="https://my.denverrescuemission.org/denver-rescue-mission/checkout/drm-donate?campaign=325804&utm_campaign=drm&utm_source=web&utm_term=waystogivenav";
const links=[
["Who We Are","who-we-are/mission-vision.html",[["Our Mission & Vision","who-we-are/mission-vision.html"],["Our History","who-we-are/history.html"],["Financial Accountability","who-we-are/financial-accountability.html"],["Leadership","who-we-are/leadership.html"],["FAQ","who-we-are/faq.html"],["Locations","who-we-are/locations.html"],["Contact Us","who-we-are/contact.html"]]],
["What We Do","what-we-do.html",[["Homelessness in Denver","what-we-do/homelessness-in-denver.html"],["Programs","what-we-do.html#programs"],["Our Impact","what-we-do/impact.html"],["Stories of Changed Lives","stories-of-changed-lives.html"],["Videos","videos.html"],["Get Help","get-help.html"]]],
["Get Involved","get-involved.html",[["Overview","get-involved.html"],["Volunteer","get-involved/volunteer.html"],["Join Young Professionals","get-involved/young-professionals.html"],["Corporate Engagement","get-involved/corporate-engagement.html"],["Church Engagement","get-involved/church-partnerships.html"],["Careers","get-involved/careers.html"]]],
["Ways to Give","ways-to-give.html",[["Overview","ways-to-give.html"],["Give Now",donate],["Give Monthly","ways-to-give/monthly-giving.html"],["Give Clothes & Food","ways-to-give/donate-items.html"],["Start a Fundraiser","ways-to-give/fundraise.html"],["Give a Vehicle","ways-to-give/vehicles.html"],["Tax Credit Programs","ways-to-give/tax-credit-programs.html"],["Donate Stock","ways-to-give/donate-stock.html"],["IRA Gifts","ways-to-give/ira-gifts.html"],["Employer Matching Gifts","ways-to-give/workplace-giving.html"],["Donor Advised Funds","ways-to-give/donor-advised-funds.html"],["Legacy Giving","ways-to-give/legacy-giving.html"],["Give Cryptocurrency","ways-to-give/cryptocurrency.html"],["FAQ’s and Facts","who-we-are/faq.html"],["Development Team","who-we-are/development-team.html"]]],
["Volunteer","get-involved/volunteer.html",[]],
["Stories","stories.html",[]],
["Get Help","get-help.html",[]]
];
function href(s){return /^https?:\/\//.test(s)?s:local(s)}
function anchor(label,url,cls){const a=document.createElement("a");a.textContent=label;a.href=href(url);if(cls)a.className=cls;return a}
const header=document.createElement("header");header.className="drm-site-header";header.setAttribute("data-drm-navigation","1");
const shell=document.createElement("div");shell.className="drm-nav-shell";
const brand=anchor("","index.html","drm-brand");brand.setAttribute("aria-label","Denver Rescue Mission homepage");const logo=document.createElement("img");logo.src=local("assets/DRM_logo.svg");logo.alt="Denver Rescue Mission";logo.width=101;logo.height=90;brand.appendChild(logo);shell.appendChild(brand);
const toggle=document.createElement("button");toggle.type="button";toggle.className="drm-nav-toggle";toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-controls","drm-main-nav");toggle.textContent="☰ Menu";shell.appendChild(toggle);
const nav=document.createElement("nav");nav.className="drm-nav";nav.id="drm-main-nav";nav.setAttribute("aria-label","Main navigation");
for(const [label,url,children] of links.slice(0,4)){const group=document.createElement("div");group.className="drm-nav-group drm-primary";const main=anchor(label,url,"drm-nav-heading");group.appendChild(main);
if(children.length){main.insertAdjacentHTML("beforeend",'<span class="drm-nav-arrow" aria-hidden="true">⌄</span>');
const drop=document.createElement("div");drop.className="drm-dropdown";drop.setAttribute("aria-label",label+" submenu");for(const [name,target] of children)drop.appendChild(anchor(name,target));group.appendChild(drop);
main.addEventListener("click",e=>{if(matchMedia("(max-width:1100px)").matches){e.preventDefault();const wasOpen=group.classList.contains("is-open");nav.querySelectorAll(".drm-nav-group").forEach(g=>g.classList.remove("is-open"));group.classList.toggle("is-open",!wasOpen)}});
group.addEventListener("keydown",e=>{if(e.key==="Escape"){group.classList.remove("is-open");main.focus()}});
}
nav.appendChild(group)}
shell.appendChild(nav);
const utilities=document.createElement("div");utilities.className="drm-nav-utilities";
for(const [label,url] of links.slice(4)){utilities.appendChild(anchor(label,url))}
const searchButton=document.createElement("button");searchButton.type="button";searchButton.className="drm-nav-search";searchButton.setAttribute("aria-label","Search website");searchButton.setAttribute("aria-expanded","false");searchButton.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 5 5"/></svg>';utilities.appendChild(searchButton);shell.appendChild(utilities);
shell.appendChild(anchor("DONATE",donate,"drm-nav-donate"));header.appendChild(shell);
const searchForm=document.createElement("form");searchForm.className="drm-search-form";searchForm.method="get";searchForm.action="https://denverrescuemission.org/";searchForm.setAttribute("role","search");const searchInput=document.createElement("input");searchInput.name="s";searchInput.type="search";searchInput.placeholder="Search Denver Rescue Mission";searchInput.setAttribute("aria-label","Search Denver Rescue Mission");const searchSubmit=document.createElement("button");searchSubmit.type="submit";searchSubmit.textContent="Search";searchForm.append(searchInput,searchSubmit);header.appendChild(searchForm);
searchButton.addEventListener("click",()=>{const open=searchForm.classList.toggle("is-open");searchButton.setAttribute("aria-expanded",String(open));if(open)searchInput.focus()});
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("is-mobile-open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"✕ Close":"☰ Menu"});
const old=document.querySelector("header");if(old)old.replaceWith(header);else document.body.insertBefore(header,document.body.firstChild);
const sheet=document.createElement("link");sheet.rel="stylesheet";sheet.href=local("assets/navigation.css");document.head.appendChild(sheet);
/* Remove trailing decorative arrow glyphs from button text, preserving nested icons and links. */
function cleanButtonArrows(){
 const items=document.querySelectorAll('a.btn,button.btn,a.button,button.button,a.button-primary,button.button-primary,a.cta-button,button.cta-button,a.drm-nav-donate,button[type="submit"],input[type="submit"],input[type="button"]');
 for(const el of items){
   if(el.matches('input')){el.value=el.value.replace(/\s*[↗↖↘↙→←➜➔➝➞❯›»]\s*$/u,'').trimEnd();continue;}
   const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
   let last=null;while(walker.nextNode())if(walker.currentNode.nodeValue.trim())last=walker.currentNode;
   if(last)last.nodeValue=last.nodeValue.replace(/\s*[↗↖↘↙→←➜➔➝➞❯›»]\s*$/u,'').trimEnd();
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',cleanButtonArrows,{once:true});
else cleanButtonArrows();
/* Use the homepage's reference footer as the single footer on every prototype page.
   Keep the actual homepage footer unchanged. On interior pages replace old prototype
   footers, including the "Website redesign prototype" links, after strategy nav. */
function installReferenceFooter(){
  if(document.getElementById("drm-reference-footer"))return;
  const footer=document.createElement("footer");
  footer.id="drm-reference-footer";
  footer.style.cssText="background:var(--drm-palette-white);width:100%;margin:0;padding:0;overflow:hidden;line-height:0;";
  const photo=document.createElement("img");
  photo.alt="Reference image of Denver Rescue Mission website footer with navigation links, social media icons, charity accreditation badges, contact information, and legal links";
  photo.src=local("assets/2610_DRM_Rebranding_Footer_01_webp.webp");
  photo.style.cssText="display:block;width:100%;height:auto;max-width:1904px;margin:0 auto;";
  footer.appendChild(photo);
  // Remove all legacy footer HTML from the rendered page, rather than displaying
  // both the old prototype block and the shared reference image.
  document.querySelectorAll("footer").forEach(oldFooter=>oldFooter.remove());
  document.body.appendChild(footer);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installReferenceFooter,{once:true});
else installReferenceFooter();


/* Global audience-facing five-strategy drawer: fixed right edge at 55% viewport height. */
function installSupportDrawer(){
  if(document.getElementById("drm-support-drawer"))return;
  const definitions=[
    ["Prevention","Keeping people housed","prevention","0004"],
    ["Dignity","Honoring every person","dignity","0003"],
    ["Recovery","Supporting lasting change","recovery","0002"],
    ["Readiness","Preparing for what's next","readiness","0001"],
    ["Housing","Building stability","housing","0000"]
  ];
  const drawer=document.createElement("aside");
  drawer.id="drm-support-drawer";
  drawer.className="drm-support-drawer";
  drawer.setAttribute("aria-label","Your support in action");
  drawer.innerHTML='<div class="drm-support-panel" id="drm-support-panel" aria-hidden="true">'
    +'<div class="drm-support-head"><div><span class="drm-support-kicker">YOUR SUPPORT IN ACTION</span><h2>Ending Homelessness Together</h2></div>'
    +'<button class="drm-support-close" type="button" aria-label="Close support panel">×</button></div>'
    +'<p class="drm-support-intro">See how your support helps neighbors find stability.</p>'
    +'<nav aria-label="Explore how we help" class="drm-support-links">'
    +definitions.map(([title,description,slug,iconNumber])=>'<a href="'+local("strategies/"+slug+".html")+'" class="drm-support-link">'
      +'<span class="drm-support-symbol" aria-hidden="true"><img src="'+local("assets/core-strategy-icons/2611_DRM_5-Strategies_white_"+iconNumber+"_Vector-Smart-Object.png")+'" alt="" width="36" height="36" loading="lazy"></span>'
      +'<span class="drm-support-copy"><strong>'+title+'</strong><small>'+description+'</small></span>'
      +'<span class="drm-support-chevron" aria-hidden="true">›</span></a>').join('')
    +'</nav><a class="drm-support-cta" href="'+local("what-we-do.html")+'">Explore What We Do <span aria-hidden="true">↗</span></a>'
    +'<a class="drm-support-cta drm-support-give" href="'+donate+'">Give Now <span aria-hidden="true">↗</span></a>'
    +'<a class="drm-support-help" href="'+local("get-help.html")+'">Get Help <span aria-hidden="true">↗</span></a></div>'
    +'<button class="drm-support-tab" type="button" aria-expanded="false" aria-controls="drm-support-panel" aria-label="Open Your Support in Action panel">'
    +'<span class="drm-support-tab-text">YOUR SUPPORT IN ACTION</span><span class="drm-support-tab-chevron" aria-hidden="true">›</span></button>';
  const style=document.createElement("style");
  style.id="drm-support-drawer-style";
  style.textContent="\n.drm-support-drawer{position:fixed;left:0;top:50%;transform:translate(-110%,-50%);z-index:950;display:flex;align-items:center;max-height:calc(100dvh - 20px);font-family:Arial,sans-serif;transition:transform .55s ease-out}\n.drm-support-drawer.is-visible{transform:translate(0,-50%)}\n.drm-support-drawer *{box-sizing:border-box}\n.drm-support-tab{position:relative;display:flex;align-items:center;justify-content:center;gap:12px;writing-mode:vertical-rl;text-orientation:mixed;min-height:226px;padding:12px;background:var(--drm-palette-banana);color:var(--drm-palette-blueberry);border:1px solid var(--drm-palette-banana);border-left:0;border-radius:0 10px 10px 0;box-shadow:3px 4px 16px color-mix(in srgb, var(--drm-palette-black) 20%, transparent);cursor:pointer;font:700 12px/1.25 Arial,sans-serif;letter-spacing:.095em;white-space:nowrap}\n.drm-support-tab-text{transform:rotate(180deg);font-weight:700!important}\n.drm-support-tab:hover,.drm-support-tab:focus-visible{background:var(--drm-palette-c-f3bb2f)}\n.drm-support-tab-chevron{position:absolute;right:1px;top:50%;transform:translateY(-50%);writing-mode:horizontal-tb;color:var(--drm-palette-blueberry);font-size:17px;font-weight:400;line-height:1}\n\n.drm-support-panel{width:310px;background:var(--drm-palette-blueberry);color:var(--drm-palette-white);padding:15px 18px 14px;border-radius:0 10px 10px 0;box-shadow:8px 7px 25px color-mix(in srgb, var(--drm-palette-black) 26.66666667%, transparent);max-height:calc(100dvh - 20px);overflow-y:visible;visibility:hidden;opacity:0;pointer-events:none;position:absolute;left:0;transform:translateX(-105%);transition:opacity .3s,transform .3s ease,visibility .3s}\n.drm-support-drawer.is-open .drm-support-panel{visibility:visible;opacity:1;pointer-events:auto;transform:translateX(0)}\n.drm-support-drawer.is-open .drm-support-tab{visibility:hidden;opacity:0;pointer-events:none}\n.drm-support-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}\n.drm-support-head h2{color:var(--drm-palette-white)!important;font:700 22px/1.18 Arial,sans-serif!important;letter-spacing:-.025em!important;margin:8px 0 0!important}\n.drm-support-kicker{display:block;color:var(--drm-palette-banana)!important;font:700 11px/1.4 Arial,sans-serif!important;letter-spacing:.09em}\n.drm-support-close{width:29px;height:29px;flex:none;border:0;background:var(--drm-palette-c-37415c);color:var(--drm-palette-white);font:24px/1 Arial,sans-serif;border-radius:5px;cursor:pointer}\n.drm-support-close:hover,.drm-support-close:focus-visible{background:var(--drm-palette-red)}\n.drm-support-intro{color:var(--drm-palette-c-dde4f0)!important;font:14px/1.5 Arial,sans-serif!important;margin:6px 0 8px!important}\n.drm-support-links{display:flex;flex-direction:column}\n.drm-support-link{display:flex;gap:13px;align-items:center;padding:7px 0;color:var(--drm-palette-white)!important;text-decoration:none!important;border-bottom:1px solid var(--drm-palette-c-47516c)}\n.drm-support-link:hover .drm-support-copy strong,.drm-support-link:focus-visible .drm-support-copy strong{color:var(--drm-palette-banana)}\n.drm-support-symbol{display:flex;align-items:center;justify-content:center;flex:none;width:38px;height:38px;background:var(--drm-palette-c-36415e);border-radius:9px;color:var(--drm-palette-white)}\n.drm-support-symbol img{display:block;width:32px;height:32px;max-width:100%;object-fit:contain}\n.drm-support-copy{display:flex;flex-direction:column;flex:1;gap:4px;min-width:0}\n.drm-support-copy strong{color:var(--drm-palette-white);font:700 16px/1.25 Arial,sans-serif}\n.drm-support-copy small{color:var(--drm-palette-c-d6dcea);font:400 11px/1.35 Arial,sans-serif}\n.drm-support-chevron{color:var(--drm-palette-banana);font:25px/1 Arial,sans-serif}\n.drm-support-cta{display:block;margin-top:12px;background:transparent;color:var(--drm-palette-white)!important;border:3px solid var(--drm-palette-white);text-align:center;text-decoration:none!important;padding:7px 8px;font:700 12px/1.3 Arial,sans-serif;text-transform:uppercase;letter-spacing:.04em}\n.drm-support-cta:not(.drm-support-give):hover,.drm-support-cta:not(.drm-support-give):focus-visible{background:var(--drm-palette-water)!important;border-color:var(--drm-palette-water)!important;color:var(--drm-palette-white)!important}\n.drm-support-give{margin-top:9px;background:var(--drm-palette-banana);color:var(--drm-palette-blueberry)!important;border:3px solid var(--drm-palette-banana)}\n.drm-support-give:hover,.drm-support-give:focus-visible{background:var(--drm-palette-water);border-color:var(--drm-palette-water);color:var(--drm-palette-white)!important}\n.drm-support-help{display:block;margin-top:10px;color:var(--drm-palette-white)!important;text-align:right;text-decoration:underline!important;text-decoration-thickness:1px;text-underline-offset:3px;font:700 14px/1.5 Arial,sans-serif}.drm-support-help span{display:inline-block;font-size:12px;vertical-align:baseline;text-decoration:none}\n.drm-support-help:hover,.drm-support-help:focus-visible{color:var(--drm-palette-banana)!important}\n@media(max-width:600px){.drm-support-tab{min-height:0;padding:12px;font-size:10px;gap:6px}.drm-support-panel{width:min(310px,calc(100vw - 46px));max-height:calc(100dvh - 20px);padding:12px 14px}.drm-support-link{padding:9px 0}.drm-support-symbol{width:38px;height:38px}}\n@media(max-height:650px){.drm-support-panel{padding-top:10px;padding-bottom:10px}.drm-support-head h2{font-size:19px!important;margin-top:3px!important}.drm-support-intro{margin:4px 0!important}.drm-support-link{padding:4px 0}.drm-support-symbol{width:32px;height:32px}.drm-support-symbol img{width:27px;height:27px}.drm-support-cta{margin-top:7px;padding:5px 8px}.drm-support-give{margin-top:6px}.drm-support-help{margin-top:7px}}\n@media(max-height:480px){.drm-support-panel{max-height:calc(100dvh - 12px);overflow-y:auto}}\n@media(prefers-reduced-motion:reduce){.drm-support-drawer,.drm-support-panel,.drm-support-tab-chevron{transition:none}}\n";
  document.head.appendChild(style);
  document.body.appendChild(drawer);
  const tab=drawer.querySelector(".drm-support-tab");
  const panel=drawer.querySelector(".drm-support-panel");
  const close=drawer.querySelector(".drm-support-close");
  const setOpen=open=>{
    drawer.classList.toggle("is-open",open);
    tab.setAttribute("aria-expanded",String(open));
    tab.setAttribute("aria-label",open?"Close Your Support in Action panel":"Open Your Support in Action panel");
    panel.setAttribute("aria-hidden",String(!open));
    if("inert" in panel)panel.inert=!open;
    else panel.querySelectorAll("a,button").forEach(el=>{if(open)el.removeAttribute("tabindex");else el.setAttribute("tabindex","-1")});
  };
  setOpen(false);
  window.setTimeout(()=>drawer.classList.add("is-visible"),3000);
  tab.addEventListener("click",()=>setOpen(!drawer.classList.contains("is-open")));
  close.addEventListener("click",()=>{setOpen(false);tab.focus()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&drawer.classList.contains("is-open")){setOpen(false);tab.focus()}});
  document.addEventListener("pointerdown",e=>{if(drawer.classList.contains("is-open")&&!drawer.contains(e.target))setOpen(false)});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installSupportDrawer,{once:true});
else installSupportDrawer();

/* Normalize legacy newsletter markup to the shared What We Do presentation.
   Preserve the homepage's Burgundy design and do not change form endpoints. */
function styleStayConnectedSections(){
  const headings=document.querySelectorAll("main h2, main h3, section h2, section h3");
  for(const heading of headings){
    if(!/^stay connected[.!]?$/i.test(heading.textContent.trim()))continue;
    const section=heading.closest("section");
    if(!section)continue;
    section.classList.add("drm-stay-connected");
    if(document.body.classList.contains("drm-homepage"))continue;
    const form=section.querySelector("form");
    if(!form)continue;
    const inner=Array.from(section.children).find(el=>el.contains(heading)&&el.contains(form));
    if(inner)inner.classList.add("drm-stay-connected-inner");
    const eyebrow=section.querySelector('.eyebrow,.kicker,[class$="-eyebrow"],[class*="-eyebrow "]');
    if(eyebrow)eyebrow.classList.add("drm-stay-connected-eyebrow");
    const inputs=Array.from(form.querySelectorAll('input:not([type="hidden"]):not([type="submit"])'));
    if(inputs.length===3){
      let fields=inputs[0].parentElement;
      while(fields&&fields!==form&&!inputs.every(input=>fields.contains(input)))fields=fields.parentElement;
      if(fields)fields.classList.add("drm-stay-connected-fields");
    }
    section.querySelectorAll("p,small").forEach(el=>{
      if(/^(design preview\s*[—–-]\s*subscription form not connected\.?|this is a design preview\. connect the subscription form.*)$/i.test(el.textContent.trim()))el.classList.add("drm-stay-connected-preview-note");
    });
  }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",styleStayConnectedSections,{once:true});
else styleStayConnectedSections();
const dividerScript=document.createElement("script");dividerScript.src=local("assets/section-dividers.js");dividerScript.defer=true;document.head.appendChild(dividerScript);
})();