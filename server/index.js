import {Server, Socket} from "socket.io"

const io=new Server(8000)

io.on("connection",

    socket=>{
        console.log("New client connected",socket.id);
    }
)