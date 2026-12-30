import type { HasilEkstrakProdukAI } from "../types";
import { request } from "./http";

export function ekstrakProdukDariTeks(
  teks: string,
): Promise<HasilEkstrakProdukAI> {
  return request<HasilEkstrakProdukAI>("/ai/ekstrak-produk", {
    method: "POST",
    headers: {
      "x-api-key": import.meta.env.VITE_AI_ACCESS_TOKEN ?? "",
    },
    body: JSON.stringify({ teks }),
  });
}
