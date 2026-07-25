/* empty css                      */import{a as m,S as d,i as a}from"./assets/vendor-CucEYOFD.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const s of t)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function e(t){const s={};return t.integrity&&(s.integrity=t.integrity),t.referrerPolicy&&(s.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?s.credentials="include":t.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(t){if(t.ep)return;t.ep=!0;const s=e(t);fetch(t.href,s)}})();const f="46924050-e0f95b84fcf9a3a65c52b1f13",g="https://pixabay.com/api/",y=async o=>{try{return(await m.get(g,{params:{key:f,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0}})).data}catch(r){throw console.error("Error fetching images:",r),r}};let h=new d(".gallery a",{captions:!0,captionsData:"alt",captionDelay:250});const p=document.querySelector(".gallery"),u=document.querySelector(".loader"),L=o=>{const r=o.map(e=>`
    <li class="gallery-item">
      <a class="gallery-link" href="${e.largeImageURL}">
        <img
          class="gallery-image"
          src="${e.webformatURL}"
          alt="${e.tags}"
        />
      </a>
      <div class="image-info">
        <p class="info-item">
          <span>Likes</span>
          <span>${e.likes}</span>
        </p>
        <p class="info-item">
          <span>Views</span>
          <span>${e.views}</span>
        </p>
        <p class="info-item">
          <span>Comments</span>
          <span>${e.comments}</span>
        </p>
        <p class="info-item">
          <span>Downloads</span>
          <span>${e.downloads}</span>
        </p>
      </div>
    </li>
  `).join("");p.innerHTML+=r,h.refresh()},b=()=>{p.innerHTML=""},v=()=>{u.classList.add("loader-visible")},c=()=>{u.classList.remove("loader-visible")},w=document.querySelector(".form"),l=document.querySelector('input[name="search-text"]');w.addEventListener("submit",async o=>{o.preventDefault();const r=l.value.trim();if(!r){a.warning({title:"Warning",message:"Please enter a search query!",position:"topRight"});return}b(),v();try{const e=await y(r);if(c(),!e.hits||e.hits.length===0){a.error({title:"Error",message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}L(e.hits),a.success({title:"Success",message:`Found ${e.hits.length} images!`,position:"topRight"})}catch(e){c(),console.error("Error:",e),a.error({title:"Error",message:"Failed to fetch images. Please try again!",position:"topRight"})}l.value=""});
//# sourceMappingURL=index.js.map
