(()=>{
const $=id=>document.getElementById(id),form=$('math-generator'),doc=$('document');if(!form||!doc)return;
const levels=['الأول','الثاني','الثالث','الرابع','الخامس','السادس'];
const rand=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
function question(l,kind,i){
 const max=[10,50,200,500,1000,2000][l-1],a=rand(2,max),b=rand(1,max);
 if(kind==='word'){
  const unit=rand(2,30),qty=rand(2,12);
  if(l>=3&&i%3===0)return {q:'ثمن كتاب '+unit+' درهماً. ما ثمن '+qty+' كتب؟',a:unit*qty+' درهماً'};
  const total=rand(3,max),used=rand(1,total-1);
  return i%2===0?{q:'في مكتبة القسم '+total+' كتاباً. أضيف إليها '+used+' كتاباً. كم أصبح عدد الكتب؟',a:(total+used)+' كتاباً'}:{q:'في صندوق '+total+' قلماً. وزع الأستاذ '+used+' قلماً. كم بقي؟',a:(total-used)+' قلماً'};
 }
 if(kind==='mixed'&&l>=3&&i%4===2){const x=rand(2,20),y=rand(2,15);
  if(l===3)return {q:'احسب محيط مربع طول ضلعه '+x+' سم.',a:4*x+' سم'};
  if(l===4)return {q:'احسب محيط مستطيل طوله '+x+' سم وعرضه '+y+' سم.',a:2*(x+y)+' سم'};
  if(l===5)return {q:'احسب مساحة مستطيل طوله '+x+' م وعرضه '+y+' م.',a:x*y+' م²'};
  const den=rand(2,8),num=rand(1,den-1),k=rand(2,20);return {q:'احسب '+num+'/'+den+' من '+(den*k)+'.',a:String(num*k)};
 }
 if(kind==='mixed'&&i%4===3)return question(l,'word',i);
 const op=i%(l<=2?2:4);
 if(op===0)return {q:'احسب: '+a+' + '+b,a:String(a+b)};
 if(op===1)return {q:'احسب: '+Math.max(a,b)+' − '+Math.min(a,b),a:String(Math.abs(a-b))};
 if(op===2){const x=rand(2,l===3?9:35),y=rand(2,l===3?9:25);return {q:'احسب: '+x+' × '+y,a:String(x*y)};}
 const x=rand(2,l===3?9:25),y=rand(2,l===3?10:45);return {q:'احسب: '+(x*y)+' ÷ '+x,a:String(y)};
}
function build(l,k,n){const out=[],seen=new Set();for(let i=0;i<n;i++){let x=question(l,k,i);for(let j=0;j<20&&seen.has(x.q);j++)x=question(l,k,i);seen.add(x.q);out.push(x);}return out;}
function node(tag,txt){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;return n;}
form.addEventListener('submit',e=>{e.preventDefault();const l=Number($('gen-level').value),n=Number($('gen-count').value),kind=$('gen-topic').value;if(!Number.isInteger(l)||l<1||l>6||![5,10].includes(n)||!['mixed','calc','word'].includes(kind))return;if(!confirm('استبدال محتوى المحرر؟ احفظ أو حمّل تعديلاتك أولاً عند الحاجة.'))return;
const title=$('gen-title').value.trim()||'فرض تدريبي في الرياضيات',period=$('gen-period').value,items=build(l,kind,n),pts=20/n,frag=document.createDocumentFragment();
frag.append(node('h2',title+' – '+levels[l-1]+' ابتدائي'),node('p','الاسم: ................... القسم: ................... التاريخ: ...................'),node('p',(period?period+' | ':'')+'النقطة: .... / 20'));
items.forEach((x,i)=>frag.append(node('h3',(i+1)+'. '+x.q+' ('+pts+' نقط)'),node('p','...........................................................................')));
const ans=node('section');ans.className='answer-key';ans.append(node('h3','التصحيح وسلم التنقيط المقترح'));items.forEach((x,i)=>ans.append(node('p',(i+1)+'. '+x.a+' ('+pts+' نقط)')));frag.append(ans);doc.replaceChildren(frag);$('status').textContent='تم توليد فرض جديد من 20 نقطة.';doc.scrollIntoView({block:'start'});});
})();