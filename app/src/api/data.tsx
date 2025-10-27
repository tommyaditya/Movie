export type Film = {
  id: string;
  title: string;
  original_title: string;
  description: string;
  director: string;
  producer: string;
  release_date: string; 
  running_time: string; 
  rt_score: string;     
  image?: string;       
  movie_banner?: string;
};

export async function getFilms(): Promise<Film[]> {
  const res = await fetch(`https://ghibliapi.vercel.app/films`);
  if (!res.ok) throw new Error('Failed to fetch films');
  return res.json();
}

export async function getFilmById(id: string): Promise<Film> {
  const res = await fetch(`https://ghibliapi.vercel.app/films/${id}`);
  if (!res.ok) throw new Error('Failed to fetch film');
  return res.json();
}

export type Song = {
  _id: string;
  name: string;
  uNm: string; // user name
  img: string;
  eId: string; // external id
  pl?: {
    id: number;
    name: string;
  };
  score?: number;
};

import songsData from './songs.json';

export async function getSongs(): Promise<Song[]> {
  return songsData.tracks || [];
}

export async function getSongById(id: string): Promise<Song> {
  const songs = await getSongs();
  const song = songs.find(s => s._id === id);
  if (!song) throw new Error('Song not found');
  return song;
}

export default {};
