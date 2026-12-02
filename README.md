# Meetly

A Google Meet-style video meeting app: camera, microphone, screen sharing, chat, participant list and shareable invite links.

## Run locally

```bash
npm install
npm start
```

Open http://localhost:3000. Camera and mic work on `localhost` without HTTPS. For friends on the same Wi-Fi, use your computer's LAN IP, but note that browsers only allow camera on HTTPS or localhost — deploy publicly to share links safely.

## Deploy publicly

Render (free tier):

1. Push this folder to a GitHub repository.
2. In Render, create a new **Web Service** and connect that repository (the included `render.yaml` fills in the settings automatically).
3. Leave build command `npm install` and start command `npm start`. The server reads `PORT` from the environment.
4. Open the HTTPS URL Render gives you, create a meeting, then press **Invite → Copy** and send the link.

Railway also works: create a service from the repository, then set the start command to `npm start`.

## Better connection reliability (recommended)

Google's free STUN servers are configured by default and work for most networks. Some restrictive networks need a TURN relay. Add these environment variables on your host if you have a TURN provider:

```
TURN_URL=turn:your-host.example.com:3478?transport=udp
TURN_USERNAME=your-user
TURN_CREDENTIAL=your-password
```

`TURN_URL` can be a comma-separated list and supports `turns:` for TLS. The browser receives this config from `/api/config`.

## Notes

- Up to 8 people per room by default (mesh WebRTC). Set `MAX_PARTICIPANTS` to change it (2–12).
- No accounts or database: rooms exist only while people are connected, and clearing the browser closes the call.
- Use headphones to avoid echo. Echo cancellation, noise suppression and automatic gain control are enabled by default.
