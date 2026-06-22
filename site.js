const checklistItems = [...document.querySelectorAll('[data-check-item]')];
const progressOutput = document.getElementById('progress-output');
const resetButton = document.querySelector('[data-reset-checklist]');
const routeButtons = [...document.querySelectorAll('[data-route-type]')];
const routeResult = document.getElementById('route-result');
const storageKey = 'roco-world-guide-checklist-v1';

const routeAdvice = {
  pve: {
    title: '主线 PVE：先稳住一队主力',
    body: '今天先推进主线，资源集中给最常上场的 3-4 只精灵。卡关时先检查等级差、属性克制和技能搭配，再去补抓对应属性。'
  },
  pvp: {
    title: '后续 PVP：别只看开荒强度',
    body: '前 48 小时先别急着定终局阵容。优先保留速度、控制、反制、属性补盲这些功能位，等版本强度信息稳定后再重投入。'
  },
  collect: {
    title: '收集探索：先建立地图记录习惯',
    body: '遇到想抓但暂时抓不到的精灵，先记录地图区域和出现条件。每天固定打开地图工具核对新区域，减少重复跑图。'
  }
};

function loadChecklist() {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
  checklistItems.forEach((item, index) => {
    item.checked = saved[index] === true;
  });
}

function saveChecklist() {
  localStorage.setItem(storageKey, JSON.stringify(checklistItems.map((item) => item.checked)));
}

function updateProgress() {
  if (!progressOutput) return;
  const done = checklistItems.filter((item) => item.checked).length;
  progressOutput.textContent = `${done} / ${checklistItems.length}`;
}

function setRoute(type) {
  const advice = routeAdvice[type] || routeAdvice.pve;
  routeButtons.forEach((button) => {
    button.classList.toggle('is-active', button.dataset.routeType === type);
  });
  if (routeResult) {
    routeResult.innerHTML = `<h3>${advice.title}</h3><p>${advice.body}</p>`;
  }
}

if (checklistItems.length) {
  loadChecklist();
  updateProgress();
  checklistItems.forEach((item) => {
    item.addEventListener('change', () => {
      saveChecklist();
      updateProgress();
    });
  });
}

resetButton?.addEventListener('click', () => {
  checklistItems.forEach((item) => {
    item.checked = false;
  });
  saveChecklist();
  updateProgress();
});

routeButtons.forEach((button) => {
  button.addEventListener('click', () => setRoute(button.dataset.routeType));
});

if (routeResult) {
  setRoute('pve');
}
