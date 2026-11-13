<div align="center">

<img src="assets/banner.svg" alt="World's Hardest Game React sürümü" width="100%" />

# World's Hardest Game (React Sürümü)

**Hareketli engellerden kaçıp jetonları toplayarak bitişe ulaştığınız, sıfırdan yazılmış canvas oyunu.**

![React](https://img.shields.io/badge/React_19-20232a?style=flat-square&logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646cff?style=flat-square&logo=vite&logoColor=white)
![Canvas](https://img.shields.io/badge/HTML5-Canvas-e34f26?style=flat-square&logo=html5&logoColor=white)

</div>

## Oyun Hakkında

Kırmızı kareyi yönetirsiniz; amaç mavi engellere çarpmadan tüm sarı jetonları toplayıp yeşil bitiş bölgesine ulaşmaktır. Bir engele çarptığınızda bölüm baştan başlar. Oyun, klasik *The World's Hardest Game* esinlenerek geliştirilmiş bağımsız bir yapımdır.

## Özellikler

- **10 bölüm:** Dikey, yatay ve dairesel hareket desenli engeller
- **Jeton ve mağaza:** Bölümlerde toplanan jetonlarla yeni karakter renkleri satın alınır (6 karakter)
- **Özel oyun motoru:** Hazır oyun kütüphanesi kullanılmadan, HTML5 Canvas ve `requestAnimationFrame` döngüsüyle yazıldı
- **Çarpışma algılama:** Duvar, engel ve jeton için matematiksel çarpışma kontrolü
- **React durum yönetimi:** Menü, oyun, mağaza ve bölüm geçiş ekranları `useState` ve `useRef` ile yönetilir

## Kontroller

| Eylem | Tuş |
|---|---|
| Hareket | Yön tuşları veya W A S D |
| Yeniden başlama | Otomatik (engele çarpınca bölüm başa döner) |

## Kurulum

```bash
git clone https://github.com/yusufgunduz-dev/World-s-Hardest-Game.git
cd World-s-Hardest-Game
npm install
npm run dev
```

Üretim derlemesi için `npm run build`, derlemeyi denemek için `npm run preview`.

## Proje Yapısı

```
App.tsx                          Oyun durumları ve ekran akışı
components/Game.tsx              Canvas oyun döngüsü, hareket ve çarpışma
components/CharacterSelectScreen.tsx   Karakter mağazası
constants.ts                     Bölüm verileri, renkler ve karakterler
types.ts                         Tip tanımları
```

## Lisans

[MIT](LICENSE)

---

<sub>Geliştirici: [Yusuf Gündüz](https://github.com/yusufgunduz-dev) · [Revolasoft](https://revolasoft.com)</sub>
