'use strict';
(function(g){
const dimensions=[['content','内容交付','能否独立把选题推进成可发布成品？'],['product','产品试玩与反馈','能否描述可复现的使用问题并给出建议？'],['data','数据复盘','能否说明指标口径、分母和下一步动作？'],['system','工具与流程','能否展示可复用的原型、规范或交接流程？']];
const roles={game:{name:'AI 产品运营',weights:[1,3,2,2]},media:{name:'内容运营',weights:[3,1,2,1]},growth:{name:'增长运营',weights:[2,1,3,2]}};
const demo=[{level:2,text:'海外品牌视频剪辑、字幕本地化及成片交付。',proof:'影像合集中的公开视频与原有分镜。'},{level:1,text:'试玩 AI 生成游戏，记录首次操作的理解障碍并反馈。',proof:''},{level:3,text:'独立运营求职账号，按作品播放、收藏和涨粉分别复盘。',proof:'作品导出与后台截图：11.12–12.11 播放 332.11 万，净增 1,916 粉。'},{level:2,text:'整理 7 类开头和 4 种话术，搭建电商脚本工作流。',proof:'公开试用台与复核流程可试；不等同于实习内部工具。'}];
function assess(input,weights){let total=0,cap=0;const items=dimensions.map(([key,title,hint],i)=>{const {level,text,proof}=input[i],w=weights[i];const clean=String(text??'').trim(),source=String(proof??'').trim();const n=!clean?0:Math.min(Number(level),source?3:1);cap+=w*3;total+=w*n;return{key,title,hint,text:clean,proof:source,level:n,w,gap:(3-n)*w,reason:!clean?'缺本人动作':!source?'缺可核对证据':n===3?'证据较完整':n===2?'补统计口径、结果或个人边界':'核对证据和角色范围'};});const next=[...items].filter(d=>d.w>0&&d.level<3).sort((a,b)=>b.gap-a.gap);return{items,next,score:cap?Math.round(100*total/cap):null};}
g.OfferBench={assess,roles,dimensions,demo};if(typeof module!=='undefined')module.exports=g.OfferBench;
})(globalThis);
