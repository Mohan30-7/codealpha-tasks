const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');
const progress = document.getElementById('progress');
const currentEl = document.getElementById('current');
const durationEl = document.getElementById('duration');
const volumeEl = document.getElementById('volume');
const autoplayEl = document.getElementById('autoplay');
const playlistEl = document.getElementById('playlist');
const tracks = [
  {title:'Old Story', artist:'Martin', src:'old Story from Scotland.mp3', duration:0},
  {title:'Solo Guitar', artist:'Julius', src:'Solo Guitar.mp3', duration:0},
  {title:'Whistle', artist:'Alex', src:'Whistle.mp3', duration:0}
];
let idx = 0;
let isPlaying = false;
function loadTrack(i){
  idx = (i + tracks.length) % tracks.length;
  audio.src = tracks[idx].src;
  titleEl.textContent = tracks[idx].title;
  artistEl.textContent = tracks[idx].artist;
  updatePlaylistUI();
}
function updatePlaylistUI(){
  playlistEl.innerHTML = '';
  tracks.forEach((t,i)=>{
    const li = document.createElement('li');
    li.textContent = `${t.title} — ${t.artist}`;
    const btn = document.createElement('button');
    btn.textContent = 'Play';
    btn.addEventListener('click', ()=>{ loadTrack(i); playAudio(); });
    li.appendChild(btn);
    if(i===idx) li.classList.add('playing');
    playlistEl.appendChild(li);
  });
}
function playAudio(){
  audio.play().then(()=>{ isPlaying = true; playBtn.textContent = 'Pause'; }).catch(()=>{});
}
function pauseAudio(){ audio.pause(); isPlaying = false; playBtn.textContent = 'Play'; }
playBtn.addEventListener('click', ()=>{
  if(isPlaying) pauseAudio(); else playAudio();
});
prevBtn.addEventListener('click', ()=>{
  loadTrack(idx-1);
  playAudio();
});
nextBtn.addEventListener('click', ()=>{
  loadTrack(idx+1);
  playAudio();
});
audio.addEventListener('loadedmetadata', ()=>{
  progress.max = Math.floor(audio.duration);
  durationEl.textContent = formatTime(audio.duration);
});
audio.addEventListener('timeupdate', ()=>{
  progress.value = Math.floor(audio.currentTime);
  currentEl.textContent = formatTime(audio.currentTime);
});
progress.addEventListener('input', ()=> audio.currentTime = progress.value);
audio.addEventListener('ended', ()=>{
  if(autoplayEl.checked) { loadTrack(idx+1); playAudio(); }
  else { pauseAudio(); audio.currentTime = 0; }
});
volumeEl.addEventListener('input', ()=> audio.volume = volumeEl.value);
function formatTime(sec){
  if(!isFinite(sec)) return '0:00';
  const m = Math.floor(sec/60);
  const s = Math.floor(sec%60).toString().padStart(2,'0');
  return `${m}:${s}`;
}
loadTrack(0);
audio.volume = Number(volumeEl.value);
updatePlaylistUI();
