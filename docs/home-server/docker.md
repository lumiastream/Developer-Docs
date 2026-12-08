---
title: Run Lumia Stream in Docker
sidebar_label: Docker
sidebar_position: 1
description: Run Lumia Stream headless on a home server, NAS, Unraid or Raspberry Pi with the official Docker image.
keywords:
  - Lumia Stream Docker
  - Lumia Stream headless
  - Unraid
  - Raspberry Pi
  - home server
---

# Run Lumia Stream in Docker

The Docker image runs Lumia Stream with no monitor, on a home server, NAS, Unraid box or Raspberry Pi. You sign in once, and it keeps running your commands, alerts, lights and overlays in the background.

The image is published for `linux/amd64` and `linux/arm64`, so the same command works on Intel and AMD servers and on a 64-bit Raspberry Pi.

## Start it

```bash
docker run -d --name lumia --restart unless-stopped --network host -v /path/to/config:/config ghcr.io/lumiastream/lumia-headless:latest
```

Your settings live in the folder you mount at `/config`, so they survive updates and restarts.

Host networking lets Lumia find lights and devices on your network. If the same machine also runs desktop Lumia, publish different host ports instead, because a container on 39231 or 39222 can take over local apps that expect desktop Lumia.

## Sign in

```bash
docker exec -it lumia lumia login
```

Open the link it prints on your phone or computer and approve the code. Lumia reaches the dashboard by itself.

You can also sign in with email and password over VNC: get the password from `docker logs lumia`, then open `http://<server>:6080/vnc.html`.

## The `lumia` command

Run these with `docker exec lumia lumia <command>`, or from the Unraid container console. Add `--json` for JSON output.

| Command | What it does |
|---|---|
| `lumia status` | Account, API and deck state, overlay connection, connected integrations, uptime and memory |
| `lumia token` | Prints the Developers API token |
| `lumia logs [-f] [-n N]` | Recent dashboard log entries. `-f` keeps following and needs `docker exec -it` |
| `lumia resume` | Takes the account back after another copy of Lumia paused this one |
| `lumia login` | Signs in with a code on another device |
| `lumia logout` | Signs out |

`GET /api/status` and `GET /api/logs?limit=N` return the same data over the [REST API](/docs/rest/quickstart) with your token.

## One account, one active Lumia

Whichever Lumia started last on your account is the active one. The others pause until you resume them. Opening desktop Lumia pauses the container, so run `lumia resume` afterwards if you want the container to take over again.

[Control Room](https://lumiastream.com/dashboard/controlroom) works with the container from any browser, for commands, chat and events.

To react to your stream in your smart home, add the [Home Assistant integration](/docs/home-server/home-assistant).

## Settings

| Variable | Default | Purpose |
|---|---|---|
| `VNC_PASSWORD` | Generated once, shown in the logs | VNC password, 8 characters maximum |
| `VNC_DISABLED` | `0` | `1` turns VNC off |
| `VNC_PORT` | `6080` | noVNC port |
| `LUMIA_RESOLUTION` | `1280x800` | Virtual screen size |
| `PUID`, `PGID` | `99`, `100` | User and group that own `/config` |
| `TZ` | UTC | Timezone, such as `America/Chicago` |
| `LUMIA_API_TOKEN` | Generated once, shown in the logs | Developers API token. Letters, numbers and underscores only |
| `LUMIA_API_DISABLED` | `0` | `1` turns the Developers API off |
| `LUMIA_DECK_OPEN` | `0` | `1` lets deck clients connect without the token. Trusted networks only |
| `LUMIA_OSC_ENABLED` | `0` | `1` turns on OSC on UDP 7984, which has no authentication. Trusted networks only |
| `LUMIA_LOG_LEVEL` | `info` | What goes to `docker logs`: `off`, `error`, `warn` or `info` |

Keep ports 6080, 39222 and 39231 off the public internet.

The deck socket on 39222 needs the API token, as `?token=` in the URL or an `Authorization: Bearer` header. The Stream Deck plugin can't send a token yet, so it needs `LUMIA_DECK_OPEN=1`.

Once you're set up you can turn VNC off to save memory with `docker exec lumia lumia-vnc off`, and back on with `lumia-vnc on`.

## What works differently

- **Sound:** the container has no speakers, so sounds and TTS play in your overlays. Keep an overlay open, for example as an OBS browser source.
- **Turned off:** the HUD, tray, auto-updater, Bluetooth plugins, voice commands, Fuze and system TTS.
- **Hidden:** Razer, SteelSeries, Corsair and Logitech, because they need their desktop app on the same computer.
- **Sign-in integrations:** there's no browser in the container, so connect integrations that need a browser sign-in in desktop Lumia and let settings sync bring them over.

[HUD Companion](https://lumiastream.com/downloads/hud-companion) on another computer can fill most of these gaps: it shows your HUD, speaks system TTS, plays Lumia sounds, runs hotkeys and listens for voice commands. In Companion, open "Connect to Lumia", enter the server's address and the token from `lumia token`, and turn on what you want.

## Updating

```bash
docker pull ghcr.io/lumiastream/lumia-headless:latest
```

```bash
docker rm -f lumia
```

Then run the `docker run` command again. Your settings stay in the `/config` folder.
