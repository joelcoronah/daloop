#!/usr/bin/env bash
win_node=""
for candidate in \
  "/mnt/c/Program Files/nodejs/node.exe" \
  "/c/Program Files/nodejs/node.exe"
do
  if [ -x "$candidate" ]; then
    win_node=$candidate
    break
  fi
done

if command -v node >/dev/null 2>&1; then
  NODE=(node)
elif [ -n "$win_node" ]; then
  NODE=("$win_node")
else
  printf '%s\n' '{}'
  exit 0
fi

input=$(cat)
status=$(printf '%s' "$input" | "${NODE[@]}" -e 'let s="";process.stdin.on("data",d=>s+=d);process.stdin.on("end",()=>{try{const j=JSON.parse(s||"{}");process.stdout.write(typeof j.status==="string"?j.status:"")}catch{process.stdout.write("")}})')

if [ "$status" != "completed" ]; then
  printf '%s\n' '{}'
  exit 0
fi

run_verify() {
  if command -v npm >/dev/null 2>&1; then
    npm run verify
    return
  fi
  if [ -r /proc/version ] && grep -qi microsoft /proc/version; then
    cmd.exe /c "npm run verify"
    return
  fi
  PATH="/c/Program Files/nodejs:$PATH"
  export PATH
  npm run verify
}

root=$(CDPATH= cd -- "$(dirname "$0")/../.." && pwd)
log=$(mktemp)
trap 'rm -f "$log"' EXIT

if (cd "$root" && run_verify) >"$log" 2>&1; then
  printf '%s\n' '{}'
  exit 0
fi

node_log=$log
if [[ "${NODE[0]}" == *.exe ]]; then
  if command -v wslpath >/dev/null 2>&1; then
    node_log=$(wslpath -w "$log")
  elif command -v cygpath >/dev/null 2>&1; then
    node_log=$(cygpath -w "$log")
  fi
fi

"${NODE[@]}" -e 'const fs=require("fs"); const tail=fs.readFileSync(process.argv[1],"utf8").split(/\r?\n/).filter(Boolean).slice(-40).join("\n"); const msg="verify falló. Corrige el error y vuelve a correr npm run verify.\n\n"+tail; process.stdout.write(JSON.stringify({followup_message:msg})+"\n");' "$node_log"
exit 0
