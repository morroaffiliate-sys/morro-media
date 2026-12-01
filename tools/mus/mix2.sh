set -e
ffmpeg -v error -y -i "$1" -ss $3 -t $4 -i "$2" -filter_complex "[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=$6,afade=t=in:d=0.6,afade=t=out:st=$(python3 -c "print($4-1.8)"):d=1.8[m];[0:a]aformat=sample_rates=48000:channel_layouts=stereo[v];[v][m]amix=inputs=2:normalize=0[a]" -map "[a]" -c:a aac -b:a 192k "$5"
