import { computeAggregates } from '../src/utils/aggregate';
test('aggregates', ()=>{
  const rows = [{ city_name:'A', temperature_c:10, humidity_percent:50 },{ city_name:'A', temperature_c:20, humidity_percent:70 },{ city_name:'B', temperature_c:5, humidity_percent:30 }];
  const out = computeAggregates(rows as any);
  expect(out.find((x:any)=>x.city_name==='A').min_temp).toBe(10);
});
