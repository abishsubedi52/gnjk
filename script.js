// script.js - Adds live clocks for selected IANA time zones and persists them in localStorage

const STORAGE_KEY = 'world-clock-zones-v1';
const defaultZones = ['UTC','Asia/Kathmandu','America/New_York','Europe/London','Asia/Tokyo'];

const clocksEl = document.getElementById('clocks');
const template = document.getElementById('clock-template');
const addBtn = document.getElementById('add-zone');
const presetSelect = document.getElementById('preset-zones');
const customInput = document.getElementById('custom-zone');

let zones = loadZones();

function loadZones(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw){
      const parsed = JSON.parse(raw);
      if(Array.isArray(parsed) && parsed.length) return parsed;
    }
  }catch(e){/* ignore */}
  return defaultZones.slice();
}

function saveZones(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(zones));
}

function formatForZone(date, zone){
  // returns {time, date, zoneLabel}
  try{
    const time = new Intl.DateTimeFormat(undefined, {hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false, timeZone:zone}).format(date);
    const dateStr = new Intl.DateTimeFormat(undefined, {year:'numeric',month:'short',day:'2-digit', timeZone:zone}).format(date);
    return {time, date:dateStr, zoneLabel:zone};
  }catch(e){
    throw new Error('Invalid timezone: '+zone);
  }
}

function createClock(zone){
  const node = template.content.cloneNode(true);
  const article = node.querySelector('.clock');
  const nameEl = node.querySelector('.zone-name');
  const timeEl = node.querySelector('.time');
  const dateEl = node.querySelector('.date');
  const removeBtn = node.querySelector('.remove');

  article.dataset.zone = zone;
  nameEl.textContent = zone;
  timeEl.textContent = '—';
  dateEl.textContent = '—';

  removeBtn.addEventListener('click', () => {
    removeZone(zone);
  });

  clocksEl.appendChild(node);
}

function renderAllClocks(){
  clocksEl.innerHTML = '';
  for(const z of zones){
    createClock(z);
  }
}

function updateTimes(){
  const now = new Date();
  const cards = clocksEl.querySelectorAll('.clock');
  cards.forEach(card => {
    const zone = card.dataset.zone;
    const timeEl = card.querySelector('.time');
    const dateEl = card.querySelector('.date');
    try{
      const {time,date} = formatForZone(now, zone);
      timeEl.textContent = time;
      dateEl.textContent = date;
    }catch(e){
      timeEl.textContent = 'Invalid zone';
      dateEl.textContent = zone;
    }
  });
}

function addZone(zone){
  if(!zone) return;
  zone = zone.trim();
  if(zones.includes(zone)) return;
  // validate by formatting once
  try{
    formatForZone(new Date(), zone);
  }catch(e){
    alert('"'+zone+'" is not a valid IANA time zone identifier.');
    return;
  }
  zones.push(zone);
  saveZones();
  renderAllClocks();
}

function removeZone(zone){
  zones = zones.filter(z=>z!==zone);
  saveZones();
  renderAllClocks();
}

addBtn.addEventListener('click', ()=>{
  const preset = presetSelect.value;
  const custom = customInput.value.trim();
  const toAdd = custom || preset;
  addZone(toAdd);
  customInput.value = '';
});

// allow pressing Enter in the custom input
customInput.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter') addBtn.click();
});

// initial render and updates
renderAllClocks();
updateTimes();
setInterval(updateTimes, 1000);
