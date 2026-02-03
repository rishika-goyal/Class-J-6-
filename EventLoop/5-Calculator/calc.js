const http=require("http");
const { requestHandler } =require("./handler");

const server=http.createServer(requestHandler);

const PORT=3009;
server.listen(PORT, ()=>{
  console.log(`The Server Running on Address http://localhost:${PORT}`)
});