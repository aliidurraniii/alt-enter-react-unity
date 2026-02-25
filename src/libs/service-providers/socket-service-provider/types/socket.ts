import type { ManagerOptions, Socket, SocketOptions } from "socket.io-client";

export type SocketEventMap = Record<string, (...args: any[]) => void>;

export type SocketClient<
  ListenEvents extends SocketEventMap = SocketEventMap,
  EmitEvents extends SocketEventMap = SocketEventMap,
  ServerSideEvents extends SocketEventMap = SocketEventMap,
  SocketData = Record<string, unknown>,
> = Socket<ListenEvents, EmitEvents, ServerSideEvents, SocketData>;

export type SocketConnectionOptions = Partial<ManagerOptions & SocketOptions>;

export type SocketStatus = "disconnected" | "connecting" | "connected" | "reconnecting";

