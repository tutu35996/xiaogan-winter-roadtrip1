const root = document.querySelector('#trip');
const weekdays = ['周二', '周三', '周四'];
const xiaogan = { name: '孝感市槐荫公园', xy: '113.949428,30.923774' };
let activeTrip;

function external(href, label, className = '') {
  return `<a class="${className}" href="${href}" target="_blank" rel="noopener noreferrer">${label}<span aria-hidden="true">↗</span></a>`;
}

function amap(path, params) {
  return `https://uri.amap.com/${path}?${new URLSearchParams({ ...params, src: 'xiaogan-winter-roadtrip' })}`;
}

function search(name, city) {
  return amap('search', { keyword: name, city, callnative: '1' });
}

function drive(to, from) {
  const point = place => `${place.xy},${place.name}`;
  return amap('navigation', {
    ...(from ? { from: point(from) } : {}),
    to: point(to),
    mode: 'car',
    policy: '0',
    callnative: '1'
  });
}

function photo(photo, className = '') {
  return `<img class="${className}" src="./assets/${photo.file}" alt="${photo.caption}" ${className === 'hero-image' ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function timeline(items, trip) {
  return `<ol class="timeline">${items.map(([time, title, description, pin]) => {
    const place = trip.pins[pin];
    const link = place ? external(place.xy ? drive(place) : search(place.name, trip.city === '许昌' && pin === 'ski' ? '巩义' : trip.city), place.xy ? '高德导航' : '在高德查地点', 'text-link') : '';
    return `<li><span class="time">${time}</span><div><h4>${title}</h4><p>${description}</p>${link}</div></li>`;
  }).join('')}</ol>`;
}

function day(day, trip, key) {
  return `<article class="day" id="${key}-day${day.day}">
    <div class="day-meta"><time datetime="${day.date}">${day.date.slice(5).replace('-', '/')} · ${weekdays[day.day - 1]}</time><span>${day.weather}</span></div>
    <h3>${day.title}</h3>
    ${timeline(day.items, trip)}
    ${day.alternative ? `<details class="alternative"><summary>${day.alternative.title}</summary><p>${day.alternative.detail}</p>${timeline(day.alternative.items, trip)}</details>` : ''}
  </article>`;
}

function map(trip) {
  const pins = Object.values(trip.pins).filter(place => place.xy);
  const markers = pins.map(place => `${place.xy},${place.name}`).join('|');
  const query = new URLSearchParams({ markers, simple: '1', platform: 'pc' });
  return `<iframe class="embedded-map" title="${trip.city}景点互动地图" src="https://maps.amap.com/ssr/embed/marker?${query}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
}

function listSources(trip) {
  const references = [...trip.sourceKeys, 'weather', 'map', 'car', 'skill'];
  return `<details class="references"><summary>信息来源与照片授权</summary>
    <p>天气与行程核对日期为 2026-12-21（北京时间）。气温来自 Open-Meteo 城市数值模式，出发前刷新。地点坐标采用高德 GCJ-02。高速里程来自公开路线资料，时长含休息及快充，为排程估计。</p>
    <ul>${references.map(key => `<li>${external(...sources[key])}</li>`).join('')}</ul>
    <ul>${[trip.cover, trip.gallery].map(item => `<li>${external(item.source, item.caption)} · ${item.author} · ${external(item.licenseLink, item.license)} · 缩放及 WebP 转码</li>`).join('')}</ul>
  </details>`;
}

