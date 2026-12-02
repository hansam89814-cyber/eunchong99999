/* Consistent inline vector icons; no external icon fonts or network dependency. */
(function(){
const paths={
'home':'<path d="m3 10 9-7 9 7"/><path d="M5 9v12h14V9"/><path d="M9 21v-7h6v7"/>',
'heart-pulse':'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/><path d="M3.4 12H8l2-3 3.3 6 1.9-3h5.3"/>',
'clipboard-list':'<rect x="5" y="4" width="14" height="18" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="M9 11h6M9 15h6M9 19h4"/>',
'graduation-cap':'<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v6c3 3 9 3 12 0v-6M22 9v7"/>',
'triangle-alert':'<path d="m10.3 3.6-8.8 15.2A2 2 0 0 0 3.2 22h17.6a2 2 0 0 0 1.7-3.2L13.7 3.6a2 2 0 0 0-3.4 0Z"/><path d="M12 9v5M12 18h.01"/>',
'files':'<rect x="7" y="6" width="13" height="16" rx="2"/><path d="M4 18V4a2 2 0 0 1 2-2h10M10 11h7M10 15h7"/>',
'users':'<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M17 4a3 3 0 0 1 0 6M18 15a5 5 0 0 1 3 5v1"/>',
'shield-check':'<path d="m12 2 9 4v6c0 6-4.2 9-9 10-4.8-1-9-4-9-10V6l9-4Z"/><path d="m8 12 3 3 5-6"/>',
'cloud-sun':'<path d="M12 3v2M4.9 4.9l1.4 1.4M3 12h2M19.1 4.9l-1.4 1.4"/><path d="M9 8a4 4 0 0 1 7.5 1.9"/><path d="M7 20h12a3 3 0 0 0 .2-6 5 5 0 0 0-9.7-1.4A3.8 3.8 0 0 0 7 20Z"/>',
'book-open':'<path d="M12 7c-3-3-7-3-10-2v14c4-1 7-1 10 2 3-3 6-3 10-2V5c-3-1-7-1-10 2ZM12 7v14"/>',
'hard-hat':'<path d="M3 15h18v3H3zM5 15v-3a7 7 0 0 1 5-6.7M14 5.3A7 7 0 0 1 19 12v3M10 5V3h4v2M12 5v10"/>',
'chart-column':'<path d="M3 21h18M5 17h3v4H5zM11 11h3v10h-3zM17 5h3v16h-3z"/>',
'calendar-days':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h3M13 14h3"/>',
'heart-handshake':'<path d="M12 7c-2-3-6-2-7 1-1 3 2 5 7 9 5-4 8-6 7-9-1-3-5-4-7-1Z"/><path d="M2 17l4 3h4M22 17l-4 3h-4"/>',
'arrow-right':'<path d="M4 12h16m-6-6 6 6-6 6"/>',
'cloud':'<path d="M6 19h12a4 4 0 0 0 .3-8A6 6 0 0 0 6.7 10 4.5 4.5 0 0 0 6 19Z"/>',
};
const items=[['index.html','대시보드','home'],['aftercare.html','건강상담 및 사후관리','heart-pulse'],['health.html','보건일지','clipboard-list'],['edu.html','MSDS 교육일지','graduation-cap'],['warning.html','관리요령·경고표지','triangle-alert'],['msds.html','MSDS 관리대장','files'],['vuln.html','취약근로자','users'],['risk.html','보건 위험성평가','shield-check'],['weather.html','현장 기상 모니터','cloud-sun'],['rules.html','보건기준 핵심정리','book-open']];
function svg(name, cls='') {return `<svg class="ec-svg ${cls}" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths['clipboard-list']}</svg>`;}
function render(){
 document.querySelectorAll('[data-ec-icon]').forEach(el=>{el.innerHTML=svg(el.dataset.ecIcon, 'ec-dashboard-icon');});
 if(document.querySelector('.ec-appbar'))return;
 const page=location.pathname.split('/').pop()||'index.html';
 const root=document.createElement('div');root.className='ec-appbar';root.setAttribute('role','banner');
 root.innerHTML=`<div class="ec-header-inner"><div class="ec-brand-logo" aria-hidden="true">${svg('hard-hat','ec-logo-icon')}</div><div class="ec-brand-block"><div class="ec-brand-title">Eunchong's 보건관리</div><div class="ec-brand-caption">CONSTRUCTION HEALTH MANAGEMENT</div></div><div class="ec-meta"><span class="ec-manager">${svg('users')}담당자 · 구은총</span><span class="ec-site">더현대 부산 신축공사</span><a class="ec-home-link" href="index.html">${svg('home')} 메인으로</a></div></div><nav class="ec-navigation" aria-label="보건관리 메뉴">${items.map(([href,title,icon])=>`<a href="${href}" class="${page===href?'active':''}" ${page===href?'aria-current="page"':''}><span class="nav-icon" aria-hidden="true">${svg(icon)}</span><span>${title}</span></a>`).join('')}</nav>`;
 document.body.insertBefore(root,document.body.firstChild);document.body.classList.add('ec-ready');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
})();
