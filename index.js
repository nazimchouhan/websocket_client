const express=require("express");
const http=require("http");
const path=require("path");

const app=express();

const {Server}=require("socket.io");

const server=http.createServer(app);

const io=new Server(server);

io.on("connection",(socket)=>{
    console.log("A new user has connected",socket.id);
    socket.on("message",(message)=>{
        io.emit("message",message);
    })
});

app.use(express.static(path.join(__dirname, "public")))

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "/public/index.html"));
});

server.listen(8000,()=>{
    console.log("server is started");
});
