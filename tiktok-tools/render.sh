#!/bin/bash
set -e
cd ~/dlg
read NF TOTAL OFF CUTS < <(python3 dlg.py info)
N=$(nproc); [ $N -gt 8 ] && N=8
echo "frames $NF cores $N"
rm -f seg_*.mp4 list.txt
STEP=$(( (NF + N - 1) / N ))
for i in $(seq 0 $((N-1))); do a=$((i*STEP)); b=$(( (i+1)*STEP )); [ $b -gt $NF ] && b=$NF; echo "$a $b seg_$i.mp4"; echo "file seg_$i.mp4" >> list.txt; done | xargs -P $N -L 1 sh -c 'python3 dlg.py seg $0 $1 $2'
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy video.mp4
sox -n -r 44100 -c 1 whoosh.wav synth 0.32 pinknoise fade q 0.04 0.32 0.26 highpass 900 gain -22
python3 - "$OFF" "$CUTS" "$TOTAL" <<'PY'
import json,sys,subprocess
off=json.loads(sys.argv[1]); cuts=json.loads(sys.argv[2]); T=float(sys.argv[3])
args=['ffmpeg','-v','error','-y']; flt=[]; n=0
for i,o in enumerate(off):
    args+=['-i',f'{i+1}.mp3']; flt.append(f'[{n}:a]aresample=44100,adelay={int(o*1000)}|{int(o*1000)}[a{n}]'); n+=1
for c in cuts:
    args+=['-i','whoosh.wav']; d=max(0,int((c-0.12)*1000)); flt.append(f'[{n}:a]aresample=44100,adelay={d}|{d}[a{n}]'); n+=1
flt.append(''.join(f'[a{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,apad,atrim=0:{T},loudnorm=I=-14:TP=-1.5[out]')
args+=['-filter_complex',';'.join(flt),'-map','[out]','-ac','2','-ar','44100','audio.wav']
subprocess.run(args,check=True)
PY
ffmpeg -v error -y -i video.mp4 -i audio.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart ${OUT:-out.mp4}
ffprobe -v error -show_entries format=duration,size -of csv=p=0 ${OUT:-out.mp4}
