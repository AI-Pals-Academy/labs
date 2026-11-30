# Prompts: Build a Website with AI

Every prompt from the WB03 workbook, in the same order as the practices.
Copy the grey boxes into Claude, ChatGPT or Gemini (or any AI chat you like).
Replace anything in `[square brackets]` with your own details.

The example business is **Adda Bean Café**, a made-up café in Kolkata run by my friend Arjun.
Swap in your own business details wherever you see them.

---

## Practice 1 · Plan your website

### The planning prompt

```
I own a small café and I want a simple one-page website. I'll describe my café below in my own words. Don't write any code yet. First, turn what I say into a short website brief. Then list anything important that's missing and ask me up to 5 questions. After I answer, propose a page plan: the sections in order and what goes in each. Wait for my OK before building.

Here's my café: [describe your business in your own words]
```

### Arjun's description (details missing on purpose, so the AI has to ask)

```
So I opened Adda Bean Café last month in Gariahat. We do coffee, chai, fresh croissants, avocado toast. It's modern, lots of wood and plants. People should be able to find us and call us. I want it to look good on phones.
```

Answer the AI's questions, then check its page plan. Going back and forth is normal.

---

## Practice 2 · Build it, three ways

### The build prompt (same prompt in all three AIs)

```
Build a modern one-page website for my café. Use the brief below.

Café: Adda Bean Café. Tagline: "Good coffee. Better adda."
Owner story: I'm Arjun Sen, 30. Opening my own café was my dream: great coffee, Kolkata flavours, and room for long conversations with friends.
Location: Shop 214, 2nd Floor, Gariahat Square Mall, 22 Hindustan Park, Gariahat, Kolkata 700029. 5 min walk from Gariahat crossing; nearest metro: Kalighat.
Parking: underground car parking in the mall (entry from Hindustan Park Road), plus a dedicated two-wheeler parking area. Take the lift or escalator to the 2nd floor; we're next to the food court.
Hours: Open every day, 10 AM – 10 PM.
Contact: +91 90000 12345 · hello@addabean.cafe · Instagram @addabean.cafe · WhatsApp on the same number
Menu highlights (₹):
1. Darjeeling Cold Brew: slow-steeped 18 hours, smooth and bright, ₹220
2. Nolen Gur Latte: espresso with winter date-palm jaggery, ₹240
3. Masala Chai Tiramisu: our chai-soaked twist on the classic, ₹260
4. Kosha Chicken Croissant: flaky, buttery, slow-cooked Bengali filling, ₹280
5. Kasundi Avocado Toast: sourdough, avocado, a kick of mustard, ₹300
6. Mishti Doi Cheesecake: creamy, tangy, unmistakably Kolkata, ₹250

Sections, in order: sticky top menu → hero (name, tagline, hours, "Find us" and "WhatsApp us" buttons) → Our story → Menu highlights (6 cards with photo, name, description, price) → Visit us (mall address, floor and shop number, how to reach, parking details, hours, embedded Google Map) → Contact (tap-to-call, email, Instagram, WhatsApp) → footer.

Look and feel: modern and bold, aimed at Gen Z and millennials. Warm cream background, deep espresso brown, one bright accent colour, large clean headings, rounded cards, subtle hover and scroll effects. Use free Google Fonts.

Photos: use stock photos that match each item. Only use image links you're confident work. Put all image links together in one clearly labelled spot at the top of the code, so I can swap in my own photos later.

Technical rules: one single index.html file with CSS and JavaScript inside it. Mobile-first and fully responsive. No online ordering, no forms that need a server, no database. Make the phone number tap-to-call and use a wa.me link for WhatsApp. Add alt text to images. Show me a live preview, then give me the complete file.
```

Save the file as `index.html`, put the `images` folder next to it, open it in Chrome and read every line.

---

## Practice 3 · Make it yours: design and photos

### Part A: steer the design (pick one)

**A. Show a screenshot** (attach a screenshot of a site you like):

```
Make my website feel like the screenshot I've attached: similar layout, spacing, colours and font style. Keep all my content and photos. Don't copy any logo, brand name or text from the screenshot. Give me the complete updated index.html.
```

**B. Name a style:**

