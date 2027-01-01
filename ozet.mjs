import fs from'node:fs';import c from'node:crypto';const p='index.html';let s=fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n');
const k=s.match(/<script>([\s\S]*?)<\/script>/)[1],h=c.createHash('sha256').update(k).digest('base64');fs.writeFileSync(p,s.replace(/script-src 'sha256-[^']*'/,`script-src 'sha256-${h}'`));console.log(h)
