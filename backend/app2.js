import express from "express"
import { createServer } from "http"
import { WebSocketServer } from "ws"
dotenv.config();
let port = process.env.PORT || 3000;
let app = express()
let server = createServer(app)

let socket = new WebSocketServer({server})

socket.on("connection" ,()=>{
ws.send("hello server")
})
app.get("/" , (req,res)=>{

})

app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
