import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { createSocketClient } from "../socket-client";
import type {
  SocketConnectionOptions,
  SocketEventMap,
  SocketServiceContextProps,
  SocketStatus,
} from "../types";

import { SocketServiceContext } from "./socketServiceContext";

const serializeOptions = (
  options?: SocketConnectionOptions,
  memoKey?: string | number,
) => {
  if (memoKey !== undefined) {
    return String(memoKey);
  }

  if (!options) {
    return "";
  }

  try {
    return JSON.stringify(options, Object.keys(options).sort());
  } catch {
    return "";
  }
};

export type SocketServiceProviderProps = {
  url: string;
  options?: SocketConnectionOptions;
  /**
   * Optional memoization key to control when the socket client should be recreated.
   * Useful when `options` contains non-serializable values like functions.
   */
  optionsMemoKey?: string | number;
  /**
   * Automatically attempts to connect when the provider mounts.
   * Defaults to `true`.
   */
  autoConnect?: boolean;
  children: ReactNode;
};

export const SocketServiceProvider = (props: SocketServiceProviderProps) => {
  const { url, options, optionsMemoKey, autoConnect = true, children } = props;

  const optionsSignature = useMemo(
    () => serializeOptions(options, optionsMemoKey),
    [options, optionsMemoKey],
  );

  const socket = useMemo(
    () => createSocketClient(url, options),
    [url, optionsSignature],
  );

  const [status, setStatus] = useState<SocketStatus>(() =>
    socket.connected ? "connected" : "disconnected",
  );

  const connect = useCallback(() => {
    if (socket.connected || socket.active) {
      return;
    }

    setStatus("connecting");
    socket.connect();
  }, [socket]);

  const disconnect = useCallback(() => {
    if (!socket.connected && !socket.active) {
      return;
    }

    socket.disconnect();
    setStatus("disconnected");
  }, [socket]);

  useEffect(() => {
    const handleConnect = () => {
      // eslint-disable-next-line no-console
      console.log("[socket] connected with id:", socket.id);
      setStatus("connected");
    };
    const handleDisconnect = () => {
      // eslint-disable-next-line no-console
      console.log("[socket] disconnected");
      setStatus("disconnected");
    };
    const handleReconnect = () => {
      // eslint-disable-next-line no-console
      console.log("[socket] reconnected with id:", socket.id);
      setStatus("connected");
    };
    const handleReconnectAttempt = () => {
      // eslint-disable-next-line no-console
      console.log("[socket] reconnecting...");
      setStatus("reconnecting");
    };
    const handleError = (err?: unknown) => {
      // eslint-disable-next-line no-console
      console.error("[socket] connect_error:", err);
      setStatus("disconnected");
      // On any connect-related error, redirect away.
    };
    const handleMessageError = (error: any) => {
      // Log every server-side message_error so you can see it in DevTools.
      // eslint-disable-next-line no-console
      console.error("[socket] message_error event received:", error);
      // Replace this with real error handling when ready.
      // window.location.replace("https://www.google.com");
    };
    socket.on("connect", handleConnect);
    socket.on("message_error", handleMessageError);

    // TEMP: log all incoming events for debugging.
    const onAnyHandler = (event: string, ...args: any[]) => {
      // eslint-disable-next-line no-console
      console.log("[socket] onAny event:", event, ...args);
    };
    socket.onAny(onAnyHandler);

    socket.on("disconnect", handleDisconnect);
    socket.on("connect_error", handleError);
    // some server-side failures emit a generic "error" event (not "connect_error")
    socket.on("error", handleError);
    socket.on("connect_timeout", handleReconnectAttempt);
    socket.io.on("reconnect", handleReconnect);
    socket.io.on("reconnect_attempt", handleReconnectAttempt);
    socket.io.on("reconnect_error", handleError);
    socket.io.on("reconnect_failed", handleError);

    if (autoConnect) {
      if (!socket.connected) {
        setStatus("connecting");
      }
      socket.connect();
    }

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("connect_error", handleError);
      socket.off("error", handleError);
      socket.off("message_error", handleMessageError);
      // remove onAny debug listener
      socket.offAny(onAnyHandler);

      socket.off("connect_timeout", handleReconnectAttempt);
      socket.io.off("reconnect", handleReconnect);
      socket.io.off("reconnect_attempt", handleReconnectAttempt);
      socket.io.off("reconnect_error", handleError);
      socket.io.off("reconnect_failed", handleError);

      if (socket.connected || socket.active) {
        socket.disconnect();
      }
    };
  }, [socket, autoConnect]);

  const onConnect = useCallback(
    (cb: () => void) => {
      socket.on("connect", cb);
      return () => socket.off("connect", cb);
    },
    [socket],
  );
  const onDisconnect = useCallback(
    (cb: () => void) => {
      socket.on("disconnect", cb);
      return () => socket.off("disconnect", cb);
    },
    [socket],
  );

  const contextValue: SocketServiceContextProps<
    SocketEventMap,
    SocketEventMap,
    SocketEventMap,
    Record<string, unknown>
  > = useMemo(
    () => ({
      socket,
      status,
      isConnected: status === "connected",
      connect,
      disconnect,
      onConnect,
      onDisconnect,
    }),
    [socket, status, connect, disconnect, onConnect, onDisconnect],
  );

  return (
    <SocketServiceContext.Provider value={contextValue as GenericContext}>
      {children}
    </SocketServiceContext.Provider>
  );
};

type GenericContext = SocketServiceContextProps<
  SocketEventMap,
  SocketEventMap,
  SocketEventMap,
  Record<string, unknown>
>;
