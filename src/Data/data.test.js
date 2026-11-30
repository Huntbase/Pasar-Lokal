import { cariPasar, pasarData } from "./data";

test("cariPasar tidak peduli huruf besar/kecil dan spasi di tepi", () => {
  const hasil = cariPasar("  PASAR BOGOR ");
  expect(hasil.length).toBeGreaterThan(0);
  expect(hasil.every((p) => p.nama.toLowerCase().includes("pasar bogor"))).toBe(true);
});

test("cariPasar mengembalikan kosong untuk kata kunci kosong atau tidak cocok", () => {
  expect(cariPasar("")).toEqual([]);
  expect(cariPasar(undefined)).toEqual([]);
  expect(cariPasar("zzz-tidak-ada")).toEqual([]);
});

test("setiap pasar punya id unik", () => {
  const ids = pasarData.map((p) => p.id);
  expect(new Set(ids).size).toBe(ids.length);
});
