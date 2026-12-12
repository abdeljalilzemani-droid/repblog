(() => {
  const $ = id => document.getElementById(id);
  const ids = ['query','category','level','subject'];
  if (!ids.every(id => $(id)) || !$('count') || !$('empty')) return;
  const norm = s => String(s || '').toLowerCase().normalize('NFKD')
    .replace(/\p{M}/gu, '').replace(/ـ/g, '').replace(/[أإآ]/g,'ا')
    .replace(/ى/g,'ي').replace(/ة/g,'ه').trim();
  const aliases = {
    exams:'فرض فروض امتحان امتحانات تقويم تقييم اختبار اختبارات controle controles examen examens evaluation',
    timetables:'استعمال الزمن جدول الحصص emploi du temps horaire horaires',
    plans:'توزيع توازيع تخطيط سنوي مرحلي programmation progression',
    lessons:'جذاذة جذاذات درس دروس fiche fiches lecon',
    pioneer:'مدارس الريادة التعليم الصريح pionnier',
    admin:'وثائق ادارية وثيقة ادارية formulaire'
  };
  const subjects = {'اللغة الفرنسية':'francais french','اللغة العربية':'arabe arabic','الرياضيات':'math maths mathematiques'};
  const levels = ['الأول ابتدائي','الثاني ابتدائي','الثالث ابتدائي','الرابع ابتدائي','الخامس ابتدائي','السادس ابتدائي'];
  const ordinals = ['1 ١ 1ap cp','2 ٢ 2ap ce1','3 ٣ 3ap ce2','4 ٤ 4ap cm1','5 ٥ 5ap cm2','6 ٦ 6ap'];
  const cards = [...document.querySelectorAll('.doc')].map(el => {
    const d = el.dataset;
    const idx = levels.indexOf(d.level);
    const text = norm([el.textContent, d.level, d.subject, aliases[d.category], subjects[d.subject], idx >= 0 ? ordinals[idx] : ''].join(' '));
    return {el, text};
  });
  let saved = new Set();
  try { const data=JSON.parse(localStorage.getItem('repblog:favorites')||'[]'); if(Array.isArray(data)) saved=new Set(data.filter(x=>typeof x==='string')); } catch(e){}
  let onlySaved=false, limit=9;
  const keyFor=el=>el.querySelector('h3 a')?.getAttribute('href')?.replace(/^\//,'')||'';
  function updateSaved(){if($('saved-count'))$('saved-count').textContent=String(saved.size);}
  function mark(btn,key){const on=saved.has(key);btn.setAttribute('aria-pressed',String(on));btn.setAttribute('aria-label',on?'إزالة من المفضلة':'إضافة إلى المفضلة');btn.title=on?'إزالة من المفضلة':'إضافة إلى المفضلة';btn.textContent=on?'★':'☆';}
  for(const {el} of cards){const key=keyFor(el);if(!key)continue;const btn=document.createElement('button');btn.type='button';btn.className='favorite-btn';mark(btn,key);el.querySelector('.docmeta')?.append(btn);btn.onclick=()=>{if(saved.has(key))saved.delete(key);else saved.add(key);try{localStorage.setItem('repblog:favorites',JSON.stringify([...saved]));}catch(e){}mark(btn,key);updateSaved();filter();};}
  function switchTab(on){onlySaved=on;limit=9;for(const [id,state] of [['all-docs',!on],['saved-docs',on]]){const b=$(id);if(b){b.classList.toggle('active',state);b.setAttribute('aria-pressed',String(state));}}filter();}
  $('all-docs')?.addEventListener('click',()=>switchTab(false));
  $('saved-docs')?.addEventListener('click',()=>switchTab(true));
  $('load-more')?.addEventListener('click',()=>{limit+=9;filter();});
  updateSaved();
  function filter() {
    const words = norm($('query').value).split(/\s+/).filter(Boolean);
    let n = 0;
    for (const {el, text} of cards) {
      const d = el.dataset;
      const yes = words.every(w => /^\d+$/.test(w) ? text.split(/\s+/).includes(w) : text.includes(w)) &&
        (!$('category').value || d.category === $('category').value) &&
        (!$('subject').value || d.subject === $('subject').value || d.subject === 'جميع المواد') &&
        (!$('level').value || d.level === $('level').value || d.level === 'جميع المستويات');
      const match=yes&&(!onlySaved||saved.has(keyFor(el)));
      el.hidden=!match||n>=limit;
      if(match)n++;
    }
    $('count').textContent = n + ' وثائق';
    $('count').setAttribute('aria-live','polite');
    $('empty').hidden = n !== 0;
    $('empty').textContent=onlySaved?'لا توجد وثائق محفوظة تطابق البحث. اضغط على النجمة لحفظ وثيقة.':'لم نجد وثائق مطابقة. جرّب البحث بكلمة أخرى.';
    if($('load-more'))$('load-more').hidden=n<=limit;
  }
  for (const id of ids) $(id).addEventListener(id === 'query' ? 'input' : 'change', ()=>{limit=9;filter();});
  $('reset')?.addEventListener('click', () => { ids.forEach(id => $(id).value = ''); if ($('hero-query')) $('hero-query').value = ''; switchTab(false); });
  $('hero-search')?.addEventListener('submit', e => {
    e.preventDefault(); $('query').value = $('hero-query')?.value || '';
    switchTab(false); $('library')?.scrollIntoView({behavior:'smooth'});
  });
  const initial = new URLSearchParams(location.search).get('q');
  if (initial) $('query').value = initial;
  filter();
})();
