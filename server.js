const http=require('http');
const fs=require('fs');
const path=require('path');
const port=process.env.PORT||8080;
const types={'.html':'text/html; charset=utf-8','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon'};
http.createServer((req,res)=>{
let urlPath=decodeURIComponent(req.url.split('?')[0]);
if(urlPath==='/')urlPath='/index.html';
const filePath=path.join(__dirname,path.normalize(urlPath));
if(!filePath.startsWith(__dirname)){res.writeHead(403);return res.end('Forbidden');}
fs.readFile(filePath,(err,data)=>{
if(err){res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});return res.end('<h1>404 Not Found</h1><p><a href="/">SteamClean home</a></p>');}
res.writeHead(200,{'Content-Type':types[path.extname(filePath)]||'application/octet-stream','Cache-Control':'public, max-age=3600'});
res.end(data);
});
}).listen(port,'0.0.0.0',()=>console.log('SteamClean static site listening on '+port));
