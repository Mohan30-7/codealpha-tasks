const images = [
  { id: 1, src: 'nature2.jpg',      title: 'Mountain View', cat: 'nature' },
  { id: 2, src: 'nature.jpg',    title: 'Forest Path',   cat: 'nature' },
  { id: 3, src: 'city.jpg',     title: 'City Skyline',  cat: 'cities' },
  { id: 4, src: 'city2.jpg',     title: 'Busy Street',   cat: 'cities' },
  { id: 5, src: 'animal1.jpg',   title: 'Zebra',    cat: 'animals' },
  { id: 6, src: 'animal2.jpg',   title: 'Squirrel',     cat: 'animals' },
  { id: 7, src: 'nature2.jpg',   title: 'River Valley',  cat: 'nature' },
  { id: 8, src: 'city3.jpg',     title: 'Tower',    cat: 'cities' }
];
let shown = [...images]; 
let index = 0;
const galleryGrid = document.getElementById('galleryGrid');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
function renderGrid(){
  galleryGrid.innerHTML = '';
  shown.forEach(img=>{
    const card = document.createElement('article');
    card.className = 'card';
    card.dataset.id = img.id;
    card.innerHTML = `
      <img loading="lazy" src="${img.src}" alt="${img.title}">
      <div class="meta">${img.title}</div>
    `;
    card.addEventListener('click', ()=>openLightbox(img.id));
    galleryGrid.appendChild(card);
  });
}
renderGrid();
prevBtn.addEventListener('click', ()=>{
  if(shown.length===0) return;
  index = (index - 1 + shown.length) % shown.length;
  openLightbox(shown[index].id);
});
nextBtn.addEventListener('click', ()=>{
  if(shown.length===0) return;
  index = (index + 1) % shown.length;
  openLightbox(shown[index].id);
});
document.querySelectorAll('.filters button').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    if(cat==='all') shown = [...images];
    else shown = images.filter(i=>i.cat===cat);
    index = 0;
    renderGrid();
  });
});
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImage');
const lbCaption = document.getElementById('lbCaption');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');
const closeLb = document.getElementById('closeLb');
function openLightbox(id){
  const i = shown.findIndex(s=>s.id === Number(id));
  if(i===-1) return;
  index = i;
  const img = shown[index];
  lbImg.src = img.src;
  lbCaption.textContent = img.title;
  lb.classList.remove('hidden');
  lb.setAttribute('aria-hidden','false');
}
function closeLightbox(){ lb.classList.add('hidden'); lb.setAttribute('aria-hidden','true'); }
lbPrev.addEventListener('click', ()=>{
  if(shown.length===0) return;
  index = (index - 1 + shown.length) % shown.length;
  openLightbox(shown[index].id);
});
lbNext.addEventListener('click', ()=>{
  if(shown.length===0) return;
  index = (index + 1) % shown.length;
  openLightbox(shown[index].id);
});
closeLb.addEventListener('click', closeLightbox);
lb.addEventListener('click', (e)=>{ if(e.target === lb) closeLightbox(); });
document.addEventListener('keydown', (e)=>{
  if(lb.classList.contains('hidden')) return;
  if(e.key === 'ArrowRight') lbNext.click();
  if(e.key === 'ArrowLeft') lbPrev.click();
  if(e.key === 'Escape') closeLb();
});
