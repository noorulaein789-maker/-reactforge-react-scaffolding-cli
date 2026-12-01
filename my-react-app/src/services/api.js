const BASE_URL=import.meta.env.VITE_API_URL??""; export async function getHealth(){const r=await fetch(`${BASE_URL}/health`); if(!r.ok) throw new Error("API request failed"); return r.json();}
