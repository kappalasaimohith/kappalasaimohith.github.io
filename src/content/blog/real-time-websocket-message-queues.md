---
title: Real-Time Messaging & Offline Queuing with WebSockets
slug: real-time-websocket-message-queues
date: 2025-11-08
category: Full-Stack Engineering
tags:
  - WebSocket
  - Node.js
  - Express
  - Supabase
summary: Notes from engineering direct and group messaging, live presence tracking, and offline delivery queues in Chat App.
featured: false
coverPattern: orbit
projectRef: Chat App
---

## Why Delivery Guarantees Matter in Real-Time Chat

Opening a WebSocket connection makes instant message broadcast straightforward when every participant is online—but real networks drop, tabs background, and users go offline mid-conversation.

In **Chat App**, combining Node.js, Express, WebSockets, and Supabase enabled both direct and group chats with user status tracking and queued delivery for offline recipients.

## Presence Tracking & Offline Queuing

When a client authenticates and upgrades to a WebSocket session, the server registers their active socket against their user ID and broadcasts presence updates.

```ts
interface OutboundMessage {
  chatId: string;
  senderId: string;
  recipientId: string;
  body: string;
}

export async function routeMessage(
  msg: OutboundMessage,
  activeSockets: Map<string, { send: (data: string) => void }>,
  enqueueOffline: (m: OutboundMessage) => Promise<void>,
) {
  const socket = activeSockets.get(msg.recipientId);
  if (socket) {
    socket.send(JSON.stringify({ type: "MESSAGE", payload: msg }));
    return;
  }
  await enqueueOffline(msg);
}
```

## Synchronizing on Reconnect

As soon as an offline user reconnects, queued messages are flushed in chronological order before switching back to live WebSocket streaming—keeping group threads and direct conversations consistent across React and Tailwind CSS clients.
