# two renderers side by side, eight sections; finished sections are skipped, so a crash costs one section
w(){ for i in "$@"; do [ -f part501_$i.mp4 ] || python3 film3.py 501 --part $i 8 || python3 film3.py 501 --part $i 8; done; }
w 0 2 4 6 & w 1 3 5 7 & wait
