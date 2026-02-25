import { useCallback } from "react";

import type { SocketEventMap } from "../types";
import { useSocketServiceContext } from "../providers";

export const useSocketEmitter = <
  EmitEvents extends SocketEventMap = SocketEventMap,
  ListenEvents extends SocketEventMap = SocketEventMap,
  ServerSideEvents extends SocketEventMap = SocketEventMap,
  SocketData = Record<string, unknown>,
>() => {
  const { socket } = useSocketServiceContext<
    ListenEvents,
    EmitEvents,
    ServerSideEvents,
    SocketData
  >();

  return useCallback(
    <EventName extends keyof EmitEvents & string>(
      eventName: EventName,
      ...args: Parameters<EmitEvents[EventName]>
    ) => {
      socket.emit(eventName, ...args);
    },
    [socket]
  );
};