```
Restyle my website as [minimal Japanese café / bold retro poster / dark and moody / bright and playful]. Keep all my content, sections and photos. Give me the complete updated index.html.
```

**C. Borrow a design prompt** (for example from superdesign.dev):

```
Use this design style for my café website: [paste the style prompt]. Keep all my content, sections and photos from the brief. Give me the complete updated index.html.
```

**D. Save a style once and reuse it (Claude design system, paid Claude plans):**

```
Create a design system for my café from the website I've attached: the colours, fonts, spacing, button and card styles. Name it "Adda Bean". Describe the style in words, but don't include any other company's logo, name or photos.
```

Use other sites and brands for inspiration only: a mood, not a copy. Never use another business's logo, name, photos or exact design, and don't save someone else's brand as your own design system.

### Part B: make the photos (ChatGPT)

If you have real photos, skip this and name your files the same way.

```
I'm making photos for a modern café website: "Adda Bean Café" in Kolkata, India. Please create the 8 images below.

Style for ALL images: photorealistic, natural window light, warm tones, shallow depth of field, wide landscape format, no text, no logos, no people's faces. Keep the same look and colour feel across all 8 so they feel like one photoshoot.

1. hero.png – Modern café interior inside a shopping mall: wooden tables, green plants, pendant lights, warm evening glow, an inviting empty table in front.
2. story.png – Two coffee cups on a wooden window-side table, plants behind, a cozy spot for friends to chat.
3. cold-brew.png – Tall glass of iced cold brew coffee with ice cubes on a wooden counter, a few Darjeeling tea leaves beside it.
4. latte.png – Latte with heart latte art in a ceramic cup, a small bowl of dark-brown date-palm jaggery next to it.
5. tiramisu.png – Square slice of tiramisu dusted with cocoa and a pinch of masala chai spice, on a white plate.
6. croissant.png – Golden croissant cut open, filled with dark-brown slow-cooked spiced chicken, on a slate board.
7. avocado-toast.png – Sourdough avocado toast with a thin drizzle of yellow mustard sauce and chilli flakes, on a ceramic plate.
8. cheesecake.png – Slice of creamy baked cheesecake with a caramel-brown top, next to a small clay bowl of mishti doi.

Create them one after another without waiting for me. Label each image with its file name. When all 8 are done, put them in a zip file called adda-bean-images.zip with exactly those file names, and give me the download link.
```

If it stops early, reply **"continue with the rest"**. If one image comes out small or odd:

```
Please regenerate [cheesecake.png] at the same size and style as the other images, same scene.
```

The finished photos are in the `images` folder next to this file.

### Part B: swap in your photos

Put the `images` folder next to your `index.html`, then send the version for your AI in the chat that built the site.

**Claude**

```
Keep the website exactly as it is: same layout, text, colours and fonts. Only replace the photo links so they point to these local files: images/hero.png, images/story.png, images/cold-brew.png, images/latte.png, images/tiramisu.png, images/croissant.png, images/avocado-toast.png, images/cheesecake.png. Give me the complete updated index.html.
```

**ChatGPT**

```
Keep the website exactly as it is: same layout, sections, text, colours and fonts. Only change the photo links. Point them to these local files in an images folder next to index.html:
hero photo → images/hero.png
Darjeeling Cold Brew → images/cold-brew.png
Nolen Gur Latte → images/latte.png
Masala Chai Tiramisu → images/tiramisu.png
Kosha Chicken Croissant → images/croissant.png
Kasundi Avocado Toast → images/avocado-toast.png
Mishti Doi Cheesecake → images/cheesecake.png
Update both the IMAGES list at the top and any image src written directly in the HTML. Don't add new sections or images. Give me the complete updated index.html.
```

**Gemini**

```
Keep the website exactly as it is: same layout, sections, text, colours and fonts. Only change the photo links in the CAFE_IMAGES list at the top so they point to these local files in an images folder next to index.html:
heroBanner → images/hero.png
ownerStory → images/story.png
darjeelingColdBrew → images/cold-brew.png
nolenGurLatte → images/latte.png
masalaChaiTiramisu → images/tiramisu.png
koshaChickenCroissant → images/croissant.png
kasundiAvocadoToast → images/avocado-toast.png
mishtiDoiCheesecake → images/cheesecake.png
Give me the complete updated index.html.
```

