/* The homepage stories carousel interaction and featured-image loading. */
(function(){
"use strict";
const root=document.querySelector(".drm-stories-carousel");
if(!root)return;
const viewport=root.querySelector(".drm-stories-carousel__viewport");
const cards=[...root.querySelectorAll(".drm-portrait-card")];
const prev=root.querySelector('[data-story-dir="-1"]'),next=root.querySelector('[data-story-dir="1"]');
function gap(){return parseFloat(getComputedStyle(root.querySelector(".drm-stories-carousel__track")).gap)||20}
function step(){return cards[0]?.getBoundingClientRect().width+gap()||300}
function update(){
 const max=viewport.scrollWidth-viewport.clientWidth;
 prev.disabled=viewport.scrollLeft<5;
 next.disabled=viewport.scrollLeft>=max-5;
}
for(const btn of [prev,next])btn.addEventListener("click",()=>viewport.scrollBy({left:Number(btn.dataset.storyDir)*step(),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}));
viewport.addEventListener("scroll",update,{passive:true});
window.addEventListener("resize",update);
viewport.addEventListener("keydown",event=>{
 if(event.key!=="ArrowRight"&&event.key!=="ArrowLeft")return;
 event.preventDefault();
 viewport.scrollBy({left:(event.key==="ArrowRight"?1:-1)*step(),behavior:"smooth"});
});
update();
/* Retrieve the published WordPress featured photographs; no synthetic participant portraits.
   If the public API cannot supply an image, retain the branded image fallback. */
Promise.all(cards.map(async card=>{
 const slug=card.dataset.storySlug;
 const image=card.querySelector(".drm-portrait-card__photo img");
 try{
   const url="https://denverrescuemission.org/wp-json/wp/v2/posts?slug="+encodeURIComponent(slug)+"&_embed";
   const response=await fetch(url,{mode:"cors"});
   if(!response.ok)throw new Error("Story not found");
   const posts=await response.json();
   const post=posts&&posts[0];
   if(!post)throw new Error("Story missing");
   const media=post._embedded&&post._embedded["wp:featuredmedia"];
   let source=media&&media[0]&&(media[0].media_details?.sizes?.large?.source_url||media[0].source_url);
   if(!source&&post.featured_media){
     const m=await fetch("https://denverrescuemission.org/wp-json/wp/v2/media/"+post.featured_media,{mode:"cors"});
     if(m.ok){const data=await m.json();source=data.media_details?.sizes?.large?.source_url||data.source_url}
   }
   if(!source)throw new Error("No feature image");
   image.addEventListener("load",()=>{image.classList.add("is-loaded");card.querySelector(".drm-portrait-card__initial")?.remove()},{once:true});
   image.src=source;
 }catch(err){card.classList.add("drm-portrait-card--fallback")}
})).catch(()=>{});
})();
