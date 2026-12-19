const tips = [
  '托管运行时让团队把精力集中在 Agent 逻辑，而不是底层环境维护。',
  '接入 Entra 企业身份后，可以更自然地纳入企业统一认证与访问治理。',
  '通过 AI Gateway 汇聚模型入口，有助于统一审计、配额与调用策略。',
  '持久化 HOME 目录适合沉淀工作上下文、技能文件与长期配置。',
  '技能共享可以把高频流程标准化，帮助团队快速复制最佳实践。',
  '结合 GitHub 集成，代码、工作流与发布链路就能连成闭环。'
];

const tipButton = document.getElementById('tipButton');
const tipResult = document.getElementById('tipResult');

function getRandomTip() {
  const index = Math.floor(Math.random() * tips.length);
  return tips[index];
}

function renderTip() {
  const now = new Date();
  const currentTime = now.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  const tip = getRandomTip();

  tipResult.innerHTML = `
    <p class="tip-line"><strong>当前时间：</strong>${currentTime}</p>
    <p class="tip-line"><strong>随机小贴士：</strong>${tip}</p>
  `;
}

if (tipButton && tipResult) {
  tipButton.addEventListener('click', renderTip);
}
