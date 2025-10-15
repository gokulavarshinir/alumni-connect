import { io } from 'socket.io-client';

let socket;

export function getSocket() {
  if (!socket) {
    // Connect via Vite dev proxy to backend Socket.IO
    socket = io('/', { path: '/socket.io', transports: ['websocket'], withCredentials: true });
  }
  return socket;
}

export function on(event, handler) {
  getSocket().on(event, handler);
}

export function emit(event, payload) {
  getSocket().emit(event, payload);
}
