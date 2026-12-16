// ===== MOCK DATA: edit freely. All screens compute their numbers from ITEMS, so they always match. =====
export type TopicKey='tax'|'customs'|'debt'|'budget'|'pay'|'invest'|'minister';
export type Sent='neg'|'neu'|'pos';
export type Platform='news'|'facebook'|'youtube'|'telegram'|'other';
export type Pair=[string,string]; // [Arabic, English]
export interface Item{id:number;platform:Platform;media:string;source:string;day:number;text:Pair;topic:TopicKey;sent:Sent;stance:'against'|'neutral'|'supportive';ev:Pair;reactions:number;comments:number;shares:number;views:number;author:string;story:string}
export const APP_NAME:Pair=['٣٦٠° الذكاء الإعلامي','360° Media Intelligence'];
export const TOPICS:Record<TopicKey,Pair>={tax:['الضرائب','Taxes'],customs:['الجمارك','Customs'],debt:['الدين العام','Public Debt'],budget:['الموازنة','Budget'],pay:['المرتبات والمعاشات','Salaries & Pensions'],invest:['الاستثمار','Investment'],minister:['تصريحات الوزير','Minister Statements']};
export const PLATFORMS:Platform[]=['news','facebook','youtube','telegram','other'];
export const PLATFORM_LABEL:Record<Platform,Pair>={news:['أخبار','News'],facebook:['فيسبوك','Facebook'],youtube:['يوتيوب','YouTube'],telegram:['تيليجرام','Telegram'],other:['أخرى','Other']};
export const SENT_LABEL:Record<Sent,Pair>={neg:['سلبي','Negative'],neu:['محايد','Neutral'],pos:['إيجابي','Positive']};
export const STANCE_LABEL:Record<string,Pair>={against:['معارض','Against'],neutral:['محايد','Neutral'],supportive:['مؤيد','Supportive']};
export const START=new Date(2026,10,17); // day 0
export const OFFICIAL_DAY=17;
const SRC:Record<Platform,string[]>={news:['Nile Daily','Delta Gazette'],facebook:['Souq Today (page)','Citizen Voice (page)'],youtube:['Eco Talk (channel)','Numbers TV (channel)'],telegram:['Market Watch (group)'],other:['Tech Corner (forum)']};
const BASE:Record<TopicKey,Pair>={tax:['نقاش حول تعديلات ضريبة القيمة المضافة','Debate on VAT changes'],customs:['رسوم جمركية جديدة على الإلكترونيات المستوردة','New customs fee on imported electronics'],debt:['مؤشرات الدين العام للعام المالي','Public debt indicators this fiscal year'],budget:['مشروع الموازنة الجديدة','Draft of the new budget'],pay:['زيادة المرتبات والمعاشات','Salary and pension increases'],invest:['حوافز المستثمرين الجديدة','New investor incentives'],minister:['تصريحات الوزير الأخيرة','The minister’s latest remarks']};
const TAIL:Record<Sent,Pair>={neg:['قلق من ارتفاع الأسعار','concern over rising prices'],neu:['متابعة وتحليل','follow-up and analysis'],pos:['ترحيب وارتياح','welcome and relief']};
export const REASON:Record<Sent,Pair>={neg:['نبرة قلق مرتبطة بالأسعار','Worried tone tied to prices'],neu:['عرض وصفي دون موقف','Descriptive, no clear position'],pos:['نبرة ترحيب بالقرار','Welcoming tone toward the decision']};
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
// customs volume per day: starts small, peaks on day 16, official statement on day 18 (index 17)
const CV=[0,0,0,0,0,0,0,0,1,1,2,3,4,6,7,8,7,6,5,4,3,2,2,2,1,1,1,1,1,1];
export const ITEMS:Item[]=[];
const push=(topic:TopicKey,day:number,sent:Sent)=>{const id=ITEMS.length+1,platform=PLATFORMS[Math.floor(rnd()*5)],s=SRC[platform],hot=topic==='customs'?1+CV[day]/4:1;
ITEMS.push({id,platform,media:platform==='news'?'article':platform==='youtube'?'video':'post',source:s[Math.floor(rnd()*s.length)],day,
text:[`${BASE[topic][0]} — ${TAIL[sent][0]}`,`${BASE[topic][1]} — ${TAIL[sent][1]}`],topic,sent,stance:sent==='neg'?'against':sent==='pos'?'supportive':'neutral',ev:TAIL[sent],
reactions:Math.round((20+rnd()*200)*hot),comments:Math.round((3+rnd()*40)*hot),shares:Math.round((2+rnd()*30)*hot),views:Math.round((300+rnd()*4000)*hot),
author:'u_'+((Math.floor(rnd()*70)+1)*2654435761>>>0).toString(16).slice(0,6),story:topic==='customs'?'c'+(id%5):'s'+id});};
const others=(Object.keys(TOPICS) as TopicKey[]).filter(k=>k!=='customs');
for(let d=0;d<30;d++){const n=CV[d],p=d<OFFICIAL_DAY?.7:.7-.3*(d-OFFICIAL_DAY)/(29-OFFICIAL_DAY),neg=Math.round(n*p);
 for(let i=0;i<n;i++)push('customs',d,i<neg?'neg':i%2?'neu':'pos');
 for(let i=0;i<1+(d%3===0?1:0);i++){const x=rnd();push(others[Math.floor(rnd()*6)],d,x<.3?'neg':x<.65?'neu':'pos');}}
