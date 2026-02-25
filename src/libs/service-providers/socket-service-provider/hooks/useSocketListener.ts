import { useEffect } from "react";

import type { SocketEventMap, SocketListenerOptions } from "../types";
import { useSocketServiceContext } from "../providers";

export const useSocketListener = <
  ListenEvents extends SocketEventMap = SocketEventMap,
  EmitEvents extends SocketEventMap = SocketEventMap,
  ServerSideEvents extends SocketEventMap = SocketEventMap,
  SocketData = Record<string, unknown>,
  EventName extends keyof ListenEvents & string = keyof ListenEvents & string,
>(
  eventName: EventName,
  listener: ListenEvents[EventName],
  options: SocketListenerOptions = {}
) => {
  const { socket } = useSocketServiceContext<
    ListenEvents,
    EmitEvents,
    ServerSideEvents,
    SocketData
  >();
  const { enabled = true, once = false } = options;

  useEffect(() => {
    if (!enabled) {
      return;
    }

    if (once) {
      socket.once(eventName, listener);
    } else {
      socket.on(eventName, listener);
    }

    return () => {
      socket.off(eventName, listener);
    };
  }, [socket, eventName, listener, enabled, once]);
};
