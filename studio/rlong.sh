# Renders a long video in K sections, two at a time: bash rlong.sh N K. Finished sections are skipped, so a crash costs one section.
N=$1;K=$2;w(){ for((i=$1;i<K;i+=2));do [ -f part${N}_$i.mp4 ] || python3 film3.py $N --part $i $K || python3 film3.py $N --part $i $K;done;}
w 0 & w 1 & wait
for((i=0;i<K;i++));do echo "file part${N}_$i.mp4";done>/tmp/l$N.txt;cp /tmp/l$N.txt list$N.txt;ffmpeg -y -v error -f concat -i list$N.txt -c copy silent$N.mp4;rm list$N.txt
