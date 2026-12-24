---
title: Sketch.io
kind: Collaborative Whiteboard
year: '2025'
summary: A low-latency collaborative whiteboard synchronizing drawing strokes, cursor coordinates, and active room states across clients in real-time.
role: Full-Stack Engineer
stack:
  - Node.js
  - Express
  - React
  - WebSockets
  - HTML5 Canvas
image: /projects/sketch-io.png
githubUrl: https://github.com/hitendra-3/Sketch.io
status: published
order: 2
---

## Phase 1: Real-time Drawing Sync

Sketch.io is a collaborative canvas designed for real-time stroke and cursor synchronization with a latency threshold of sub-50ms.

## Phase 2: WebSocket Gateway

The system is built on a Node.js and Express backend, routing updates through WebSockets. To support drawing across different client screens, it normalizes coordinates and interpolates lines for smooth paths.

## Phase 3: Presence & Storage Cache

The layout runs on Redis for active user presence and express pub/sub coordination, coupled with PostgreSQL for persistent room state backup, ensuring safe room recovery on reconnect.
