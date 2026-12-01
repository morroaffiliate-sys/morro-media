set -e
# $1 voice mix, $2 song, $3 start, $4 dur, $5 out
ffmpeg -v error -y -i "$1" -ss $3 -t $4 -i "$2" -filter_complex "[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=0.30,afade=t=in:d=0.6,afade=t=out:st=$(python3 -c "print($4-1.8)"):d=1.8[m];[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit[v][k];[m][k]sidechaincompress=threshold=0.04:ratio=5:attack=20:release=350[md];[v][md]amix=inputs=2:normalize=0,alimiter=limit=0.95[a]" -map "[a]" -c:a aac -b:a 192k "$5"
