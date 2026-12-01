<p align="center">
  <img src="../assets/logo.png" alt="AI Pals Academy" width="160">
</p>

# WB03 · Build a Website with AI

Vibe-code a real one-page business website by chatting with Claude, ChatGPT, Gemini or another AI chat: no coding, no developer, from first idea to a live site.
You learn a simple three-step method, **Plan → Build → Ship**, then use it to take a website from an idea to a live link.

**The scenario:** my friend Arjun has just opened **Adda Bean Café** in a mall in Kolkata. He isn't a tech person and his budget is tight, so he builds the website himself with an AI chat. You turn his rough description into a clear brief, give the same prompt to three AIs and compare their sites, swap in the café's own photos without changing the design, put the site on GitHub, make it live with Vercel, update it, protect it, and point a real web address at it.

▶️ **Video:** [Watch on YouTube](https://youtu.be/sgIOesDOcA8)

## What's here

| File | What it is |
|---|---|
| [`WB03-Build-a-Website-with-AI.pdf`](WB03-Build-a-Website-with-AI.pdf) | The workbook: ideas with diagrams, 10 step-by-step practices, cheat sheet and quiz |
| [`cafe-website-lab.zip`](cafe-website-lab.zip) | The starter files: every prompt plus the 8 café photos. Download and unzip |
| [`cafe-website-lab/`](cafe-website-lab/) | The same starter files, to browse online |
| [`finished-sites/`](finished-sites/) | The three finished websites (Claude, ChatGPT, Gemini), to compare with yours |
| [`adda-bean-compare-kit.zip`](adda-bean-compare-kit.zip) | Before and after: all three sites with stock photos and with the café's own photos. Unzip and double-click any file |
| [`adda-bean-compare-kit/`](adda-bean-compare-kit/) | The same comparison files, to browse online |
| `youtube-description.md` | Description for the video |

## Quick start

1. Download **`cafe-website-lab.zip`** (click the file, then the ↓ download button) and unzip it.
2. Open Claude, ChatGPT or Gemini in your browser.
3. Open the workbook PDF and start with Practice 0. Every prompt is also in `prompts.md`.

> **Tip:** `.md` files are plain text. Open them with Notepad (Windows) or TextEdit (Mac) and copy the prompts you need.

## What you need

- A free or paid account with Claude, ChatGPT or Gemini (all three if you want to compare)
- A free GitHub account and a free Vercel account, for the Ship step
- About 2–3 hours

## What's inside the starter files

```
cafe-website-lab/
├─ README.md       ← what each file is for
├─ prompts.md      ← every prompt, in the same order as the workbook practices
└─ images/         ← 8 café photos, ready to use
   ├─ hero.png
   ├─ story.png
   ├─ cold-brew.png
   ├─ latte.png
   ├─ tiramisu.png
   ├─ croissant.png
   ├─ avocado-toast.png
   └─ cheesecake.png
```

## How a finished site is organised

```
finished-sites/claude/
├─ index.html      ← the whole website in one file
└─ images/         ← its photos, always next to index.html
```

Keep `index.html` and `images/` together. If the `images` folder is missing or renamed, the photos break.

## Why the chat preview shows empty photo boxes

After you swap in your own photos, the site looks for them in the `images` folder next to `index.html`. The live preview inside Claude, ChatGPT or Gemini runs on their servers, where that folder doesn't exist, so the photos show as empty boxes. That's normal.

To check your site properly, open `index.html` from your own folder in Chrome (with `images` beside it). Once it's live on Vercel, the photos show everywhere.

The "before" sites don't have this problem because their photos are links to stock photos on the internet.

The café, owner, address and phone number are made up. The photos were generated with ChatGPT to stand in for a real café's photos.