export const negShare=(a:Item[])=>a.length?Math.round(100*a.filter(i=>i.sent==='neg').length/a.length):0;
export const daily=Array.from({length:30},(_,d)=>{const a=ITEMS.filter(i=>i.day===d),c=a.filter(i=>i.topic==='customs');
 return{d,neg:a.filter(i=>i.sent==='neg').length,neu:a.filter(i=>i.sent==='neu').length,pos:a.filter(i=>i.sent==='pos').length,vol:c.length,authors:new Set(c.map(i=>i.author)).size,negPct:negShare(c)}});
export type Lvl='watch'|'warning'|'critical';
export const ALERTS:{lvl:Lvl;topic:TopicKey;day:number;active:boolean;msg:Pair;why:Pair}[]=[
 {lvl:'watch',topic:'customs',day:11,active:false,msg:['بداية تزايد الحديث عن رسوم الإلكترونيات','Rising chatter about the electronics fee'],why:['الحجم تضاعف خلال يومين','Volume doubled in two days']},
 {lvl:'warning',topic:'customs',day:13,active:false,msg:['انتشار سريع للرسوم على فيسبوك وتيليجرام','Fast spread of the fee across Facebook and Telegram'],why:['ارتفاع الحجم والمؤلفين الفريدين مع غلبة السلبية','Volume and unique authors up, mostly negative']},
 {lvl:'critical',topic:'customs',day:15,active:false,msg:['ذروة الغضب حول الرسوم الجمركية','Peak anger over the customs fee'],why:['أعلى حجم في 30 يومًا ونسبة سلبية ٧٠٪','Highest volume in 30 days, 70% negative']},
 {lvl:'watch',topic:'customs',day:24,active:true,msg:['استمرار شكاوى متبقية حول الإلكترونيات','Residual complaints on electronics remain'],why:['شكاوى لم تُحل بعد التوضيح الرسمي','Complaints unresolved after the statement']},
 {lvl:'watch',topic:'pay',day:27,active:true,msg:['استفسارات متزايدة عن موعد زيادة المعاشات','Growing questions about the pension increase date'],why:['نمو ملحوظ في الاستفسارات','Notable growth in questions']}];
export const CLAIMS:{claim:Pair;quote:Pair;verdict:'ok'|'contra'|'ctx'|'old'|'unv';conf:number}[]=[
 {claim:['الرسوم الجديدة ستشمل كل الأجهزة الشخصية','The new fee covers all personal devices'],quote:['الرسم يسري على الشحنات التجارية فقط','The fee applies to commercial shipments only'],verdict:'contra',conf:88},
 {claim:['الوزارة أعلنت توضيحًا رسميًا للرسوم','The ministry issued an official clarification'],quote:['صدر بيان توضيحي رسمي في اليوم ١٨','An official clarifying statement was issued on day 18'],verdict:'ok',conf:93},
 {claim:['الدين العام تضاعف خلال شهر','Public debt doubled within a month'],quote:['المؤشرات الفصلية تظهر تغيرًا محدودًا','Quarterly indicators show a limited change'],verdict:'contra',conf:81},
 {claim:['الوزير قال إن المعاشات ستزيد ٥٠٪','The minister said pensions will rise 50%'],quote:['التصريح كان عن خطة متوسطة المدى','The remark referred to a medium-term plan'],verdict:'ctx',conf:74},
 {claim:['صورة قديمة لقرار جمركي سابق تُنشر كجديد','An old customs decision is being shared as new'],quote:['القرار صدر في عام سابق','The decision dates from a previous year'],verdict:'old',conf:79},
 {claim:['اتفاق سري لرفع الضرائب العام المقبل','A secret deal to raise taxes next year'],quote:['لا يوجد بيان رسمي مطابق','No matching official statement found'],verdict:'unv',conf:46}];
export const THEMES:{t:Pair;count:number;trend:number;ex:Pair[]}[]=[
 {t:['أسعار الإلكترونيات','Electronics prices'],count:58,trend:-24,ex:[['السعر زاد قبل ما نفهم السبب','Prices went up before we understood why'],['محتاجين توضيح للمستهلك العادي','Ordinary consumers need clarity']]},
 {t:['موعد صرف المعاشات','Pension payment date'],count:34,trend:18,ex:[['هل في موعد مؤكد للزيادة؟','Is there a confirmed date for the increase?'],['اقتراح: إشعار برسالة قبل الصرف','Suggestion: send a message before payout']]},
 {t:['وضوح الإجراءات الضريبية','Tax procedure clarity'],count:21,trend:5,ex:[['نريد دليلًا مبسطًا بالإقرار الضريبي','We want a simple tax-return guide'],['الموقع بطيء وقت التقديم','The site is slow at filing time']]}];
export const VIDEO={title:['تحليل: ماذا يعني الرسم الجمركي الجديد؟','Analysis: what does the new customs fee mean?'] as Pair,channel:'Eco Talk (channel)',
 segs:[{t:'00:00',s:'neu' as Sent,x:['مقدمة عن القرار الجديد','Introduction to the new decision'] as Pair},{t:'01:12',s:'neg' as Sent,x:['الأسعار هترتفع على المستهلك','Prices will rise for consumers'] as Pair},{t:'03:40',s:'neg' as Sent,x:['الرسم غير واضح للمستوردين الصغار','The fee is unclear for small importers'] as Pair},{t:'05:55',s:'pos' as Sent,x:['بيان الوزارة وضّح أن الأجهزة الشخصية مستثناة','The ministry statement clarified personal devices are exempt'] as Pair},{t:'08:20',s:'neu' as Sent,x:['ماذا نتوقع الأسبوع القادم؟','What to expect next week?'] as Pair}],
 quotes:[['«الرسم غير واضح للمستوردين الصغار»','“The fee is unclear for small importers”'] as Pair],claims:[['الرسم يشمل الأجهزة الشخصية','The fee covers personal devices'] as Pair]};
