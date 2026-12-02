DEEPA BIRTHDAY SURPRISE WEBSITE — COMPLETE PROJECT

WHAT IS INCLUDED
- React + Vite website source code
- Six Deepa birthday images in public/images/
- Four supplied videos connected to the four balloon reveal buttons in public/videos/
- Separate music slots for the Panda Surprise and Photo Surprise pages
- Nine interactive surprise pages:
  1. Welcome
  2. Photo gallery
  3. Four balloon video reveals
  4. Tap-to-blow candle wish
  5. Memory photo book
  6. Openable birthday letter
  7. Panda surprise
  8. Photo surprise
  9. Birthday finale / replay

RUN ON YOUR LAPTOP
1. Extract this ZIP.
2. Open the deepa_check folder in VS Code.
3. Open Terminal > New Terminal.
4. Run:
   npm install
   npm run dev
5. Open the localhost URL shown in the terminal.

BUILD FOR DEPLOYMENT
Run:
   npm run build
The production website files will be created in the dist folder.

MEDIA FOLDERS
- Photos: public/images/
- Balloon videos: public/videos/balloon-1.mp4 through balloon-4.mp4
- Panda page song: public/music/panda-surprise.mp3
- Portrait/photo page song: public/music/photo-surprise.mp3
- Optional common background song: public/music/birthday-music.mp3

IMPORTANT ABOUT MUSIC
The four videos are included. No separate MP3 song files were present with the uploaded assets, so the two song slots are ready but empty.
To add your songs, copy your MP3 files into public/music/ and rename them exactly:
  panda-surprise.mp3
  photo-surprise.mp3
Then the Panda and Photo Surprise pages will switch to their own songs after Music On is enabled.
Browsers may block autoplay until the visitor taps the Music On button once.

To replace any photo/video later, keep the same filename or update its path in src/App.jsx.
