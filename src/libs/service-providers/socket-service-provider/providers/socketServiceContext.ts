import { createContext } from "react";
import type { SocketEventMap, SocketServiceContextProps } from "../types";

type GenericContext = SocketServiceContextProps<
  SocketEventMap,
  SocketEventMap,
  SocketEventMap,
  Record<string, unknown>
>;

export const SocketServiceContext = createContext<GenericContext | undefined>(
  undefined
);
