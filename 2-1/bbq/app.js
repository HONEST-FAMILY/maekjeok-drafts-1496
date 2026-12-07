const labels = ['나트륨','탄수화물','당류','지방','트랜스지방','포화지방','콜레스테롤','단백질'];
for (const product of window.MAEKJEOK_PRODUCTS) {
  const article = document.createElement('article');
  article.className = 'nutrition-card';
  article.innerHTML = `<header><div><h3>${product.shortName}</h3><p class="weight">총내용량 ${product.grams}g · 1팩 기준</p></div><div class="kcal">${product.kcal}<small> kcal</small></div></header><table aria-label="${product.shortName} 영양정보"><tbody>${product.nutrition.map((v,i)=>`<tr><th scope="row">${labels[i]}</th><td>${v[0]}${v[1]!==null?` <span class="percent">${v[1]}%</span>`:''}</td></tr>`).join('')}</tbody></table>`;
  document.getElementById('nutrition-cards').append(article);
  const details = document.createElement('details');
  details.innerHTML = `<summary>${product.name}</summary><p><b>원재료명 및 함량</b><br>${product.ingredients}</p><p class="allergen">${product.allergens}</p><p>품목보고번호: ${product.reportNumber}</p><p>${product.facilityNotice}</p>`;
  document.getElementById('ingredients').append(details);
}

/* Progressive, once-only reveals. All content remains visible without JavaScript. */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.animate([
        {opacity:0.15,transform:'translateY(28px)'},
        {opacity:1,transform:'translateY(0)'}
      ], {duration:750,easing:'cubic-bezier(.2,.7,.2,1)',fill:'none'});
      reveal.unobserve(entry.target);
    }
  }, {threshold:0.12});
  document.querySelectorAll('h2,.story-numbers,.process-row,.aging-note,.qa-item,.timeline>div,.heritage-bottom,.film-heading').forEach(el=>reveal.observe(el));
  const mural = document.querySelector('.mural-frame');
  const muralReveal = new IntersectionObserver(entries=>{
    if (entries.some(entry=>entry.isIntersecting)) {
      document.querySelector('.paper-veil').animate([{opacity:.96},{opacity:0}],{duration:1800,easing:'ease-out',fill:'none'});
      muralReveal.disconnect();
    }
  },{threshold:.3});
  if (mural) muralReveal.observe(mural);
  const photographs = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      entry.target.animate([{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:1500,easing:'ease-out',fill:'none'});
      photographs.unobserve(entry.target);
    });
  },{threshold:.2});
  document.querySelectorAll('.gift-showcase img,.culture-photo').forEach(el=>photographs.observe(el));
}

