# planche.sh nom options fichiers.json... : une planche par fichier, en parallèle
S=${OUT:-test/out}; n=$1; o=$2; shift 2; i=0
for f in "$@"; do timeout 170 node test/shot.mjs $S/$n$i.png $f "$o" > $S/$n$i.log 2>&1 & i=$((i+1)); done; wait; grep -hi "err\|warn\|thr" $S/$n?.log; true
