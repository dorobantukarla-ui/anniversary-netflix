# 💑 Anniversary Netflix App - 6 Months

O aplicație în stil Netflix pentru a marca aniversarea de 6 luni de relație! 

## 🎬 Caracteristici

✨ **6 Profile - 6 Luni**
- Fiecare lună are propriul profil cu culori unice
- Click pe profil deschide un video de prezentare
- Animații smooth și hover effects

📷 **Galerie de Poze**
- Scroll în jos pentru a vedea galeria de poze
- Poze organizate în grid Netflix-style
- Hover effects pentru interactivitate

🎥 **Video Player Modal**
- Modal elegantă cu player video
- Suportă video-uri de pe YouTube sau alte platforme
- Închide cu butonul X sau apasă Escape

📱 **Responsive Design**
- Optimizat pentru desktop, tablet și mobile
- Grid adaptiv care se ajustează la dimensiunea ecranului

## 🚀 Cum să folosești

### 1. Instalare
Clone repository-ul și deschide `index.html` în browser.

```bash
git clone https://github.com/dorobantukarla-ui/anniversary-netflix.git
cd anniversary-netflix
open index.html
```

### 2. Personalizare - Video-uri
Editeaza `script.js` și înlocuiește URL-urile video-urilor:

```javascript
const monthsData = {
    1: {
        title: 'Luna 1 - Intâlnirea',
        videoUrl: 'https://www.youtube.com/embed/YOUR_VIDEO_ID'
    },
    // ... pentru fiecare lună
};
```

### 3. Personalizare - Poze
Înlocuiește placeholder-ele din `index.html` cu link-uri la pozele voastre:

```html
<div class="photo-placeholder" 
     style="background-image: url('path-to-your-photo.jpg');">
</div>
```

### 4. Personalizare - Text
Editează titlurile și descrierile lunilor în `index.html`:
- Schimbă "Luna 1", "Luna 2", etc cu descrieri ale voastre
- Actualizează footer-ul cu mesajul dvs personal

## 📁 Structura Fisierelor

```
anniversary-netflix/
├── index.html      # Structura HTML (6 profile + galerie)
├── styles.css      # Stiluri Netflix-style
├── script.js       # Funcționalități JavaScript
└── README.md       # Documentație
```

## 🎨 Personalizare Culori

Editeaza `:root` variables în `styles.css`:

```css
:root {
    --primary-color: #e50914;      /* Roșu Netflix */
    --dark-bg: #141414;            /* Fundal gri-negru */
    --lighter-bg: #221f1f;         /* Fundal mai deschis */
    --text-primary: #ffffff;       /* Text alb */
    --text-secondary: #b3b3b3;     /* Text gri */
}
```

## 🎯 Cum să Adaugi Video-uri

### Din YouTube:
1. Mergi pe YouTube.com și găsește video-ul
2. Click pe "Share" → "Embed"
3. Copiază URL-ul de forma: `https://www.youtube.com/embed/VIDEO_ID`

### Folosind alte platforme:
- Vimeo: `https://player.vimeo.com/video/VIDEO_ID`
- Custom server: Orice embed URL care funcționează în iframe

## 📱 Responsiv

Aplicația se adapteaza perfect la:
- ✅ Desktop (1400px+)
- ✅ Laptop (768px - 1399px)
- ✅ Tablet (481px - 767px)
- ✅ Mobile (max 480px)

## 🎬 Video Tips

Pentru cele mai bune rezultate:
- Alege video-uri între 1-3 minute pentru fiecare lună
- Asigură-te că video-urile sunt pe YouTube (public)
- Folosește momente speciale, imagini sau compilări ale voastre

## 🛠️ Debugging

Deschide **Developer Console** (F12) pentru a vedea:
- Mesaje de confirmare că app s-a încărcat
- Data lunilor
- Errori dacă apar

## 💝 De făcut în viitor

- [ ] Adaugă poze real ale voastre
- [ ] Adaugă video-uri real ale voastre
- [ ] Personalizează textele
- [ ] Schimbă footer-ul
- [ ] Adaugă mai multe fotografii

## 📄 Licență

Creat cu iubire pentru tine și iubitul tău ❤️

---

**Îți doresc o aniversare frumoasă! 🎉💑**
