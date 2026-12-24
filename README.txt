PRACHI & JINESH KUMAR - WEDDING INVITATION
==========================================

A React + TypeScript single-page invitation built with Vite.


HOW TO RUN IT
-------------
1. Install Node.js (version 20.19 or newer).
2. Open a terminal in this folder.
3. Run:   npm install
4. Run:   npm run dev
5. Open the local URL printed by Vite (usually http://localhost:5173).

To create and preview a production build:
    npm run build
    npm run preview


WHERE TO EDIT CONTENT
---------------------
src/data/invitation.ts contains the invitation copy, couple names, dates,
venues, hosts, gallery photos, and event list.
Editable invitation copy is kept alongside those values in the same file.

Venues are defined once in `venues`: a name, a short address line, and the
exact Google Maps share link used by every "View on Map" button. Event cards,
the invitation card and the closing section all read from it.

`days` holds the Day One / Day Two dividers and the short date shown on each
card. Events are objects in one array. Each event supplies its day, image key,
title, time, venue key, and an optional note. EventCard renders every event,
so adding, removing, or reordering entries does not require changing JSX.

Auto-scroll slows down on anything marked `data-dwell` (cards, headings,
the countdown) and speeds up in between. Tune CRUISE_SPEED and DWELL_SPEED
in src/hooks/useAutoScroll.ts. It stays off for guests who have reduced
motion turned on.

The visual sections are in src/components. Reusable building blocks include
EventCard, Event artwork, ornament SVGs, and animation components.

Replace the matching files under public/assets to update photos, backgrounds,
event pictures, or song.mp3. Add gallery photo paths to the photos array in
src/data/invitation.ts.


PROJECT STRUCTURE
-----------------
src/App.tsx                 Invitation state and opening sequence
src/components/             Reusable invitation sections and visual pieces
src/data/invitation.ts      Editable invitation content and event data
src/hooks/                  Countdown, reveal, and auto-scroll behavior
src/styles.css              Invitation styles
public/assets/              Images, backgrounds, and music


NOTES
-----
- The page is designed for phones and is displayed in a phone-width column.
- Google Fonts require an internet connection; fallback fonts are provided.
- Music starts after the envelope is opened to comply with browser autoplay
  restrictions. Use audio you have the rights to share.
