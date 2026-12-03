# Salva Tent Making Website

A responsive starter website made with plain HTML, CSS and JavaScript.

## Included
- Home, services, gallery, about and contact sections
- Quotation / booking request form
- WhatsApp message handoff
- Mobile navigation
- Demo admin panel with inquiry status tracking and CSV export
- Responsive layout for phones and computers

## IMPORTANT LIMITATIONS
This is a static front-end starter. It does **not** include a secure online database or real user authentication.
- The demo admin password is stored in `app.js` and can be seen by anyone who inspects the website source. Do not use it as a secure live admin login.
- The admin panel stores inquiries in the browser's `localStorage`. It only shows inquiries submitted in that same browser/device.
- A visitor's form opens WhatsApp with the inquiry details. The visitor must press Send in WhatsApp. This is the live contact path.
- The demo does not confirm or guarantee a booking, collect payments, or prevent double bookings.
For a real online admin panel where you can see every customer's inquiry from any device, connect a backend/database and secure authentication (for example Supabase or Firebase) before launch.

## 1. Set your WhatsApp number
Open `app.js` in VS Code and replace:
`const WHATSAPP_NUMBER = "63XXXXXXXXXX";`

Use your Philippine number in international format, digits only:
- Example format: `639171234567`
- Do not include `+`, spaces, dashes, or the first `0`.

## 2. Change the demo admin password
In `app.js`, replace:
`const ADMIN_PASSWORD = "ChangeThisPassword123!";`

This only changes the demo password. It is not secure for a public production website.

## 3. Run on Windows
1. Extract `salva_tent_making_website.zip`.
2. Open the extracted folder.
3. Open `index.html` in Chrome, Edge or Opera to preview it.
4. Recommended: open the folder in Visual Studio Code.
5. In VS Code, install the **Live Server** extension.
6. Right-click `index.html` and choose **Open with Live Server**.
7. Edit `index.html`, `styles.css` and `app.js`; save and refresh the browser.

You do not need Node.js or a terminal for this starter project.

## 4. Replace sample photos
The current gallery and hero use sample online photos. Replace them with your own project photos:
1. Create an `images` folder beside `index.html`.
2. Copy your photos into it, for example `tent-project-1.jpg`.
3. Change the relevant image `src` in `index.html` and the hero background URL in `styles.css` to local paths such as `images/tent-project-1.jpg`.
4. Use photos you own or have permission to publish. Add captions that accurately describe your work.

## 5. Free static hosting
You can publish the static site for free using:
- **GitHub Pages**: create a public GitHub repository, upload the website files, then enable Pages in repository Settings.
- **Netlify**: sign in, choose Add new site / Deploy manually, and drag the extracted website folder into the deploy area.

A free static host only publishes the front end. It does not turn the demo admin panel into a secure shared online database.

## Before publishing
- Set the real WhatsApp number.
- Replace sample photos with actual Salva Tent Making photos.
- Confirm the exact services and service area.
- Add the correct business phone number and address if you want them public.
- Do not advertise prices, guarantees, or services unless confirmed by the business.
- For secure online bookings/admin, add a database and authentication before relying on it.
