# Pasar Pagi

Game street photography orang-pertama di pasar tradisional, dibuat dengan Three.js.
Jelajahi lorong pasar saat fajar, angkat kamera, atur shutter/diafragma/ISO/lensa,
dan habiskan satu rol film 36 jepretan.

## Cara jalan

Butuh server statis lokal (module + aset tidak jalan dari file://):

```sh
npx serve .
# atau
python3 -m http.server 8080
```

Buka `index.html` lewat server itu.

## Kontrol

- WASD / tuas sentuh: jalan
- Seret layar: menoleh
- F / tombol BIDIK: mode bidik
- Spasi / JEPRET: memotret
- C: tinggi kamera (Rendah/Mata/Tinggi)
- 1-5: kelompok pengaturan kamera, R: format, M: AF/MF

## Catatan aset

Repo ini berisi kode. Aset biner (avatar Rocketbox MIT Microsoft, tekstur dan
HDRI CC0 Poly Haven/ambientCG, props CC0 Poly Haven) tidak ikut di repo dan
perlu ditempatkan di `assets/` agar game jalan penuh.

## Teknologi

Three.js, Rocketbox avatars, Tone.js (ambience + shutter),
three.quarks (partikel debu), glTF-Transform (optimasi aset).
