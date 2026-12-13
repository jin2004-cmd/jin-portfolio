'use strict';
(function(g){
const defaults={days:4,tables:10,turns:2,people:8,avg:98,food:43,fee:4,fixed:9500,buffer:15,leads:1250,changes:24};
function plan(o){const slots=o.days*o.tables*o.turns*o.people,sell=Math.floor(slots*(1-o.buffer/100)),wants=Math.floor(o.leads*o.changes/100),orders=Math.min(sell,wants),extra=Math.max(0,wants-sell),contrib=o.avg-o.food-o.fee,breakEven=contrib>0?Math.ceil(o.fixed/contrib):null,gross=orders*o.avg,net=orders*contrib-o.fixed,util=Lab.pct(orders,sell);return{slots,sell,wants,orders,extra,contrib,breakEven,gross,net,util}}
g.PlanBench={plan,defaults};if(typeof module!=='undefined')module.exports=g.PlanBench;
})(globalThis);
