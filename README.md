# ISKCON Shivanagar Website

Starter website for the temple. It is plain HTML, CSS and JavaScript with no build step, so it works on GitHub Pages as-is.

## Files

    index.html          The one-page site: all sections, header and footer
    css/styles.css      Colors, typography, layout and components
    js/main.js          Mobile menu, sticky header, Open/Closed status, today's date
    assets/images/      Your photos go here
    .nojekyll           Tells GitHub Pages to serve files without Jekyll processing

## Adding your photos

Add files with these exact names. Until a file exists, its slot shows a warm gradient, so the layout always looks complete.

| File | Where it appears |
| --- | --- |
| `assets/images/hero.jpg` | Arch-shaped photo in the hero (portrait, 3:4, at least 1200 px tall) |
| `assets/images/darshan-1.jpg` | Large "Today's darshan" photo (landscape, 4:3) |
| `assets/images/darshan-2.jpg`, `darshan-3.jpg` | Two smaller darshan photos |
| `assets/images/deity-1.jpg` to `deity-4.jpg` | Arch-shaped deity photos (portrait, 3:4) |

The logo is `assets/images/logo.png`. It appears in the header, and the footer shows a white version through a CSS filter. It is a transparent PNG made from your lotus image, so keep the line art black.

## Content to replace

Everything below is sample content. Check each item before publishing:

- Address, phone, email and map (Plan your visit, footer)
- Temple hours and arati schedule. Update both the Temple timings section and `openHours` in `js/main.js`, which drives the Open/Closed badge. Hours are India time (IST).
- Seva prices and the Life Membership amount
- Deity names and descriptions
- Festival dates ("Date TBA") and descriptions
- Links marked `href="#"`: Donations, Get directions, Enrol now, Read more, and social media
- Login button (header): links to https://myiskconaccvercel.vercel.app/dashboard, the accounts app. Signed-out visitors are sent to the login page. Change it if the app moves to another domain.
- Visitor FAQ answers

Today's date updates automatically.

## Deploy to GitHub Pages

1. Create an empty repository on GitHub, for example `iskcon-shivanagar`.
2. From inside this folder, run:

   ```sh
   git init
   git add .
   git commit -m "Initial website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/iskcon-shivanagar.git
   git push -u origin main
   ```

3. On GitHub, open the repository's **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
4. The site goes live at `https://YOUR-USERNAME.github.io/iskcon-shivanagar/` within a few minutes.

To use your own domain, add it in the same Pages settings.
