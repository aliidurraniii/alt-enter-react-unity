import { io, type ManagerOptions, type SocketOptions } from "socket.io-client";

import type { SocketClient, SocketEventMap } from "../types";

export type CreateSocketClientOptions = Partial<ManagerOptions & SocketOptions>;

export const createSocketClient = <
  ListenEvents extends SocketEventMap = SocketEventMap,
  EmitEvents extends SocketEventMap = SocketEventMap,
  ServerSideEvents extends SocketEventMap = SocketEventMap,
  SocketData = Record<string, unknown>,
>(
  url: string,
  options?: CreateSocketClientOptions
): SocketClient<ListenEvents, EmitEvents, ServerSideEvents, SocketData> =>
  io(url, {
    autoConnect: false,
    transports: ["websocket"],
    reconnection: true,
    reconnectionAttempts: Infinity,
    ...options,
  }) as SocketClient<ListenEvents, EmitEvents, ServerSideEvents, SocketData>;
