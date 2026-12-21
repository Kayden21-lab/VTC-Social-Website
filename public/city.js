const menu = [...document.querySelectorAll('[data-zone]')];
const districts = [...document.querySelectorAll('[data-map]')];
const sections = [...document.querySelectorAll('dialog section')];
const dialog = document.querySelector('dialog');
const chart = document.querySelector('.chart');
const tip = document.querySelector('#tip');
const anchors = [[21,43],[48,29],[51,67],[80,51],[81,76]];
const roboPreview = document.querySelector('#robo-preview');
let selected = 0;
function highlight(index) {
  selected = index;
  districts.forEach((district, i) => district.classList.toggle('lit', i === index));
  chart.style.setProperty('--tx', anchors[index][0] + '%');
  chart.style.setProperty('--ty', anchors[index][1] + '%');
  chart.style.setProperty('--ink', menu[index].style.getPropertyValue('--ink'));
  tip.firstElementChild.textContent = '0' + (index + 1) + ' | ' + menu[index].textContent;
  tip.lastElementChild.textContent = sections[index].querySelector('small').textContent;
}
function openDrawer(index) {
  highlight(index);
  sections.forEach((section, i) => section.hidden = i !== index);
  const showRobo = sections[index].id === 'automations';
  dialog.classList.toggle('automation-drawer', showRobo);
  if (showRobo && !roboPreview.firstElementChild) {
    const frame = document.createElement('iframe');
    frame.title = 'Interactive Robo House';
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.referrerPolicy = 'no-referrer';
    frame.src = 'robo-house.html';
    roboPreview.append(frame);
  }
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('open');
}
menu.forEach((button, i) => {
  for (const element of [button, districts[i]]) {
    element.addEventListener('pointerenter', () => highlight(i));
    element.addEventListener('click', () => openDrawer(i));
  }
  button.addEventListener('focus', () => highlight(i));
});
document.querySelector('#close').onclick = () => dialog.close();
dialog.addEventListener('close', () => {
  roboPreview.replaceChildren();
  document.body.classList.remove('open');
  dialog.querySelectorAll('video').forEach(video => video.pause());
  menu[selected].focus();
});
document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  const brief = [...new FormData(event.target)].map(([key,value]) => key + ': ' + value).join('\n');
  window.open('https://wa.me/6589950821?text=' + encodeURIComponent(brief), '_blank', 'noopener,noreferrer');
  event.target.querySelector('output').textContent = 'Brief prepared. Press Send in WhatsApp to deliver it.';
});
highlight(0);
const initialDistrict = menu.findIndex(button => '#' + button.textContent.toLowerCase() === location.hash);
if (initialDistrict >= 0) openDrawer(initialDistrict);
