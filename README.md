# 🔴 World's Hardest Game (React Edition)

Bu proje, ünlü **World's Hardest Game** oyununun, modern web teknolojileri (**React & TypeScript**) kullanılarak **sıfırdan geliştirilmiş** (built from scratch) özel bir versiyonudur.

Oyun motoru, fizik hesaplamaları ve çarpışma mantığı (collision detection) herhangi bir hazır oyun kütüphanesi kullanılmadan, saf TypeScript ve React Hook'ları ile mimari edilmiştir.

![React](https://img.shields.io/badge/React-18-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3.0-38b2ac?logo=tailwind-css)
![Vite](https://img.shields.io/badge/Build-Vite-purple?logo=vite)

## 🎮 Oynanış ve Mekanik

Amaç: Kırmızı kareyi kontrol ederek, hareketli mavi düşmanlara çarpmadan yeşil bitiş alanına ulaşmaktır.

![Game Preview](https://via.placeholder.com/800x400/1a1a1a/ffffff?text=Oyun+Ekran+Goruntusu)

## 🚀 Teknik Özellikler

Bu proje sadece bir oyun değil, aynı zamanda ileri seviye Frontend yeteneklerinin bir göstergesidir:

* **Custom Game Loop:** `requestAnimationFrame` kullanılarak oluşturulan 60 FPS oyun döngüsü.
* **State Management:** React'in `useState` ve `useRef` hook'ları ile anlık durum yönetimi.
* **Collision Detection:** Matematiksel algoritmalarla yazılmış anlık çarpışma kontrol sistemi.
* **Responsive Design:** Tailwind CSS ile oluşturulmuş modern arayüz.

## 🛠️ Kurulum ve Çalıştırma

Projeyi yerel ortamınızda test etmek için:

1.  Repoyu klonlayın:
    ```bash
    git clone [https://github.com/Gunduzy12/World-s-Hardest-Game.git](https://github.com/Gunduzy12/World-s-Hardest-Game.git)
    cd World-s-Hardest-Game
    ```

2.  Paketleri yükleyin:
    ```bash
    npm install
    ```

3.  Başlatın:
    ```bash
    npm run dev
    ```

## 🕹️ Kontroller

* **Hareket:** Yön Tuşları (⬆️ ⬇️ ⬅️ ➡️) veya W-A-S-D
* **Yeniden Başlat:** Otomatik (Ölünce level başa döner)

## 🤝 Katkıda Bulunma

Projeyi geliştirmek, yeni leveller eklemek veya algoritmayı optimize etmek isterseniz Pull Request gönderebilirsiniz.

## 📄 Lisans

Bu proje [MIT License](LICENSE) altında lisanslanmıştır.