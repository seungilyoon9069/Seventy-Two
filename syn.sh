node -e "
const s=require('fs').readFileSync('st/demon/index.html','utf8');for(const q of s.matchAll(/<script>([\s\S]*?)<\/script>/g)){try{new Function(q[1])}catch(e){console.log(e.message)}}"
