# Nimbus recommendation lab

Explore how a recommendation engine handles a first visit and how the ranking changes when someone saves a product. This standalone teaching demo uses a fictional catalog with three hand-authored features for design, code and audio. No customer history, payment integration, external API or model key is needed.

## Try it

Use a local HTTP server for the browser modules.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the lab](http://127.0.0.1:8000). With no activity, the most reviewed item ranks first. View **Night drive loops** and **Percussion pack** should move to the top. Save **Node starter** to change the balance. Reset to compare with the original list.

## Ranking

A save weighs three times as much as a view. For dated events, each 14 days halves the weight. The engine combines the vectors, excludes seen products and sorts the rest by cosine similarity. The score measures alignment, not a probability of purchase.

Run the six examples with Node.js 20 or later.

```sh
node --test ranking.test.mjs
```
