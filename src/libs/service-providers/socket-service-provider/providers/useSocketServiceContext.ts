import { useContext } from "react";
import type { SocketEventMap, SocketServiceContextProps } from "../types";
import { SocketServiceContext } from "./socketServiceContext";

export const useSocketServiceContext = <
  ListenEvents extends SocketEventMap = SocketEventMap,
  EmitEvents extends SocketEventMap = SocketEventMap,
  ServerSideEvents extends SocketEventMap = SocketEventMap,
  SocketData = Record<string, unknown>,
>() => {
  const context = useContext(SocketServiceContext);

  if (!context) {
    throw new Error(
      "useSocketServiceContext must be used within a SocketServiceProvider"
    );
  }

  return context as SocketServiceContextProps<
    ListenEvents,
    EmitEvents,
    ServerSideEvents,
    SocketData
  >;
};
