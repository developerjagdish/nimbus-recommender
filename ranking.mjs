// Small synthetic vectors keep every ranking reproducible offline.
export const catalog = [
  {id:'folio', title:'Studio portfolio', category:'Design', vector:[.96,.13,.14], reviews:66},
  {id:'kit', title:'Interface kit', category:'Design', vector:[.88,.41,.09], reviews:42},
  {id:'node', title:'Node starter', category:'Code', vector:[.08,.94,.10], reviews:135},
  {id:'data', title:'Analytics dashboard', category:'Code', vector:[.46,.88,.11], reviews:90},
  {id:'mix', title:'Night drive loops', category:'Audio', vector:[.05,.08,.99], reviews:211},
  {id:'beats', title:'Percussion pack', category:'Audio', vector:[.11,.04,.91], reviews:72},
  {id:'player', title:'Audio player UI', category:'Design', vector:[.76,.15,.72], reviews:57},
  {id:'synth', title:'Web audio toolkit', category:'Code', vector:[.04,.81,.75], reviews:40}
];

export function cosine(a,b) {
  if(a.length!==b.length) return 0;
  const length=Math.hypot(...a)*Math.hypot(...b);
  return length ? a.reduce((sum,n,i)=>sum+n*b[i],0)/length : 0;
}

export function recommend(events,items=catalog) {
  const preference=[0,0,0], seen=new Set();
  for(const event of events) {
    const item=items.find(p=>p.id===event.id);
    if(!item) continue;
    seen.add(item.id);
    const weight=(event.saved?3:1)*2**(-Math.max(event.days||0,0)/14);
    item.vector.forEach((x,j)=>preference[j]+=x*weight);
  }
  const fallback=Math.hypot(...preference)===0;
  return items.filter(p=>!seen.has(p.id)).map(p=>({
    ...p, score:fallback?p.reviews:cosine(preference,p.vector), fallback
  })).sort((a,b)=>b.score-a.score||b.reviews-a.reviews);
}
