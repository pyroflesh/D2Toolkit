# D2R Toolkit

A quick-reference companion for Diablo II: Resurrected — covering XP efficiency, zone connections, runewords, Horadric Cube recipes, and character stat planning.

## Tools

| Page | Description |
|---|---|
| `index.html` | Homepage with tool cards |
| `xp-chart.html` | XP efficiency chart across all zones — adjustable by character level and difficulty |
| `zone-reference.html` | Zone connection map for all 5 acts with waypoints, area levels (all difficulties), quest info, super uniques |
| `runewords.html` | Searchable and filterable runeword table — all runewords, rune order, bases, key properties |
| `cube-recipes.html` | Horadric Cube recipe reference — rune upgrades, gem upgrades, crafting, tokens, miscellaneous |
| `stat-planner.html` | Character stat allocator for all 7 classes — life/mana calc, gear requirement checker |

## Deploying to GitHub Pages

1. Create a new GitHub repository
2. Upload all files from this folder to the repository root
3. Go to **Settings → Pages**
4. Set source to **Deploy from a branch**, select `main`, folder `/ (root)`
5. Save — your site will be live at `https://yourusername.github.io/repo-name`

## Files

```
index.html          ← Homepage
xp-chart.html
zone-reference.html
runewords.html
cube-recipes.html
stat-planner.html
style.css           ← Shared stylesheet (all pages link to this)
site.js             ← Shared JS — theme toggle, nav active state
README.md
```

## Data Sources

- Area levels verified against Fextralife D2R wiki (Patch 2.6 — unchanged in 3.0)
- Runeword data from d2r.runewords.org game data and Blizzard forum game file extraction (Patch 3.0)
- MonLvl.txt XP curve from community game file extraction
- All data reflects **Patch 3.0 (Reign of the Warlock)**

## Notes

- No build step required — all pages are plain HTML/CSS/JS
- No dependencies, no CDN, fully self-contained
- Dark/light mode preference is saved to localStorage and persists across pages
