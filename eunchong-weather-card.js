/* Dashboard weather summary: Open-Meteo public forecast, no API key. */
(function () {
  'use strict';
  const ids = {temp:'ecWeatherTemp', feel:'ecWeatherFeel', humidity:'ecWeatherHumidity', wind:'ecWeatherWind'};
  const byId = id => document.getElementById(id);
  const DEFAULT_COORDS = {lat:35.15,lon:128.91}; // provisional, same default as weather.html
  const fmt = (v,unit,digits=1) => Number.isFinite(Number(v)) && v !== null && v !== '' ? Number(v).toFixed(digits) + '<small>'+unit+'</small>' : '—<small>'+unit+'</small>';
  let busy = false;
  function coordinates() {
    try {
      const v = JSON.parse(localStorage.getItem('hl_site') || 'null');
      const lat=Number(v && v.lat), lon=Number(v && v.lon);
      if(v && Number.isFinite(lat) && Number.isFinite(lon) && lat>=33 && lat<=39 && lon>=124 && lon<=132) return {lat,lon,custom:true};
    } catch(e) {}
    return {...DEFAULT_COORDS, custom:false};
  }
  function condition(code) {
    if(code===0) return '맑음';
    if([1,2].includes(code)) return '대체로 맑음';
    if(code===3) return '흐림';
    if([45,48].includes(code)) return '안개';
    if([51,53,55,56,57].includes(code)) return '이슬비';
    if([61,63,65,66,67,80,81,82].includes(code)) return '비';
    if([71,73,75,77,85,86].includes(code)) return '눈';
    if([95,96,99].includes(code)) return '뇌우';
    return '기상 정보';
  }
  async function update() {
    if(busy) return;
    busy=true;
    const btn=byId('ecWeatherRefresh'), status=byId('ecWeatherStatus');
    btn.disabled=true;
    status.textContent='기상 데이터 조회 중…';
    const coords=coordinates();
    const url=new URL('https://api.open-meteo.com/v1/forecast');
    const params={latitude:coords.lat,longitude:coords.lon,current:'temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code',wind_speed_unit:'ms',timezone:'Asia/Seoul',forecast_days:'1'};
    for(const [k,v] of Object.entries(params)) url.searchParams.set(k,String(v));
    const ac = new AbortController(), timeout=setTimeout(()=>ac.abort(),12000);
    try {
      const res=await fetch(url.toString(),{signal:ac.signal,headers:{Accept:'application/json'},cache:'no-store'});
      if(!res.ok) throw new Error('HTTP '+res.status);
      const json=await res.json(), c=json.current;
      if(!c || !Number.isFinite(c.temperature_2m)) throw new Error('missing current weather');
      byId(ids.temp).innerHTML=fmt(c.temperature_2m,'℃');
      byId(ids.feel).innerHTML=fmt(c.apparent_temperature,'℃');
      byId(ids.humidity).innerHTML=fmt(c.relative_humidity_2m,'% ',0);
      byId(ids.wind).innerHTML=fmt(c.wind_speed_10m,'m/s');
      byId('ecWeatherCondition').textContent=condition(c.weather_code);
      const time=(typeof c.time==='string' ? c.time.replace('T',' ') : '시간 정보 없음');
      status.textContent='기상 자료 기준 '+time+' (KST)'+(coords.custom?' · 저장된 현장 좌표':' · 임시 위치 좌표');
    } catch(e) {
      for(const [key,id] of Object.entries(ids)) byId(id).innerHTML='—<small>'+({temp:'℃',feel:'℃',humidity:'%',wind:'m/s'}[key])+'</small>';
      byId('ecWeatherCondition').textContent='조회 불가';
      status.textContent='현재 기상 정보를 불러오지 못했습니다. 연결 상태를 확인하거나 새로고침해 주세요.';
    } finally {clearTimeout(timeout);btn.disabled=false;busy=false;}
  }
  document.addEventListener('DOMContentLoaded',()=>{if(!byId('ecWeatherTemp')) return;byId('ecWeatherRefresh').addEventListener('click',update);update();});
  window.addEventListener('storage',event=>{if(event.key==='hl_site') update();});
})();
