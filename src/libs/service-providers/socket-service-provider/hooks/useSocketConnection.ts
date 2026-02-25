import type { SocketConnectionState, SocketEventMap } from "../types";
import { useSocketServiceContext } from "../providers";

export const useSocketConnection = <
  ListenEvents extends SocketEventMap = SocketEventMap,
  EmitEvents extends SocketEventMap = SocketEventMap,
  ServerSideEvents extends SocketEventMap = SocketEventMap,
  SocketData = Record<string, unknown>,
>(): SocketConnectionState => {
  const { status, isConnected, connect, disconnect } = useSocketServiceContext<
    ListenEvents,
    EmitEvents,
    ServerSideEvents,
    SocketData
  >();

  return { status, isConnected, connect, disconnect };
};
