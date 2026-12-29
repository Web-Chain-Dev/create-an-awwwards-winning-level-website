const pointers = import.meta.glob<{ default: { url: string } }>('../assets/*.asset.json', { eager: true });
export function image(group: string, index: number) { return pointers[`../assets/${group}-${index}.asset.json`]?.default.url ?? ''; }
export const images = ['red', 'blue', 'pink', 'yellow', 'space'].flatMap(group => Array.from({length: 6}, (_, i) => image(group, i)));
export const projects = [
 {slug:'zaavg',name:'ZaavG',kind:'Handmade silver jewellery',place:'Bali, Indonesia',image:image('blue',0),color:'blue',line:'Small objects. A big presence.'},
 {slug:'onigiri-a',name:'Onigiri-A',kind:'Family-run Japanese restaurant',place:'Lisbon, Portugal',image:image('blue',1),color:'yellow',line:'A little taste of somewhere else.'},
 {slug:'copenhagen-slow',name:'Copenhagen Slow',kind:'Small clothing brand',place:'Denmark',image:image('blue',2),color:'pink',line:'Less noise. More feeling.'},
 {slug:'sunstone-dental',name:'Sunstone Dental',kind:'Dental clinic',place:'South Africa',image:image('blue',3),color:'blue',line:'A friendlier first impression.'},
 {slug:'pillar-coffee',name:'Pillar Coffee',kind:'Micro coffee roastery',place:'Australia',image:image('blue',4),color:'yellow',line:'Good mornings start small.'},
 {slug:'casa-arrona',name:'Casa Arrona',kind:'Boutique guesthouse',place:'Oaxaca, Mexico',image:image('blue',5),color:'red',line:'Some places stay with you.'},
 {slug:'nami-yoga-studio',name:'Nami Yoga Studio',kind:'Yoga studio',place:'Kyoto, Japan',image:image('pink',0),color:'pink',line:'Make room to move.'},
 {slug:'surfaway',name:'surfaway.co',kind:'Surf camp',place:'Morocco',image:image('pink',1),color:'blue',line:'A different kind of flow.'},
 {slug:'lievitomadre',name:'lievitomadrearg.com',kind:'Sourdough bakery',place:'Argentina',image:image('pink',2),color:'yellow',line:'Worth taking your time.'},
 {slug:'familjen',name:'Familjen',kind:'Neighbourhood restaurant',place:'Lisbon, Portugal',image:image('pink',3),color:'pink',line:'There is always a place at the table.'},
];
export const scenes = [
 ['opening','The name'],['architecture','A different perspective'],['sentence','Stay a little longer'],['web','Web becomes a world'],['app','Small screen. Big feeling.'],['work','Ten different worlds'],['spiral','Into the spiral'],['process','From what if to what next'],['services','What we do'],['gravity','Break the rules'],['contact','Make something'],
] as const;
export const featuredProjects = projects.slice(0, 4);
export const pricingTiers = [
 {name:'Spark',price:200,description:'A focused first step. One clear idea, beautifully brought to life.',features:['Single-page website','Mobile-friendly design','Essential contact & links']},
 {name:'Presence',price:700,description:'More room for your story. A distinctive home for a growing business.',features:['Multi-page website','Custom visual direction','Thoughtful interactions']},
 {name:'Signature',price:1400,description:'A bigger canvas. An expressive experience with a point of view.',features:['Bespoke digital experience','Advanced motion & interaction','App or integration scope by agreement']},
] as const;
export const services = [
 {name:'Web experiences',desc:'Expressive websites, thoughtful interaction and memorable digital places. Designed to feel unmistakably yours.',image:image('space',0)},
 {name:'Mobile applications',desc:'Native-feeling experiences for iOS and Android. Intuitive, tactile and made for real life.',image:image('pink',4)},
 {name:'Digital design',desc:'Art direction, identity in motion and interface systems. One idea, carried through every detail.',image:image('yellow',1)},
 {name:'Creative development',desc:'Scroll storytelling, interactive 3D and unexpected little moments. Technology with a point of view.',image:image('space',3)},
];
export function pageHead(title:string, description:string) { return {meta:[{title:`${title} — High Cloud Wood`},{name:'description',content:description},{property:'og:title',content:`${title} — High Cloud Wood`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}; }
