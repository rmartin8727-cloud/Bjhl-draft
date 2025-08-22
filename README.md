
# BJHL Draft Board — Realtime (Netlify Functions + Blobs) with Share Tools

Features:
- Cross-device realtime sync (Audience updates for everyone)
- Snake draft, overall pick order, drag & drop trades, pencil reassignment, undo
- Outer glow highlights the current pick and advances after each pick
- Landing page with Copy & Share Audience link tools
- Quick-share box in Commissioner bar

Deploy (Git-connected required):
1. Create an empty GitHub repo.
2. Upload these files and commit.
3. Netlify → Add new site → Import from Git → select the repo.
   - Build command: none
   - Publish directory: .
   - Functions directory: netlify/functions (auto)
4. Open `/commissioner` (controls) and `/audience` (share this link).
