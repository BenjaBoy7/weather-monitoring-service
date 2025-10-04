export function computeAggregates(rows:any[]){
  const byCity: Record<string, any[]> = {};
  for(const r of rows){ (byCity[r.city_name] ||= []).push(r); }
  const out = [];
  for(const city of Object.keys(byCity)){
    const arr = byCity[city];
    const temps = arr.map(x=>x.temperature_c);
    const hums = arr.map(x=>x.humidity_percent);
    out.push({ city_name: city, min_temp: Math.min(...temps), max_temp: Math.max(...temps), avg_humidity: hums.reduce((a,b)=>a+b,0)/hums.length });
  }
  return out;
}
