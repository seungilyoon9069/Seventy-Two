B=https://seungilyoon9069.github.io/Seventy-Two
for i in $(seq 1 9); do o=$(for g in demon castle castle2; do curl -s "$B/$g/version.json?$RANDOM"; done); echo "$o"|grep -q 301 && [ $(echo "$o"|grep -c p272) = 2 ] && break; sleep 5; done; echo "$o"
for g in demon castle castle2; do curl -s "$B/$g/index.html?$RANDOM" | cmp - st/$g/index.html && echo "$g 같음"; done; true
