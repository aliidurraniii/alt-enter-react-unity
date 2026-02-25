import type { SocketStatus } from './socket';

export type SocketHookOptions<TData> = {
  onSuccess?: (data: TData) => void;
  onError?: (error: unknown) => void;
};

export type SocketListenerOptions = {
  enabled?: boolean;
  once?: boolean;
};

export type SocketRequestOptions<TData> = SocketHookOptions<TData> & {
  /**
   * Milliseconds to wait before rejecting the request promise when no acknowledgement is received.
   * Defaults to 10000ms.
   */
  ackTimeout?: number;
  /**
   * When true (default), the request will attempt to connect the socket automatically before emitting.
   */
  autoConnect?: boolean;
  /**
   * When true, the request throws immediately if the socket is disconnected.
   * Defaults to false (auto-connect or wait for reconnection based on `autoConnect` flag).
   */
  throwOnDisconnect?: boolean;
};

export type SocketConnectionState = {
  status: SocketStatus;
  isConnected: boolean;
  connect: () => void;
  disconnect: () => void;
};

