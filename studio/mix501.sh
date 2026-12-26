# voice in the middle, music ducked under it, plain gain to -14 LUFS with a true-peak limiter
F="[0:a]apad=whole_dur=242.9,aformat=channel_layouts=mono,pan=stereo|c0=c0|c1=c0,asplit[v][k];[1:a]volume=0.62[m];[m][k]sidechaincompress=threshold=0.03:ratio=5:release=350[d];[v][d]amix=inputs=2:duration=longest:normalize=0[a]"
ffmpeg -y -v error -i vo501.wav -i v501.wav -filter_complex "$F" -map "[a]" -t 242.9 -ar 48000 -c:a pcm_f32le pre501.wav
G=$(ffmpeg -hide_banner -nostats -i pre501.wav -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print -13.8-$2}')
ffmpeg -y -v error -i pre501.wav -af "volume=${G}dB,aresample=192000,alimiter=limit=0.80:level=0:attack=4:release=60,aresample=48000" mix501.wav; echo gain $G
