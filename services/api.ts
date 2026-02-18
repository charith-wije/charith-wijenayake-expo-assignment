import axios from "axios";
import type { Person, Starship, Film } from "@/types/swapi";

const BASE = "https://swapi.dev/api";
const DUMMY_URL = "https://httpbin.org/status/400";

export function getIdFromUrl(url: string) {
  const parts = url.replace(/\/$/, "").split("/");
  return parts[parts.length - 1] || "";
}

function getNextPage(next: string | null): number | null {
  if (!next) return null;
  const match = next.match(/[?&]page=(\d+)/);
  return match ? parseInt(match[1], 10) : null;
}

export async function fetchPeoplePage(page: number, search?: string) {
  const url = `${BASE}/people/`;
  const params: { page: string; search?: string } = { page: String(page) };
  if (search?.trim()) params.search = search.trim();
  const res = await axios.get(url, { params });
  const data = res.data;
  return { data, nextPage: getNextPage(data.next) };
}

export async function fetchStarshipsPage(page: number, search?: string) {
  const url = `${BASE}/starships/`;
  const params: { page: string; search?: string } = { page: String(page) };
  if (search?.trim()) params.search = search.trim();
  const res = await axios.get(url, { params });
  const data = res.data;
  return { data, nextPage: getNextPage(data.next) };
}

export async function fetchPerson(id: string): Promise<Person> {
  const res = await axios.get(`${BASE}/people/${id}/`);
  return res.data;
}

export async function fetchStarship(id: string): Promise<Starship> {
  const res = await axios.get(`${BASE}/starships/${id}/`);
  return res.data;
}

export async function fetchFilm(url: string): Promise<Film> {
  const res = await axios.get(url);
  return res.data;
}

export async function fetchPlanet(url: string): Promise<{ name: string }> {
  const res = await axios.get(url);
  return res.data;
}

export async function fetchResourceName(url: string): Promise<string> {
  const res = await axios.get(url);
  return res.data.name || "—";
}

export async function createItemDummy(
  type: "people" | "starships",
  payload: Person | Starship
): Promise<Person | Starship> {
  await axios.post(
    DUMMY_URL,
    { type, ...payload },
    { validateStatus: () => true }
  );
  return payload;
}
