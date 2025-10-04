import { fetchCityWeather } from '../src/utils/fetcher';
import axios from 'axios';
jest.mock('axios');
const mocked = axios as jest.Mocked<typeof axios>;
test('fetcher retries then returns', async ()=>{
  mocked.get.mockRejectedValueOnce(new Error('err')).mockResolvedValueOnce({ data:{ main:{ temp:25, humidity:50 } } });
  const data = await fetchCityWeather('http://fake');
  expect(data.main.temp).toBe(25);
});
