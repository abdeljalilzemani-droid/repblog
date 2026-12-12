const $=id=>document.getElementById(id);const doc=$('document'),original=doc.innerHTML,key='modarres-ma:'+location.pathname;function status(s){$('status').textContent=s}function clean(html){const t=document.createElement('template');t.innerHTML=html;t.content.querySelectorAll('script,iframe,object,embed,style,link,meta,form,input,button,svg,math,base,video,audio,source').forEach(x=>x.remove());for(const x of t.content.querySelectorAll('*'))for(const a of [...x.attributes])if(/^on/i.test(a.name)||['src','srcset','href','style'].includes(a.name))x.removeAttribute(a.name);return t.innerHTML}try{const saved=localStorage.getItem(key);if(saved)doc.innerHTML=clean(saved)}catch(e){}doc.addEventListener('paste',e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))});$('print').onclick=()=>window.print();$('save').onclick=()=>{try{localStorage.setItem(key,clean(doc.innerHTML));status('تم الحفظ محليا.')}catch(e){status('تعذر الحفظ المحلي في هذا المتصفح.')}};$('restore').onclick=()=>{if(confirm('استعادة النموذج الأصلي وحذف التعديلات المحلية؟')){doc.innerHTML=original;try{localStorage.removeItem(key)}catch(e){}status('تمت الاستعادة.')}};$('download').onclick=()=>{const html='<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>وثيقة الأستاذ</title><style>body{font-family:Tahoma,Arial,sans-serif;line-height:1.7;padding:25px}table{width:100%;border-collapse:collapse}th,td{border:1px solid #555;padding:8px}h2{text-align:center}@media print{body{padding:0}}</style><body contenteditable="true">'+clean(doc.innerHTML)+'</body></html>';const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=location.pathname.split('/').pop().replace(/\.html$/,'')+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
;(()=>{const b=document.getElementById('student-print');if(b)b.onclick=()=>{if(!doc.querySelector('.answer-key')){status('التصحيح غير محدد؛ راجع الوثيقة قبل الطباعة.');return}document.body.classList.add('student-print');window.print();};window.addEventListener('afterprint',()=>document.body.classList.remove('student-print'));document.getElementById('apply-profile').onclick=()=>{let p;try{p=JSON.parse(localStorage.getItem('repblog:profile')||'{}')}catch(e){p={}}if(!p||!['teacher','school','classroom'].some(k=>typeof p[k]==='string'&&p[k])){status('أدخل بياناتك أولاً من رابط بيانات الأستاذ أسفل الصفحة.');return}let block=doc.querySelector('.teacher-profile');if(!block){block=document.createElement('p');block.className='teacher-profile';doc.prepend(block)}block.textContent=[['الأستاذ',p.teacher],['المؤسسة',p.school],['القسم',p.classroom]].filter(x=>typeof x[1]==='string'&&x[1]).map(x=>x.join(': ')).join(' | ');status('تم إدراج بيانات الأستاذ. يمكنك تعديلها وحفظ الوثيقة.')}})();

/* Export a genuine uncompressed OOXML package without external services. */
(()=>{
  const toolbar=document.querySelector('.editorbar');
  if(!toolbar || !doc)return;
  const enc=new TextEncoder();
  const esc=s=>String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'})[c]);
  const crc32=bytes=>{let c=0xffffffff;for(const b of bytes){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^0xffffffff)>>>0;};
  function zip(files){
    let offset=0,cdSize=0;const chunks=[],central=[];
    for(const [name,content] of Object.entries(files)){
      const n=enc.encode(name),d=enc.encode(content),crc=crc32(d);
      const h=new Uint8Array(30),v=new DataView(h.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint16(12,33,true);v.setUint32(14,crc,true);v.setUint32(18,d.length,true);v.setUint32(22,d.length,true);v.setUint16(26,n.length,true);
      chunks.push(h,n,d);
      const ch=new Uint8Array(46),cv=new DataView(ch.buffer);cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0x800,true);cv.setUint16(14,33,true);cv.setUint32(16,crc,true);cv.setUint32(20,d.length,true);cv.setUint32(24,d.length,true);cv.setUint16(28,n.length,true);cv.setUint32(42,offset,true);central.push(ch,n);cdSize+=ch.length+n.length;offset+=h.length+n.length+d.length;
    }
    const end=new Uint8Array(22),ev=new DataView(end.buffer);ev.setUint32(0,0x06054b50,true);ev.setUint16(8,Object.keys(files).length,true);ev.setUint16(10,Object.keys(files).length,true);ev.setUint32(12,cdSize,true);ev.setUint32(16,offset,true);
    return new Blob([...chunks,...central,end],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
  }
  const dir=el=>el.closest('[dir]')?.getAttribute('dir')==='ltr'?'ltr':'rtl';
  function p(text,rtl=true,heading=false,bold=false){
    const align=heading?'center':rtl?'right':'left';
    const runs=String(text).split(/\r?\n/).map((line,i)=>(i?'<w:r><w:br/></w:r>':'')+'<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/>'+(heading||bold?'<w:b/><w:bCs/>':'')+'<w:sz w:val="'+(heading?30:24)+'"/><w:szCs w:val="'+(heading?30:24)+'"/>'+(rtl?'<w:rtl/>':'')+'</w:rPr><w:t xml:space="preserve">'+esc(line)+'</w:t></w:r>').join('');
    return '<w:p><w:pPr>'+(rtl?'<w:bidi/>':'')+'<w:spacing w:after="120"/><w:jc w:val="'+align+'"/></w:pPr>'+runs+'</w:p>';
  }
  function blocks(el){
    let out='';
    for(const node of el.childNodes){
      if(node.nodeType===3){if(node.textContent.trim())out+=p(node.textContent,dir(el)==='rtl');continue;}
      if(node.nodeType!==1)continue;
      const tag=node.tagName,rtl=dir(node)==='rtl';
      if(tag==='TABLE'){
        const rows=Array.from(node.rows);const cols=Math.max(1,...rows.map(r=>Array.from(r.cells).reduce((n,c)=>n+c.colSpan,0)));const w=Math.floor(9360/cols);
        out+='<w:tbl><w:tblPr>'+(rtl?'<w:bidiVisual/>':'')+'<w:tblW w:w="9360" w:type="dxa"/><w:tblBorders>'+['top','left','bottom','right','insideH','insideV'].map(k=>'<w:'+k+' w:val="single" w:sz="4" w:color="808080"/>').join('')+'</w:tblBorders></w:tblPr><w:tblGrid>'+Array(cols).fill('<w:gridCol w:w="'+w+'"/>').join('')+'</w:tblGrid>'+rows.map(r=>'<w:tr>'+Array.from(r.cells).map(c=>'<w:tc><w:tcPr><w:tcW w:w="'+(w*c.colSpan)+'" w:type="dxa"/>'+(c.colSpan>1?'<w:gridSpan w:val="'+c.colSpan+'"/>':'')+'</w:tcPr>'+p(c.innerText||c.textContent,dir(c)==='rtl',false,c.tagName==='TH')+'</w:tc>').join('')+'</w:tr>').join('')+'</w:tbl>';
      }else if(/^H[1-6]$/.test(tag)){out+=p(node.innerText||node.textContent,rtl,true);}
      else if(['P','LI','PRE','BLOCKQUOTE'].includes(tag)){out+=p((tag==='LI'?'• ':'')+(node.innerText||node.textContent),rtl);}
      else if(tag==='HR'){out+=p('────────────────────',rtl);}
      else if(tag==='BR'){out+=p('',rtl);}
      else{out+=blocks(node);}
    }
    return out;
  }
  function downloadWord(student){
    const clone=doc.cloneNode(true);
    if(student){if(!clone.querySelector('.answer-key')){status('لا توجد عناصر تصحيح منفصلة.');return;}clone.querySelectorAll('.answer-key').forEach(e=>e.remove());}
    const body=blocks(clone);
    const files={
      '[Content_Types].xml':'<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
      '_rels/.rels':'<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
      'word/document.xml':'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+body+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>'
    };
    const url=URL.createObjectURL(zip(files)),a=document.createElement('a');a.href=url;a.download=(location.pathname.split('/').filter(Boolean).pop()||'repblog').replace(/\.html$/,'')+(student?'-student':'')+'.docx';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);status('تم تجهيز ملف Word القابل للتعديل.');
  }
  function add(label,student){const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=label;b.onclick=()=>{try{downloadWord(student)}catch(e){status('تعذر إنشاء ملف Word. جرّب الطباعة أو التحميل بصيغة HTML.')}};toolbar.appendChild(b);}
  add('تحميل Word (.docx)',false);
  if(doc.querySelector('.answer-key'))add('Word للمتعلم دون التصحيح',true);
})();
