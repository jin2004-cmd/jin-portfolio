'use strict';
(function(g){
 const bound=(n,a,b)=>Math.min(b,Math.max(a,n));
 const fmt=(n,d=0)=>Number(n).toLocaleString('zh-CN',{maximumFractionDigits:d});
 const csv=(rows)=>'\ufeff'+rows.map(row=>row.map(v=>{const s=String(v??'');return '"'+(/^[\t\r\n ]*[=+@-]/.test(s)&&typeof v!=='number'?"'":"")+s.replaceAll('"','""')+'"'}).join(',')).join('\r\n');
 function exportText(name,content,type='text/csv;charset=utf-8') {const a=document.createElement('a');const url=URL.createObjectURL(new Blob([content],{type}));a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),15000)}
 const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
 const pct=(a,b)=>b?100*a/b:null;
 const $=id=>document.getElementById(id);
 const table=(heads,rows)=>`<div class="sheet"><table><thead><tr>${heads.map(x=>`<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`;
 const stats=(pairs)=>'<div class="metrics">'+pairs.map(([v,l])=>`<div><b class="num">${esc(v)}</b>${esc(l)}</div>`).join('')+'</div>';
 g.Lab={bound,fmt,csv,exportText,esc,pct,$,table,stats};
})(globalThis);
