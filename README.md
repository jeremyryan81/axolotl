# Axolotl

A modern, frontend-focused full-stack project built to demonstrate best practices in
Vue 3, Docker, and lightweight API design using JavaScript.

## Goals

- Frontend-first architecture
- Modern Vue 3 + Vite workflow with JavaScript
- Minimal but real backend
- Clear Docker proficiency
- Clean separation of concerns

## Tech Stack

**Frontend**
- Vue 3 (JavaScript)
- Vite

**Backend**
- Node.js
- Express

**Infrastructure**
- Docker
- Docker Compose
- Multi-stage builds

## Architecture

- Frontend and backend are separate services
- Docker Compose provides local environment parity
- Backend exposes a simple JSON API
- Frontend consumes API via Docker networking