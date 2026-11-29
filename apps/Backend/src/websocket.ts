import { WebSocketServer, WebSocket } from "ws";
import type { Server } from "http";
import jwt from "jsonwebtoken";
import type { AuthenticatedWebSocket, JwtUser } from "./lib/types";
import { addSection, delteSection, updateSection } from "./listeners/section";
import { parse } from "node:url";
import { joinRoom } from "./listeners/rooms";
import {
  createIssue,
  deleteIssue,
  moveIssue,
  updateIssue,
} from "./listeners/issue";
import type { WsEvent } from "types/client";

export function setUpWebSocket(server: Server) {
  const wss = new WebSocketServer({ noServer: true });

  server.on("upgrade", async (req, socket, head) => {
    const cookie = req.headers.cookie;

    const token = cookie
    ?.split("; ")
    .find((c) => c.startsWith("token="))
    ?.split("=")[1];

    if (typeof token !== "string" || !token) {
      socket.write("HTTP/1.1 401 Unauthorized\r\n\r\n");
      socket.destroy();
      return;
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtUser;

      wss.handleUpgrade(req, socket, head, (ws) => {
        const authenticatedWs = ws as AuthenticatedWebSocket;
        authenticatedWs.userId = decoded.userId;

        wss.emit("connection", authenticatedWs, req);
      });
    } catch (err) {
      socket.write("HTTP/1.1 401 Unauthorized\r\n\r\n");
      socket.destroy();
      return;
    }
  });

  wss.on("connection", (socket: AuthenticatedWebSocket) => {
    socket.on("message", (data) => {
      const parsedData = JSON.parse(data.toString()) as WsEvent;

      if (parsedData.type == "join_room") {
        joinRoom(parsedData.boardId, socket);
      }

      if (parsedData.type == "add_section") {
        addSection(socket, parsedData);
      }

      if (parsedData.type == "update_section") {
        updateSection(socket, parsedData);
      }

      if (parsedData.type == "delete_section") {
        delteSection(socket, parsedData);
      }

      if (parsedData.type == "move_issue") {
        moveIssue(socket, parsedData);
      }

      if (parsedData.type == "add_issue") {
        createIssue(socket, parsedData);
      }

      if (parsedData.type == "update_issue") {
        updateIssue(socket, parsedData);
      }

      if (parsedData.type == "delete_issue") {
        deleteIssue(socket, parsedData);
      }
    });
  });
}
