import axios from 'axios';
import type { Character } from '../types/hp';

const hpApi = axios.create({
  baseURL: 'https://hp-api.onrender.com',
  timeout: 15000,
});

export async function fetchCharacters(): Promise<Character[]> {
  const res = await hpApi.get('/api/characters');
  return res.data as Character[];
}
