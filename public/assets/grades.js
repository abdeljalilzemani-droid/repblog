(()=>{
const $=id=>document.getElementById(id),out=$('results'),input=$('marks'),threshold=$('threshold');
if(!out||!input||!threshold||!$('calculate'))return;
const normalize=s=>s.replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/٫/g,'.');
const fmt=n=>Number(n.toFixed(2)).toString();
function el(tag,text){const e=document.createElement(tag);if(text!=null)e.textContent=text;return e;}
function calculate(){
out.replaceChildren();
const raw=normalize(input.value).trim(),parts=raw.split(/[;؛\n\t]+/).map(x=>x.trim()).filter(Boolean);
const marks=parts.map(x=>/^\d+(?:[.,]\d+)?$/.test(x)?Number(x.replace(',','.')):NaN);
const t=Number(normalize(threshold.value));
if(!marks.length||marks.some(x=>!Number.isFinite(x)||x<0||x>20)||threshold.value.trim()===''||!Number.isFinite(t)||t<0||t>20){out.textContent='أدخل نقطاً صحيحة بين 0 و20، كل نقطة في سطر أو افصلها بفاصلة منقوطة. عتبة النجاح بين 0 و20.';return;}
const n=marks.length,sorted=[...marks].sort((a,b)=>a-b),avg=marks.reduce((a,b)=>a+b,0)/n,pass=marks.filter(x=>x>=t).length,med=(sorted[Math.floor((n-1)/2)]+sorted[Math.floor(n/2)])/2;
const groups=[[0,5],[5,10],[10,15],[15,20]].map(([a,b],i)=>({label:a+' – '+b+(i===3?' (شامل 20)':''),count:marks.filter(x=>x>=a&&(i===3?x<=b:x<b)).length}));
const rows=[['عدد النقط',n],['المعدل',fmt(avg)],['الوسيط',fmt(med)],['أعلى نقطة',fmt(sorted[n-1])],['أدنى نقطة',fmt(sorted[0])],['بلغوا العتبة',pass],['دون العتبة',n-pass],['نسبة بلوغ العتبة',fmt(100*pass/n)+'%']];
out.append(el('h2','ملخص نتائج القسم'));
const table=el('table'),tbody=el('tbody');for(const [k,v] of rows){const tr=el('tr'),th=el('th',k);th.scope='row';tr.append(th,el('td',v));tbody.append(tr);}table.append(tbody);out.append(table,el('h3','توزيع النقط'));
for(const g of groups){const label=el('p',g.label+': '+g.count+' ('+fmt(g.count/n*100)+'%)');const bar=el('progress');bar.max=n;bar.value=g.count;bar.setAttribute('aria-label',g.label);bar.style.width='100%';out.append(label,bar);}
const csv=el('button','تحميل ملخص CSV');csv.type='button';csv.className='secondary';csv.onclick=()=>{const data='\uFEFF'+[['المؤشر','القيمة'],...rows,...groups.map(g=>[g.label,g.count])].map(r=>r.join(';')).join('\r\n');const url=URL.createObjectURL(new Blob([data],{type:'text/csv;charset=utf-8'})),a=el('a');a.href=url;a.download='repblog-class-summary.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);};
out.append(csv);
}
$('calculate').onclick=calculate;
const clear=el('button','مسح النقط والنتائج');clear.type='button';clear.className='secondary';clear.onclick=()=>{input.value='';out.replaceChildren();input.focus();};$('calculate').after(clear);
})();