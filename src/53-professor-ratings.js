const RATE_MY_PROFESSORS = 'https://www.ratemyprofessors.com/search/professors/1255';
const savedProfessorRatings = new Map(Object.entries(store.get('professorRatings',{})));
let editingProfessor = '';

const professorKey = name => name.trim().toLowerCase();
function cleanProfessorRating(value) {
  const {score,difficulty,profileUrl} = value || {};
  const inRange = number => typeof number==='number' && number>=1 && number<=5;
  if (!inRange(score)) return null;
  return {
    score,
    difficulty: inRange(difficulty) ? difficulty : null,
    profileUrl: /^https:\/\/www\.ratemyprofessors\.com\/professor\/\d+\/?$/.test(profileUrl||'') ? profileUrl : ''
  };
}
function professorEntries(item) {
  if (item.type!=='Class'||!Array.isArray(item.instructors)) return [];
  return item.instructors.flatMap(value=>{
    const name = typeof value==='string' ? value : value?.name;
    if (typeof name!=='string'||!name.trim()) return [];
    const key = professorKey(name);
    const rating = cleanProfessorRating(savedProfessorRatings.get(key)) || cleanProfessorRating(value?.rating);
    const url = rating?.profileUrl || RATE_MY_PROFESSORS+'?'+new URLSearchParams({q:name});
    return [{name,key,rating,url}];
  });
}
function professorCards(item, editable=false) {
  const entries=professorEntries(item);
  if (!entries.length) return '';
  return `<div class="professor-cards">${entries.map(({name,key,rating,url})=>{
    const editButton = editable && editingProfessor!==key;
    return `<div class="professor-card"><div class="professor-name"><b>${esc(name)}</b>
      <span class="professor-score">${rating?`RMP ${rating.score.toFixed(1)}/5`:'RMP score unavailable'}</span>
      ${rating?.difficulty?`<small>Difficulty ${rating.difficulty.toFixed(1)}/5</small>`:''}</div>
      <div class="professor-actions"><a href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(name+' on Rate My Professors')}">Rate My Professors</a>
      ${editButton?`<button type="button" class="btn sm" data-professor-edit="${esc(key)}" data-professor-name="${esc(name)}">${rating?'Edit score':'Add score'}</button>`:''}</div></div>`;
  }).join('')}</div>`;
}
function professorRatingForm(professor) {
  if (!professor) return '';
  const {name,rating}=professor;
  return `<form id="professor-rating-form" class="plan-import">
    <h3>RMP score for ${esc(name)}</h3>
    <p>Enter the score from Rate My Professors. It stays in this browser.</p>
    <div class="fg">
      <label>Overall quality (out of 5)<input id="professor-score" type="number" min="1" max="5" step="0.1" value="${rating?.score??''}" required></label>
      <label>Difficulty (optional)<input id="professor-difficulty" type="number" min="1" max="5" step="0.1" value="${rating?.difficulty??''}"></label>
      <label>Professor profile link (optional)<input id="professor-profile" type="url" value="${esc(rating?.profileUrl||'')}" placeholder="https://www.ratemyprofessors.com/professor/…"></label>
    </div>
    <div class="plan-actions"><button class="btn sm hot" type="submit">Save score</button><button class="btn sm" type="button" id="professor-cancel">Cancel</button></div>
  </form>`;
}
function setProfessorHud(item) {
  const lines=item?professorEntries(item).filter(entry=>entry.rating).map(({name,rating})=>name+' · RMP '+rating.score.toFixed(1)+'/5'):[];
  const hud=$('route-professors');
  if(hud){
    hud.hidden=!lines.length;
    hud.textContent=lines.join(' | ');
  }
}