Your site's photo list may use different names. Look at the top of your `index.html` and match them.

### Fix what the AI missed

```
One small fix: below the menu cards, the line "Photos are illustrative stock images." is no longer accurate. Change it to "Photos are for illustration." Don't change anything else: same layout, text, colours, fonts and image paths. Give me the complete updated index.html.
```

---

## Practice 5 · Connect your AI to GitHub and Vercel

If Vercel says the AI isn't authorized for your team, open the Authorize link it gives you, approve, then reply:

```
I've approved it. Please continue.
```

---

## Practice 6 · Put it on GitHub

First, on github.com: create a repository (tick "Add a README") and upload your `images` folder (Add file → Upload files → Commit changes).

### Let the AI save index.html (Claude, ChatGPT)

```
Push my website to GitHub. Repository: [your-username]/[your-repo], branch main, folder: [folder path, or leave empty for the top level]. Add the complete index.html from this chat as [folder path]/index.html. The photos are already in [folder path]/images/, so don't add or change any images. Commit message: "Add café website". Don't change any other files. When you're done, give me the link to the file on GitHub.
```

If ChatGPT gets "404 Not Found" and stops:

```
The 404 is expected: the file doesn't exist yet. Please create it as a new file at [folder path]/index.html with the complete latest index.html, commit to main, and send me the link.
```

Using Gemini, Microsoft Copilot or another AI? Upload `index.html` yourself: Add file → Upload files → Commit changes.

---

## Practice 7 · Publish it on Vercel

```
Deploy my website to Vercel. Create a new project called [project-name] from my GitHub repository [owner/repo], branch main. Set the Root Directory to [folder that holds index.html], or leave it empty if index.html is at the top level. Deploy it to production and give me the live link. If Vercel says you're not authorized for my team, give me the Vercel link to authorize team access, wait for me to approve it, then try again.
```

Manual route: vercel.com/new → Import your repo → Application Preset: Other → Root Directory: the folder with `index.html` → Deploy. Then check the live link in an Incognito window.

---

## Practice 8 · Update it, test it, undo it

```
Keep the website exactly as it is. Only change the hero tagline to "Good coffee. Even better adda." Then push the updated index.html to [owner/repo], branch main, folder [folder path], with the commit message "Update tagline".
```

To test a bigger change first, ask the AI to push to a branch such as `new-menu` instead of `main`, check its Preview link in Vercel, then merge it on GitHub.

---

## Practice 9 · Protect it, pick one and go live on your own address

### Ask a fresh AI chat to review the code (attach your index.html)

```
Act as a security reviewer. Check this website file for security problems and explain them in plain English. Look for: passwords, API keys or private data in the code; scripts, fonts or images loaded from sites that aren't well known; links that open new tabs without rel="noopener"; forms that send data anywhere; and anything else a beginner should fix. Give me a short list: what you found, why it matters, and the exact fix. Don't change the design.
```

Then turn on GitHub's secret checks. They may be off, especially for repos owned by an organization:
1. Repo → **Settings** → **Advanced Security** (called *Code security* in some accounts) → **Secret Protection** → **Enable**, and make sure **Push protection** is on.
2. Your own account: profile picture → **Settings** → **Code security** → make sure **Push protection for yourself** is on.

If GitHub blocks a push, don't force it: remove the secret and push again. If a real key was shared, cancel it and make a new one.

### Add the security headers

```
Look at my index.html and write a vercel.json file with security headers for it: Content-Security-Policy, X-Content-Type-Options, X-Frame-Options, Referrer-Policy and Permissions-Policy. Allow only the outside sites my page actually uses (for example Google Fonts and Google Maps). Then push vercel.json next to index.html in [owner/repo], branch main.
```

---

## Reference · Office example: a spreadsheet becomes a dashboard

```
I've attached a spreadsheet of our monthly sales by region. Don't build anything yet. Suggest 4 charts and 1 summary table that would help a manager see how we're doing, and ask me what's missing. After I agree, build it as one index.html with the data inside it.
```
