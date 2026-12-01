/* Unified header with one brand heading; existing page tools and print forms stay untouched. */
(function(){
const items=[["index.html", "대시보드", "⌂"], ["aftercare.html", "건강상담 및 사후관리", "♡"], ["health.html", "보건일지", "▤"], ["edu.html", "MSDS 교육일지", "▣"], ["warning.html", "관리요령·경고표지", "⚠"], ["msds.html", "MSDS 관리대장", "▤"], ["vuln.html", "취약근로자", "♧"], ["risk.html", "보건 위험성평가", "⬡"], ["weather.html", "현장 기상 모니터", "☀"], ["rules.html", "보건기준 핵심정리", "▧"]];
function render(){
 if(document.querySelector('.ec-appbar'))return;
 const page=(location.pathname.split('/').pop()||'index.html');
 const root=document.createElement('div');root.className='ec-appbar';root.setAttribute('role','banner');
 root.innerHTML=`<div class="ec-header-inner"><div class="ec-brand-logo" aria-hidden="true">✚</div><div class="ec-brand-block"><div class="ec-brand-title">Eunchong's 보건관리</div><div class="ec-brand-caption">CONSTRUCTION HEALTH MANAGEMENT</div></div><div class="ec-meta"><span class="ec-manager">담당자 · 구은총</span><span class="ec-site">더현대 부산 신축공사</span><a class="ec-home-link" href="index.html">⌂ 메인으로</a></div></div><nav class="ec-navigation" aria-label="보건관리 메뉴">${items.map(([href,title,icon])=>`<a href="${href}" class="${page===href?'active':''}" ${page===href?'aria-current="page"':''}><span class="nav-icon" aria-hidden="true">${icon}</span><span>${title}</span></a>`).join('')}</nav>`;
 document.body.insertBefore(root,document.body.firstChild);document.body.classList.add('ec-ready');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
})();