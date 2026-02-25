import type { SocketClient, SocketEventMap } from "../types";
import { useSocketServiceContext } from "../providers";

export const useSocket = <
  ListenEvents extends SocketEventMap = SocketEventMap,
  EmitEvents extends SocketEventMap = SocketEventMap,
  ServerSideEvents extends SocketEventMap = SocketEventMap,
  SocketData = Record<string, unknown>,
>(): SocketClient<ListenEvents, EmitEvents, ServerSideEvents, SocketData> => {
  const { socket } = useSocketServiceContext<
    ListenEvents,
    EmitEvents,
    ServerSideEvents,
    SocketData
  >();

  return socket;
};
