# Chatpati Baithak - Official Download Page

This is the official landing page for the **Chatpati Baithak** app, serving the food lovers of Paratwada. 

The website is built using **Next.js 16** and **Tailwind CSS v4** to provide a lightning-fast, responsive download experience for users. It is designed to be hosted on Vercel, leveraging their Edge Network (CDN) for high-speed APK downloads.

## 🚀 Features

-   **One-Tap Download:** Optimized for direct APK downloads.
-   **Responsive Design:** Looks great on all devices (Mobile, Tablet, Desktop).
-   **Menu Showcase:** Highlights menu categories like "Chaat ka Chaska" and "Italian Delight".
-   **High Performance:** Uses Next.js App Router and Tailwind v4 for minimal bundle size.

## 🛠 Tech Stack

-   **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
-   **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
-   **Icons:** [Lucide React](https://lucide.dev/)
-   **Font:** [Geist Sans](https://vercel.com/font)

---

## 📦 How to Update the App (For Developer)

Since this project hosts the APK file directly, follow these steps to release a new version of the app:

1.  **Prepare the File:** Rename your new APK file to include the version number (e.g., `chatpati-baithak-v2.apk`).
2.  **Upload:** Place the file inside the `public/` folder of this project.
3.  **Clean Up:** Delete the old APK file from the `public/` folder to save space.
4.  **Update Code:** Open `app/page.tsx` and update the download constant:
    ```tsx
    // app/page.tsx
    const APK_DOWNLOAD_URL = "/chatpati-baithak-v2.apk"; // Update this string
    ```
5.  **Deploy:** Push your changes to GitHub. Vercel will automatically redeploy the site.

---

## 💻 Local Development

To run this project locally on your machine:

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Run the development server:**
    ```bash
    npm run dev
    ```

3.  **Open:** [http://localhost:3000](http://localhost:3000) with your browser.

---

## 👨‍💻 About the Developer

**Designed and Developed by Krunal Jayale.**

I am a passionate Full Stack Developer and currently an MCA student with a strong vision for digitizing local businesses. With a deep interest in blending technology with the food industry, I founded **Magic Menu**, a startup focused on streamlining food delivery solutions.

This project represents my commitment to creating practical, high-impact solutions for local entrepreneurs in Paratwada and beyond.

### 🌐 Connect with Me

* **LinkedIn:** [Krunal Jayale](https://www.linkedin.com/in/krunal-jayale)
* **GitHub:** [krunaljayale](https://github.com/krunaljayale)
* **Instagram:** [@mr__inevitable](https://instagram.com/mr__inevitable)
* **Email:** [krunaljayale@magicmenu.in](mailto:krunaljayale@magicmenu.in)

---

## 📄 License

This project is proprietary software developed for Chatpati Baithak.