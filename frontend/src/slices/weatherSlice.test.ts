import reducer, { addReading } from './weatherSlice';
test('adds reading', ()=>{
  const initial = { readings: [], analytics: [] } as any;
  const next = reducer(initial, addReading({ city_name:'A', temperature_c:1, humidity_percent:2, recorded_at:new Date().toISOString() }));
  expect(next.readings.length).toBe(1);
});
