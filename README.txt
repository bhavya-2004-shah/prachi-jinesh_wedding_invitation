PRACHI & JINESH KUMAR - WEDDING INVITATION
==========================================

A single-page mobile wedding invitation. No build step, no install.
Everything is in this folder: one HTML file, the pictures and the song.


HOW TO RUN IT
-------------
Easiest:  double-click index.html. It opens in your browser.

Better (same as a real website), if Python is installed:
    1. Open a terminal in this folder
    2. Run:   python -m http.server 8000
    3. Open:  http://localhost:8000

It is designed for phones. On a computer it shows as a phone-width
column in the middle of the screen.


HOW TO PUT IT ONLINE
--------------------
Upload the whole folder to any static host (Vercel, Netlify, GitHub
Pages, or ordinary web hosting). index.html must stay at the top level
next to the pictures and song.mp3.


WHAT EACH FILE IS
-----------------
index.html          The whole invitation: text, styles and animation
song.mp3            Music. Starts when the seal is tapped, then loops
env_closed.png      Closed envelope with the wax seal (opening screen)
env_open.png        Open envelope (shown after the tap)
bg_env.jpg          Sky behind the envelope
bg_hero.jpg         Palace courtyard behind the names (cover)
bg_sky.jpg          Sunset sky behind the countdown
ev_*.jpg            Round picture on each event card
decor_peacock.png   Faint peacock beside the event cards
moment01.jpg ...    Photos in the "Painted moments" slider


HOW TO CHANGE THINGS
--------------------
Open index.html in any text editor (Notepad, VS Code) and use Find.

Names
    Search for "Prachi" and "Jinesh Kumar" and replace every match
    (envelope card, cover, invitation card, closing, page title).

Wedding date and countdown
    Search for:   const WED=new Date("2027-02-15T11:00:00+05:30");
    Change the date and time. +05:30 is India time.
    Also replace the visible dates: "15 February 2027",
    "15<sup>th</sup> February 2027" and "15 · 02 · 2027".

Events (name, date, time, venue, note)
    Search for:   const EVENTS=[
    Each line is one card, in this order:
      [picture, name, date, time, venue, note, map]
    - picture: kalash, doli, music, diya, horse, mandap, thali or car
               (uses the matching ev_<picture>.jpg)
    - date:    D14 or D15 (defined just above the list)
    - map:     home, plot, hotel or trp (see "Map links" below)
    Add, remove or reorder lines freely. Cards alternate left/right.
    If the number of events changes, also update the line
    "A celebration journey, in eight ceremonies".

Map links
    Search for:   const MAPS={
    Each entry is the address Google Maps will search for.

Main venue on the invitation card
    Search for "The Royal Pavilion Banquets".

Host name and phone number
    Search for "Warm Regards". The number appears twice on that line:
    once in tel:+91... (what gets dialled) and once as the visible text.

Photos
    Replace moment01.jpg, moment02.jpg, moment03.jpg with your own.
    Add more as moment04.jpg, moment05.jpg ... up to moment12.jpg and
    they appear automatically. Portrait photos (3:4) fit best.
    If there are no moment files, the photo section hides itself.

Song
    Replace song.mp3 with another MP3 using the same file name.

Pictures and backgrounds
    Replace any image with another of the same file name and a
    similar shape. The envelope and peacock are PNGs with a
    transparent background.

Colours
    At the top of index.html, inside ":root{", are the colour names
    (--rose, --gold, --ivory ...). Change a value there and it
    changes everywhere.


NOTES
-----
- The fonts load from Google Fonts, so the page needs internet to
  look right.
- Phone browsers only allow music after a tap, which is why the song
  starts when the seal is tapped.
- The song is a commercial recording. Replace it with one you have
  the rights to use if you share this template with other people.
