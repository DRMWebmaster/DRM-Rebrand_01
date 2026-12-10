/* Reused interaction from the homepage's Stories of Changed Lives carousel.
   Photographs deliberately remain gray placeholders on the Get Involved demo. */
(function(){
 "use strict";
 const root=document.querySelector(".gi-page .drm-stories-carousel");
 if(!root)return;
 const viewport=root.querySelector(".drm-stories-carousel__viewport");
 const track=root.querySelector(".drm-stories-carousel__track");
 const cards=[...root.querySelectorAll(".drm-portrait-card")];
 const prev=root.querySelector('[data-story-dir="-1"]');
 const next=root.querySelector('[data-story-dir="1"]');
 if(!viewport||!track||!cards.length||!prev||!next)return;
 function step(){return cards[0].getBoundingClientRect().width+(parseFloat(getComputedStyle(track).gap)||20)}
 function update(){
   const max=Math.max(0,viewport.scrollWidth-viewport.clientWidth);
   prev.disabled=viewport.scrollLeft<=5;
   next.disabled=viewport.scrollLeft>=max-5;
 }
 function scroll(direction){
   viewport.scrollBy({left:direction*step(),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
 }
 prev.addEventListener("click",()=>scroll(-1));
 next.addEventListener("click",()=>scroll(1));
 viewport.addEventListener("scroll",update,{passive:true});
 viewport.addEventListener("keydown",event=>{
   if(event.key!=="ArrowRight"&&event.key!=="ArrowLeft")return;
   event.preventDefault();scroll(event.key==="ArrowRight"?1:-1);
 });
 window.addEventListener("resize",update);
 update();
})();
