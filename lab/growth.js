'use strict';
const {$,fmt,esc,stats,table}=Lab;const rows=GrowthRows;
const names=['播放量','收藏量','新增粉丝','每千播放收藏','每万播放新增粉丝'];
const ratio=(n,d,scale)=>d>0?n/d*scale:null;
const calc=(a,i)=>i<3?a[3+i]:i===3?ratio(a[4],a[3],1000):ratio(a[5],a[3],10000);
const totals=ss=>ss.reduce((a,r)=>[a[0]+r[3],a[1]+r[4],a[2]+r[5]], [0,0,0]);
const num=(v,i)=>v===null?'—':fmt(v,i>=3?2:0);
for(const m of [...new Set(rows.map(r=>r[0].slice(0,7)))].sort().reverse())$('month').add(new Option(m,m));
function draw(){const cat=$('category').value,m=$('month').value,i=+$('metric').value;const set=rows.filter(r=>(cat==='全部'||r[2]===cat)&&(!m||r[0].startsWith(m)));const [views,saves,fans]=totals(set);
 $('overview').innerHTML='<h2>当前样本 · '+set.length+' 条</h2>'+stats([[fmt(views),'合计播放'],[num(ratio(saves,views,1000),3),'每千播放收藏'],[num(ratio(fans,views,10000),4),'每万播放新增粉丝']]);
 const top=[...set].filter(r=>calc(r,i)!==null).sort((a,b)=>calc(b,i)-calc(a,i)).slice(0,5);const high=top.length?calc(top[0],i):0;
 $('ranking').innerHTML=top.length?'<h3>前 '+top.length+' · '+names[i]+'</h3><div class="toplist">'+top.map(r=>`<div class="rowlabel"><span>${esc(r[1])} <span class="note">${r[0].slice(5)}</span></span><b class="num">${num(calc(r,i),i)}</b></div><div class="barline"><i style="width:${high?100*calc(r,i)/high:0}%"></i></div>`).join('')+'</div>':'<p class="empty">暂无可比较作品，换一个题材或月份。</p>';
 const groups=['机会与渠道','面试与表达','求职话题'].map(n=>{const a=set.filter(r=>r[2]===n),[v,s,f]=totals(a);return[n,a.length,num(ratio(s,v,1000),3),num(ratio(f,v,10000),4)]});
 $('readout').innerHTML='<p>例如，11 月 7 日的招聘清单每万次播放约带来 <b>9.66</b> 个新增粉丝；12 月 7 日的面试提问约为 <b>2.27</b> 个。这组观察帮助选题，不证明清单形式本身导致涨粉。</p><h3>按题材对比当前样本</h3>'+table(['题材','作品数','千播收藏','万播涨粉'],groups);
}
$('filters').onchange=draw;draw();
