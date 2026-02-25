import { useCallback } from "react";
import { useMutation, type UseMutationOptions } from "@tanstack/react-query";

import type { SocketEventMap, SocketRequestOptions } from "../types";
import { useSocketServiceContext } from "../providers";

export type UseSocketRequestOptions<
  TResponse,
  TPayload = void,
  EmitEvents extends SocketEventMap = SocketEventMap,
> = {
  event: keyof EmitEvents & string;
  /**
   * Optional parser executed when the acknowledgement callback fires.
   * Can throw to signal an error.
   */
  parseAck?: (...args: unknown[]) => TResponse;
} & SocketRequestOptions<TResponse> &
  Pick<
    UseMutationOptions<TResponse, unknown, TPayload>,
    "mutationKey" | "meta" | "retry" | "retryDelay" | "throwOnError"
  >;

const buildEmitArgs = <TPayload>(payload: TPayload): unknown[] => {
  if (payload === undefined || payload === null) {
    return [];
  }

  if (Array.isArray(payload)) {
    return payload;
  }

  return [payload];
};

const defaultAckParser = <TResponse>(...args: unknown[]): TResponse =>
  args[0] as TResponse;

export const useSocketRequest = <
  TResponse,
  TPayload = void,
  EmitEvents extends SocketEventMap = SocketEventMap,
>(
  options: UseSocketRequestOptions<TResponse, TPayload, EmitEvents>
) => {
  const {
    event,
    parseAck = defaultAckParser<TResponse>,
    ackTimeout = 10_000,
    autoConnect = true,
    throwOnDisconnect = false,
    onSuccess,
    onError,
    ...mutationOptions
  } = options;

  const { socket, connect } = useSocketServiceContext<
    SocketEventMap,
    EmitEvents,
    SocketEventMap,
    Record<string, unknown>
  >();

  const mutationFn = useCallback(
    async (payload: TPayload) =>
      new Promise<TResponse>((resolve, reject) => {
        const emitArgs = buildEmitArgs(payload);

        if (!socket.connected) {
          if (throwOnDisconnect) {
            reject(
              new Error(`Socket disconnected while emitting event "${event}"`)
            );
            return;
          }

          if (autoConnect && !socket.active) {
            connect();
          }
        }

        let timeoutId: ReturnType<typeof setTimeout> | undefined;

        const clearPending = () => {
          if (timeoutId) {
            clearTimeout(timeoutId);
          }
        };

        const ackHandler = (...ackArgs: unknown[]) => {
          clearPending();
          try {
            const parsed = parseAck(...ackArgs);
            resolve(parsed);
          } catch (ackError) {
            reject(ackError);
          }
        };

        const emitWithAck = () => {
          try {
            if (ackTimeout > 0) {
              timeoutId = setTimeout(() => {
                reject(
                  new Error(
                    `Socket request "${event}" timed out after ${ackTimeout}ms`
                  )
                );
              }, ackTimeout);
            }

            socket.emit(event, ...emitArgs, ackHandler);
          } catch (emitError) {
            clearPending();
            reject(emitError);
          }
        };

        if (socket.connected) {
          emitWithAck();
        } else if (!autoConnect) {
          reject(
            new Error(
              `Socket disconnected and autoConnect is disabled for event "${event}"`
            )
          );
        } else {
          const waitForConnect = () => {
            socket.off("connect", waitForConnect as (...args: any[]) => void);
            emitWithAck();
          };

          socket.on("connect", waitForConnect as (...args: any[]) => void);

          if (!socket.active) {
            connect();
          }

          if (ackTimeout > 0) {
            timeoutId = setTimeout(() => {
              socket.off("connect", waitForConnect as (...args: any[]) => void);
              reject(
                new Error(
                  `Socket request "${event}" timed out after ${ackTimeout}ms`
                )
              );
            }, ackTimeout);
          }
        }
      }),
    [
      socket,
      event,
      parseAck,
      ackTimeout,
      autoConnect,
      throwOnDisconnect,
      connect,
    ]
  );

  return useMutation<TResponse, unknown, TPayload>({
    mutationFn,
    onSuccess,
    onError,
    ...mutationOptions,
  });
};
