const http=require('http');
const fs=require('fs');
const server=http.createServer((req,resp)=>{
    if(req.url=='/'){
        fs.readFile('index.jsx',(error,content)=>{
            if(error){console.log('error')}
            else{
                resp.writeHead(200,{'Content-Type':'text/html'});
                resp.end(content);
            }
        });
    }
    else if(req.url=='/about'){
        fs.readFile('about.html',(error,content)=>{
            if(error){console.log('error')}
            else{
                resp.writeHead(200,{'Content-Type':'text/html'});
                resp.end(content);
                resp.end();
            }
        });
    }
    else if(req.url=='/course'){
        fs.readFile('course.html',(error,content)=>{
            if(error){console.log('error')}
            else{
                resp.writeHead(200,{'content-type':'text/html'});
                resp.end(content);
            }
        })
    }
   
});
server.listen(3000,()=>{console.log('server has been started')});