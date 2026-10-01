import json

with open('live_seo_data.json') as f:
    d = json.load(f)

tot = d['totals']['rows'][0]
print(f"Totals (28d): Clicks: {tot['clicks']} | Impressions: {tot['impressions']} | CTR: {tot['ctr']*100:.2f}% | Avg Pos: {tot['position']:.1f}")

print("\n--- Top 5 Pages by Impressions ---")
pages_imp = sorted(d['top_pages'], key=lambda x: x['impressions'], reverse=True)[:5]
for p in pages_imp:
    print(f"  {p['impressions']:>6} imp | {p['clicks']:>3} clk | {p['ctr']*100:5.2f}% CTR | pos {p['position']:4.1f} | {p['keys'][0]}")

print("\n--- Top 5 Pages by Clicks ---")
pages_clk = sorted(d['top_pages'], key=lambda x: x['clicks'], reverse=True)[:5]
for p in pages_clk:
    print(f"  {p['clicks']:>3} clk | {p['impressions']:>6} imp | {p['ctr']*100:5.2f}% CTR | pos {p['position']:4.1f} | {p['keys'][0]}")

print("\n--- Top 5 Queries by Impressions (High Potential) ---")
q_imp = sorted(d['top_queries'], key=lambda x: x['impressions'], reverse=True)[:5]
for q in q_imp:
    print(f"  {q['impressions']:>6} imp | {q['clicks']:>3} clk | {q['ctr']*100:5.2f}% CTR | pos {q['position']:4.1f} | {q['keys'][0]}")
