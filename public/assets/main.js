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
  function filter() {
    const words = norm($('query').value).split(/\s+/).filter(Boolean);
    let n = 0;
    for (const {el, text} of cards) {
      const d = el.dataset;
      const yes = words.every(w => /^\d+$/.test(w) ? text.split(/\s+/).includes(w) : text.includes(w)) &&
        (!$('category').value || d.category === $('category').value) &&
        (!$('subject').value || d.subject === $('subject').value || d.subject === 'جميع المواد') &&
        (!$('level').value || d.level === $('level').value || d.level === 'جميع المستويات');
      el.hidden = !yes;
      if (yes) n++;
    }
    $('count').textContent = n + ' وثائق';
    $('count').setAttribute('aria-live','polite');
    $('empty').hidden = n !== 0;
  }
  for (const id of ids) $(id).addEventListener(id === 'query' ? 'input' : 'change', filter);
  $('reset')?.addEventListener('click', () => { ids.forEach(id => $(id).value = ''); if ($('hero-query')) $('hero-query').value = ''; filter(); });
  $('hero-search')?.addEventListener('submit', e => {
    e.preventDefault(); $('query').value = $('hero-query')?.value || '';
    filter(); $('library')?.scrollIntoView({behavior:'smooth'});
  });
  const initial = new URLSearchParams(location.search).get('q');
  if (initial) $('query').value = initial;
  filter();
})();
