# Finished sites

The same build prompt, given to three AIs, produced three different websites. Each folder is one complete site: `index.html` plus its `images` folder.

| Folder | Built with | How it gets here |
|---|---|---|
| `claude/` | Claude | Claude pushes it to GitHub from the chat |
| `chatgpt/` | ChatGPT | ChatGPT pushes it with its GitHub connection |
| `gemini/` | Gemini | Uploaded by hand on github.com |

To view a site on your computer: download its folder, keep `index.html` and `images/` side by side, and double-click `index.html`.

Each site is deployed on Vercel as its own project, with its folder set as the **Root Directory**.
