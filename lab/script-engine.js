'use strict';
(function(g){
const targets={demo:['产品演示','先让观众看到动作和结果，再讲怎么做'],tutorial:['新手教程','先明确要完成的任务，按操作顺序展示'],story:['场景种草','先交代具体场景，再把功能放进场景']};
const channels={short:['抖音 / Reels','9:16','重点信息别压在右侧按钮区；用画面先说清结果'],red:['小红书','3:4 / 9:16','首屏亮出使用场景，字幕中补充可保存的步骤'],bili:['B 站','16:9','把操作步骤写进章节标题；保留关键界面细节']};
const samples={game:{name:'关卡工坊',aud:'第一次做游戏的同学',benefit:'从模板生成一张可玩的地图',proof:'同屏录制选模板、改地图、点试玩三步',action:'从一个模板做出自己的关卡',target:'tutorial',platform:'bili',length:30},cup:{name:'通勤杯',aud:'每天带水走地铁的人',benefit:'单手开盖',proof:'固定机位实拍单手开合，并展示杯身尺寸',action:'对照尺寸查看是否适合自己的背包',target:'story',platform:'red',length:20},risk:{name:'效率工具',aud:'需要批量出稿的新手',benefit:'全网第一，保证 100% 出爆款',proof:'',action:'先测试一条脚本',target:'demo',platform:'short',length:15}};
function create(o){
 const flags=[],log=[];o={...o};for(const k of ['name','aud','benefit','proof','action'])o[k]=String(o[k]??'').trim();
 const {name,aud,benefit,proof,action,length,target,platform}=o;
 if(!targets[target]||!channels[platform]||![15,20,30,45].includes(length))throw Error('渠道、目标或时长不在支持范围。');
 if(!name||!aud||!benefit||!action)flags.push(['必填项','先补产品、人群、卖点和行动指令。',true]);
 if(!proof)flags.push(['证据缺口','补实拍、录屏或可核验出处。缺证据时只允许内部预览。',true]);
 const checkable=[benefit,action].join(' ');
 const rules=[[/全网第一|最好|最强|行业第一|绝对领先|顶级/,'绝对化表述','改成可展示的具体动作或可核实的对比口径。'],[/保证|一定|必火|零风险|百分之百|100\s*%/i,'结果承诺','不要承诺播放、收益或效果，写观众能做的下一步。'],[/根治|包治|药到病除|三天见效/,'功效宣称','删除未经核实的功效描述；此工具不提供行业合规结论。']];
 for(const [re,title,reason] of rules){const hit=checkable.match(re);if(hit)flags.push([title,`命中「${hit[0]}」。${reason}`,true]);}
 if(benefit.length>33)flags.push(['口播易拥挤','把卖点压成一个动作，其他信息放在字幕。',false]);
 if(!flags.length)flags.push(['未命中内置规则','仍需人工确认真实性、素材授权和平台要求。',false]);
 const v=flags.filter(i=>i[2]).length;
 log.push(['需求解析',`${targets[target][0]} · ${channels[platform][0]} · ${length} 秒`,true]);log.push(['模板选择',targets[target][1],true]);log.push(['证据检查',proof?'有待人工核验的证据输入':'缺少证据',!!proof]);log.push(['文案筛查',v?`发现 ${v} 项发布阻断`:'未发现内置阻断项',!v]);log.push(['交付检查',channels[platform][2],!v]);
 const units=length===15?[3,4,5,3]:length===20?[3,5,8,4]:length===30?[4,7,13,6]:[4,10,22,9];
 const hook={demo:[`看一下 ${name||'这个产品'} 怎么做到「${benefit||'待补卖点'}」。`,`给结果特写，再切正面操作。`],tutorial:[`如果你是${aud||'新手'}，先跟我完成一个动作。`,`展示完成状态，在屏幕上标出第一步的位置。`],story:[`做这件事之前，我最想试的是：${benefit||'待补卖点'}。`,`进入使用现场，先拍手或光标动作，不先念功能表。`]};
 const beats=[['开场',...hook[target]],['交代场景',`这是 ${name||'[产品]'}。这条只讲「${benefit||'[可验证动作]'}」。`,'展示界面或实物，让观众看清从哪开始。'],['展示证据',proof?'把操作过程和结果放在同一条镜头里。':'先补一个能核对的展示片段。',proof||'[待补：一镜到底录屏 / 实拍对照 / 公开来源]'],['给下一步',action||'[待补：一个明确行动]',channels[platform][2]]];
 let t=0;const scene=beats.map(([title,line,visual],i)=>{const a=t;t+=units[i];return [a,t,title,line,visual]});return{v,flags,log,scene,ratio:channels[platform][1],input:o};
}
g.ScriptBench={create,targets,channels,samples};if(typeof module!=='undefined')module.exports=g.ScriptBench;
})(globalThis);
