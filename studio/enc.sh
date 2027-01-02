# Two-pass encode of a long video to stay under GitHub's 95 MB: bash enc.sh N output.mp4 [video kbit/s, default 2750 = about 89 MB for 4 minutes]
N=$1;O=$2;B=${3:-2750};V="-c:v libx264 -preset medium -b:v ${B}k -maxrate 6000k -bufsize 12000k -pix_fmt yuv420p -g 60 -threads 2"
ffmpeg -y -v error -i silent$N.mp4 $V -pass 1 -passlogfile /tmp/p$N -an -f null /dev/null && ffmpeg -y -v error -i silent$N.mp4 -i mix$N.wav -map 0:v -map 1:a $V -pass 2 -passlogfile /tmp/p$N -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart $O
