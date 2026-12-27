import { createIcons, ArrowUpRight, ArrowDown, ArrowUp, FolderOpen, Github, Menu,
  Lightbulb, LightbulbOff, Maximize, Minimize, MapPin, MousePointerClick,
  Send, Linkedin, Mail, Copy, X } from 'lucide';

const select = selector => document.querySelector(selector);
const icons = { ArrowUpRight, ArrowDown, ArrowUp, FolderOpen, Github, Menu,
  Lightbulb, LightbulbOff, Maximize, Minimize, MapPin, MousePointerClick,
  Send, Linkedin, Mail, Copy, X };
const drawIcons = () => createIcons({ icons, nameAttr: 'data-icon', attrs: { 'aria-hidden': 'true' } });
drawIcons();

const time = select('time');
const format = new Intl.DateTimeFormat('uz-UZ', {
  timeZone:'Asia/Tashkent', hour:'2-digit', minute:'2-digit', hourCycle:'h23'
});
function tick(){
  const now = new Date();
  time.dateTime = now.toISOString();
  time.textContent = format.format(now);
}
tick();
setInterval(tick, 10000);

const menu = select('#menu');
const nav = select('nav');
function setMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.querySelector('svg').setAttribute('data-icon',open ? 'x' : 'menu');
  drawIcons();
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{
  if (!e.composedPath().includes(menu) && nav.classList.contains('open')) setMenu(false);
});
const links = Array.from(nav.querySelectorAll('a'));
function highlight(){
  const current = links.filter(link=>select(link.hash).getBoundingClientRect().top <= innerHeight * .38).pop() || links[0];
  for (const link of links) {
    if (link === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
document.addEventListener('scroll',highlight,{passive:true});
highlight();

const studio = select('.studio');
const room = select('.room');
const lamp = select('#lamp');
const expand = select('#expand');
function updateTool(button,label,icon){
  button.title=label;
  button.setAttribute('aria-label',label);
  button.querySelector('svg').setAttribute('data-icon',icon);
  drawIcons();
}
lamp.onclick = () => {
  const dim = room.classList.toggle('dim');
  lamp.setAttribute('aria-pressed',String(!dim));
  updateTool(lamp, dim ? 'Chiroqni yoqish' : 'Chiroqni o‘chirish', dim ? 'lightbulb-off':'lightbulb');
  room.dispatchEvent(new Event('lightchange'));
};
function enlarge(open){
  studio.classList.toggle('expanded', open);
  for (const item of document.querySelectorAll('header, .intro-text, .base, .panel, footer')) item.inert=open;
  expand.setAttribute('aria-expanded',String(open));
  updateTool(expand,open ? 'Xonani kichraytirish' : 'Xonani kattalashtirish',open ? 'minimize':'maximize');
  expand.focus({preventScroll:true});
}
expand.onclick = () => enlarge(!studio.classList.contains('expanded'));
select('.hint').onclick = () => {
  room.classList.toggle('labels');
  select('.hint').setAttribute('aria-pressed', String(room.classList.contains('labels')));
};
room.addEventListener('click',e=>{
  if (e.target.closest('a') && studio.classList.contains('expanded')) enlarge(false);
});
document.addEventListener('keydown',e=>{
  if (e.key !== 'Escape') return;
  if (studio.classList.contains('expanded')) enlarge(false);
  if (nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

// WebGL yuklanguncha shu rakursdagi tezkor tasvir va havolalar ishlaydi.
if (window.WebGL2RenderingContext) {
  import('./room/stage.js').then(({mountRoom}) => mountRoom(room))
    .catch(() => room.classList.add('static'));
}

const copy = select('#copy');
const label = copy.querySelector('span');
let timeout;
copy.onclick = async () => {
  const address = select('.contacts a').textContent.trim();
  try {
    await navigator.clipboard.writeText(address);
    label.textContent = 'Nusxalandi';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(select('.contacts a'));
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    label.textContent = 'Manzilni qo‘lda nusxalang';
  }
  clearTimeout(timeout);
  timeout = setTimeout(()=>{ label.textContent='Emailni nusxalash' },3000);
};
