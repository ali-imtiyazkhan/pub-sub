import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (ws) => {
  ws.send("Hello from pub sub ");

  ws.on("message", (data) => {
    console.log("recived %s", data);

    ws.send("hey you sent me this :" + data);
  });
});
