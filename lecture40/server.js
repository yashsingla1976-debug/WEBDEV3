const express = require('express');
const WebSocket = require('socket.io');
const http = require('http');
const app=express();
const port=3000

const server=http.createServer(app);
const io=new WebSocket.Server(server,{
    cors:{
        origins:"",
        methods:["GET", "POST"]
    }
});

io.on("connection",(socket)=>{
    console.log("Socket connected:", socket.id);


    socket.on("message",(msg)=>{
        // socket.emit("message",msg)// send message to the same socket
        //i.o.emit("message",msg)// send message to all sockets
        socket.broadcast.emit("message",msg)// send message to all sockets except the sender
        // i.o.to("IAIGT0w_nVcCAAAC").emit("message",msg)// send TO  a particular user with their id
    })

    socket.on("disconnect",()=>{
        console.log("Socket disconnected:", socket.id);
    })
    
});



server.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})