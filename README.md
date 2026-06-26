# Almighty Gym — Premium Dark Aesthetic Website
Developed & Designed by **Dhruv** (dhruvdeveloper.me)

Welcome to the **Almighty Gym** codebase! This is an ultra-premium, fast, fully responsive, and highly search-engine-optimized (SEO) gym website designed with a dark, professional, and aesthetic charcoal-black/crimson theme.

It contains an integrated **Admin Panel** and **Settings Panel** that use the browser's dynamic storage (localStorage) to act like a real database without requiring a paid SQL backend!

---

## 📁 Folder & File Structure

```text
almighty-gym/
├── index.html                  # Main Website Homepage (Hero Video, Gallery, Plans, Form, Footer)
├── style.css                   # Premium CSS styles (Dark lightning layout, Modal Animations)
├── script.js                   # Interactive logic (Theme Toggle, Popup Modal, Slider, localStorage DB)
├── almightyadmin.html          # Admin Dashboard (View/Delete lead inquiries in a clean layout)
├── almightyadminsetting.html   # Admin Settings (Change WhatsApp, Phone, Email, and Address dynamically)
└── README.md                   # This instruction and customization manual
```

---

## ⚙️ How to Change Photos or Gym Machines

All images used in this website are high-quality, professional, dark-aesthetic photos from **Unsplash** (completely free, no watermark, royalty-free).

If you want to replace any photo with your own gym photos or different equipment:
1. **Find the Image Tag in `index.html`**:
   - Open `index.html` in any text editor.
   - Search for `<img` or search for terms like `Gallery`, `Dumbbell`, `Barbell`, `Arjun Sharma`, etc.
2. **Replace the Image URL (`src="..."`)**:
   - If you want to use an **Online Image link**, replace the `src` attribute:
     ```html
     <img src="https://your-new-image-link.com/photo.jpg" alt="Description" />
     ```
   - If you want to use a **Local Image file**:
     - Create an `images/` folder next to your HTML files.
     - Place your photo inside it (e.g., `images/my_dumbbell.jpg`).
     - Update the code:
       ```html
       <img src="images/my_dumbbell.jpg" alt="Dumbbell Zone" />
       ```

---

## 🛠️ How to Customize Default Phone / Address / WhatsApp

The website automatically updates its layout dynamically if you use the Admin Settings Page. However, to set your **default permanent values** inside the code (so it is pre-configured for every new user):

Open `index.html` and search for these comments:
- `<!-- CHANGE ADDRESS HERE -->` — Replace the address text underneath it.
- `<!-- CHANGE PHONE HERE -->` / `<!-- CHANGE PHONE NUMBER HERE -->` — Replace the phone number and `tel:` links.
- `<!-- CHANGE WHATSAPP NUMBER BELOW -->` — Replace `919999999999` with your number (country code included, no `+` sign).

Also, update the standard defaults inside `script.js` at the top:
```javascript
const defaults = {
  phone: '+91 99999 99999',
  whatsapp: '919999999999',
  email: 'info@almightygym.in',
  address: '123 Power Street, Fitness Nagar, New Delhi — 110001'
};
```

---

## 👑 Dynamic Admin Panel & Settings (How It Works)

To make a fully dynamic database experience on a free platform (like GitHub or Vercel) without any paid database, this site uses **Local Storage Database Integration**:

1. **Lead Generation**:
   - When a user visits your homepage, a **Welcome Popup Form** smoothly slides in.
   - Users can fill it out or close/skip it.
   - When any visitor submits a form (Popup, Membership Plans, or Bottom Contact Form), the details are saved securely inside `localStorage`.
2. **Admin Dashboard (`almightyadmin.html`)**:
   - Simply navigate to `yourdomain.com/almightyadmin.html` in your browser.
   - You will see a beautiful dashboard showing **Total Inquiries**, **Active Leads sorted by time**, **Contact numbers**, **Interested membership plans**, and direct buttons to **WhatsApp / Call / Email** them instantly!
   - You can delete processed leads or clear the database.
3. **Settings Panel (`almightyadminsetting.html`)**:
   - Navigate to `yourdomain.com/almightyadminsetting.html` to dynamically update the WhatsApp number, address, and email across the entire website without touching a single line of code!

---

## 🚀 How to Host on GitHub & Launch on Vercel (100% Free)

Since we organized the folder structure perfectly, hosting it takes less than 2 minutes!

### Step 1: Upload to GitHub
1. Go to [github.com](https://github.com) and create a free account (if you don't have one).
2. Click the **"+"** icon in the top-right and select **New Repository**.
3. Name it (e.g., `almighty-gym`) and set it to **Public**, then click **Create Repository**.
4. In the repository page, click the **"uploading an existing file"** link.
5. Drag and drop all 5 files (`index.html`, `style.css`, `script.js`, `almightyadmin.html`, `almightyadminsetting.html`) directly into the box.
6. Click **Commit changes** at the bottom. Done!

### Step 2: Deploy Live on Vercel
1. Go to [vercel.com](https://vercel.com) and log in using your **GitHub** account.
2. Click **Add New** → **Project**.
3. You will see your GitHub repositories. Click **Import** next to your `almighty-gym` repository.
4. Keep everything as default and click **Deploy**.
5. Vercel will build and give you a **Free Live URL** (e.g., `https://almighty-gym.vercel.app`) in under 10 seconds!

---

*Designed and Powered with passion by **Dhruv** (dhruvdeveloper.me)*
*Click more on: https://dhruvdeveloper.me*
