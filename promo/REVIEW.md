The 5.6-second silent loop opens and closes on the same name and role. HyperFrames
flagged both closing lines for short holds. Each stays readable across the loop
boundary for over two seconds. The phone-size review shows all three project
names beneath their logos. The JPEG uses frame zero.

To rebuild from this directory after installing the site's dependencies:

```sh
node prepare.mjs
npm run check
npm run render -- -q high --fps 30 -o renders/master.mp4
ffmpeg -y -i renders/master.mp4 -an -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 19 -preset slow -movflags +faststart ../public/og/portfolio.mp4
ffmpeg -y -i ../public/og/portfolio.mp4 -frames:v 1 -q:v 2 ../public/og/portfolio.jpg
```
