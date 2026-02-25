import type { SocketClient, SocketEventMap, SocketStatus } from "./socket";

export type SocketServiceContextProps<
  ListenEvents extends SocketEventMap = SocketEventMap,
  EmitEvents extends SocketEventMap = SocketEventMap,
  ServerSideEvents extends SocketEventMap = SocketEventMap,
  SocketData = Record<string, unknown>,
> = {
  socket: SocketClient<ListenEvents, EmitEvents, ServerSideEvents, SocketData>;
  status: SocketStatus;
  isConnected: boolean;
  connect: () => void;
  disconnect: () => void;
  onConnect: (cb: () => void) => () => void;
  onDisconnect: (cb: () => void) => () => void;
};
