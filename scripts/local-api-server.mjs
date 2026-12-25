import http from "node:http";
import { Readable } from "node:stream";
import worker from "../apps/api/src/index.js";
import { createInMemoryD1 } from "../tests/helpers/in-memory-d1.mjs";

const port=Number.parseInt(process.env.PORT||"5173",10);
const host="127.0.0.1";
const local=createInMemoryD1();
const env={DB:local.DB};

const server=http.createServer(async(incoming,outgoing)=>{
  try{
    const chunks=[];
    if(!["GET","HEAD"].includes(incoming.method||"GET")){
      for await(const chunk of incoming)chunks.push(Buffer.from(chunk));
    }
    const body=chunks.length?Buffer.concat(chunks):undefined;
    const headers=new Headers();
    for(const [name,value] of Object.entries(incoming.headers)){
      if(Array.isArray(value))headers.set(name,value.join(", "));
      else if(value!==undefined)headers.set(name,String(value));
    }
    if(!headers.has("cf-connecting-ip"))headers.set("cf-connecting-ip","127.0.0.1");
    const request=new Request(`http://${host}:${port}${incoming.url||"/"}`,{
      method:incoming.method||"GET",
      headers,
      body
    });
    const response=await worker.fetch(request,env);
    outgoing.statusCode=response.status;
    response.headers.forEach((value,name)=>outgoing.setHeader(name,value));
    if(!response.body){outgoing.end();return;}
    Readable.fromWeb(response.body).pipe(outgoing);
  }catch(error){
    console.error("LOCAL_WORKER_REQUEST_ERROR",error);
    if(!outgoing.headersSent)outgoing.writeHead(500,{"content-type":"application/json"});
    outgoing.end(JSON.stringify({error:"Local Worker adapter failed"}));
  }
});

server.listen(port,host,()=>{
  console.log(`LOCAL_WORKER_READY http://${host}:${port}`);
});

function shutdown(){
  server.close(()=>local.DB.close());
  setTimeout(()=>process.exit(0),1500).unref();
}
process.on("SIGINT",shutdown);
process.on("SIGTERM",shutdown);