function render(key) {
  if (activeTrip === key) return;
  activeTrip = key;
  const trip = trips[key];
  const target = trip.pins[trip.target];
  document.title = `${trip.city}｜冬日自驾`;
  document.querySelectorAll('.switcher a').forEach(link => {
    if (link.dataset.trip === key) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  root.innerHTML = `
    <section class="hero" id="${key}" aria-labelledby="destination">
      ${photo(trip.cover, 'hero-image')}
      <div class="hero-shade"></div>
      <div class="hero-copy">
        <p class="route-line">湖北孝感 <span aria-hidden="true">→</span> ${trip.province}${trip.city}</p>
        <h1 id="destination">${trip.heading}</h1>
        <p class="hero-hook">${trip.hook}</p>
      </div>
      <a class="photo-label" href="${trip.cover.source}" target="_blank" rel="noopener noreferrer">${trip.cover.caption} ↗</a>
    </section>
    <div class="stats" aria-label="行程概览">
      <div><strong>3 天 2 晚</strong><span>4 位成人 · 2 间房</span></div>
      <div><strong>${trip.distance}</strong><span>单程参考</span></div>
      <div><strong>${trip.duration}</strong><span>含休息及补能</span></div>
    </div>
    <nav class="jump" aria-label="攻略目录">
      <a href="#${key}-day1">行程</a>
      <a href="#${key}-map">地图</a>
      <a href="#${key}-stay">住宿</a>
      <a href="#${key}-charge">充电</a>
      <a href="#${key}-budget">预算</a>
    </nav>
    <section class="intro padding">
      <p>${trip.reason}</p>
      ${external(drive(target, xiaogan), '高德看去程', 'button')}
    </section>
    <section class="padding itinerary" id="itinerary" aria-labelledby="schedule">
      <div class="section-head">
        <h2 id="schedule">三天安排</h2>
        <span>12 月 22–24 日</span>
      </div>
      <nav class="day-links" aria-label="跳转到指定日期">
        ${weekdays.map((name, index) => `<a href="#${key}-day${index + 1}">${22 + index} 日 · ${name}</a>`).join('')}
      </nav>
      ${trip.days.map(item => day(item, trip, key)).join('')}
    </section>
    <figure class="feature">
      ${photo(trip.gallery)}
      <figcaption>${trip.gallery.caption}</figcaption>
    </figure>
    <section class="padding section" id="${key}-map" aria-labelledby="map-title">
      <div class="section-head"><h2 id="map-title">地图与停车</h2><span>高德地图</span></div>
      <p class="route-summary">${trip.route}</p>
      ${map(trip)}
      <div class="actions">
        ${external(drive(target, xiaogan), '高德去程', 'button')}
        ${external(drive(xiaogan, target), '高德返程', 'button secondary')}
      </div>
      <p class="muted">城际导航以孝感市槐荫公园为起点参考，发车时在高德改成实际位置。嵌入图加载较慢时，可用上方导航和各景点链接。</p>
      <h3>景点停车</h3>
      <p>${trip.parking[1]}</p>
      ${external(search(trip.parking[0], trip.city), '高德找停车场', 'text-link')}
    </section>
    <section class="padding section stay" id="${key}-stay" aria-labelledby="stay-title">
      <div class="section-head"><h2 id="stay-title">住宿推荐</h2><span>12 月 22 日入住 · 24 日退房</span></div>
      <h3>${trip.hotel.name}</h3>
      <p>${trip.hotel.address}</p>
      <p>${trip.hotel.detail}</p>
      <div class="actions">
        ${external(sources[trip.hotel.source][1], '官网查房', 'button')}
        <a class="button secondary" href="tel:${trip.hotel.tel}">打给前台</a>
        ${external(search(trip.hotel.name, trip.city), '高德找酒店', 'button secondary')}
      </div>
      <p class="muted">建议你们夫妻住大床、爸妈住双床，两间连住两晚。订前问能否安排同层安静房、两间共四份早餐，以及停车入口和进出方式。房价与余房以订房页面或前台确认为准。</p>
    </section>
    <section class="padding section charge" id="${key}-charge" aria-labelledby="charge-title">
      <div class="section-head"><h2 id="charge-title">高速补能</h2><span>小鹏 MONA M03</span></div>
      <p>尽量满电出发。冬季按车机预计到站电量选站，低于 <strong>20%</strong> 就改选更近的可用快充。服务区以导航实际路线、行驶方向和车机桩状态为准。</p>
      <ul class="charge-list">${trip.charge.map(([direction, name, detail, keyword, city]) => `<li>
        <div class="label">${direction}</div>
        <div><h3>${name}</h3><p>${detail}</p>${external(search(keyword, city), '查充电站', 'text-link')}</div>
      </li>`).join('')}</ul>
      <p class="muted">进站前查看桩功率、空闲和故障信息。若双向站名相同，在车机里核对行驶方向再设为途经点。</p>
    </section>
    <section class="padding section" id="${key}-budget" aria-labelledby="budget-title">
      <div class="section-head"><h2 id="budget-title">费用预留</h2><span>估算 · 人民币</span></div>
      <dl class="budget">${trip.budget.map(([term, estimate]) => `<div><dt>${term}</dt><dd>${estimate}</dd></div>`).join('')}</dl>
      <p class="muted">按 4 位成人、1 台车、2 间房住 2 晚估算。基础合计含往返高速、补能和 3 天餐费。加上两间房的两晚实价后，再计入停车、门票和自选消费。</p>
      <aside class="note"><h3>${trip.practical[0]}</h3><p>${trip.practical[1]}</p></aside>
    </section>
    <div class="padding">${listSources(trip)}</div>`;
}

function syncRoute() {
  const fragment = location.hash.slice(1);
  const key = fragment.split('-')[0];
  render(Object.hasOwn(trips, key) ? key : activeTrip || 'jingdezhen');
  if (fragment === activeTrip) {
    window.scrollTo(0, 0);
  } else if (fragment) {
    document.getElementById(fragment)?.scrollIntoView();
  }
}

window.addEventListener('hashchange', syncRoute);
syncRoute();
