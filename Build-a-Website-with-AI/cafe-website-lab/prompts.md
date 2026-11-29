# Prompts: Build a Website with AI

Every prompt from the workbook, in the order you use them.
Copy the grey boxes into Claude, ChatGPT or Gemini.

The example business is **Adda Bean Café**, a made-up café in Kolkata.
Swap in your own business details wherever you see them.

---

## PLAN

### 1. The planning prompt

Use this first. It turns your rough description into a clear brief before any code is written.

```
I own a small café and I want a simple one-page website. I'll describe my café below in my own words. Don't write any code yet. First, turn what I say into a short website brief. Then list anything important that's missing and ask me up to 5 questions. After I answer, propose a page plan: the sections in order and what goes in each. Wait for my OK before building.

Here's my café: [describe your business in your own words]
```

**Example description (deliberately missing details, so the AI asks questions):**

> So I opened Adda Bean Café last month in Gariahat. We do coffee, chai, fresh croissants, avocado toast. It's modern, lots of wood and plants. People should be able to find us and call us. I want it to look good on phones.

Answer the AI's questions, then check its page plan. Go back and forth until the plan is right. That's normal: planning is a loop, not a single step.

---

## BUILD

### 2. The build prompt

When the plan is agreed, use one complete prompt with every detail. Use the **same prompt** in Claude, ChatGPT and Gemini to compare them.

```
Build a modern one-page website for my café. Use the brief below.

Café: Adda Bean Café. Tagline: "Good coffee. Better adda."
Owner story: I'm Arjun Sen, 30. I left my corporate IT job to open the kind of place I always wanted: great coffee, Kolkata flavours, and room for long conversations with friends.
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

**Check before you move on:** open the file in your browser, click every button, look at every photo (one may be broken), and read every line. AIs sometimes add facts you never gave them.

### 3. Optional: steer the design

Pick one of these if you want a different look. Keep your content; change only the style.

**A. Show a screenshot.** Attach a screenshot of a website you like.

```
Make my website feel like the screenshot I've attached: similar layout, spacing, colours and font style. Keep all my content and photos. Don't copy any logo, brand name or text from the screenshot. Give me the complete updated index.html.
```

**B. Name a style.**

```
Restyle my website as [minimal Japanese café / bold retro poster / dark and moody / bright and playful]. Keep all my content, sections and photos. Give me the complete updated index.html.
```

**C. Borrow a design prompt.** Browse a design prompt library such as superdesign.dev/library, copy a style prompt you like, then add:

```
Use this design style for my café website: [paste the style prompt]. Keep all my content, sections and photos from the brief. Give me the complete updated index.html.
```

Use other sites for inspiration only. Never copy another business's logo, name, photos or exact design.

---

## PHOTOS

### 4. Make the photos (ChatGPT)

In real life, use real photos of your own food and place. Here, AI photos stand in for the café owner's photos.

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
Please regenerate cheesecake.png at the same size and style as the other images, same scene.
```

The finished photos are in the `images` folder next to this file.

### 5. Swap in your photos (all three AIs)

Put the `images` folder next to your `index.html`. You don't need to upload the photos to the AI: it only needs the file names. Send this in the **same chat** that built your site (or attach your `index.html` in a new chat).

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

### 6. Fix what the AI missed

After the swap, read the page again. Our ChatGPT site still said "Photos are illustrative stock images", so we asked:

```
One small fix: below the menu cards, the line "Photos are illustrative stock images." is no longer accurate. Change it to "Photos are for illustration." Don't change anything else: same layout, text, colours, fonts and image paths. Give me the complete updated index.html.
```

---

## SHIP

Your site is a folder: `index.html` plus the `images` folder. Both must go to GitHub, or the photos will break once the site is live.

### 7. Push to GitHub with ChatGPT (GitHub connected)

Before you start, on github.com:
1. Create a repository (tick "Add a README"). ChatGPT can't create one for you.
2. Upload your `images` folder: **Add file → Upload files**, drag in the `images` folder, then **Commit changes**. Photos are easier to upload yourself than through a chat.

```
Push my website to GitHub. Repository: [your-username]/[your-repo], branch main, folder: [folder path, or leave empty for the top level].
Add the complete index.html from this chat as [folder path]/index.html. The photos are already in [folder path]/images/, so don't add or change any images.
Commit message: "Add café website". Don't change any other files. When you're done, give me the link to the file on GitHub.
```

If ChatGPT checks the destination, gets "404 Not Found" and stops, that's expected: the file doesn't exist yet. Reply:

```
The 404 is expected: the file doesn't exist yet. Please create it as a new file at [folder path]/index.html with the complete latest index.html, commit to main, and send me the link.
```

If ChatGPT says it can't push, use the manual steps in the workbook (Ship by hand).
