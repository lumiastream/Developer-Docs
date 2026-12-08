---
title: Lumia Stream for Home Assistant
sidebar_label: Home Assistant
sidebar_position: 2
description: Add Lumia Stream to Home Assistant as a device, with stream entities, alert and command events, and actions for your automations.
keywords:
  - Lumia Stream Home Assistant
  - HACS
  - Home Assistant streaming automation
---

# Lumia Stream for Home Assistant

The Lumia Stream integration adds Lumia to [Home Assistant](https://www.home-assistant.io) as a device. It works with desktop Lumia and with [Lumia in Docker](/docs/home-server/docker).

This is a different direction from Lumia's built-in Home Assistant connection, which lets Lumia control your Home Assistant lights and devices. This integration lets Home Assistant react to your stream.

## What you get

- **Entities:** a stream mode switch, live status, viewer count and health diagnostics.
- **Events:** an Alert entity and a Command entity to use as automation triggers, plus a `lumia_stream_event` on the event bus.
- **Actions:** `trigger_command`, `trigger_alert`, `set_variable` and `send_chat_message`.

## Install

1. In [HACS](https://hacs.xyz), add `https://github.com/lumiastream/Lumia-HomeAssistant` as a custom repository of type **Integration**.
2. Install **Lumia Stream** and restart Home Assistant.
3. Go to **Settings > Devices & services > Add integration** and choose **Lumia Stream**.
4. Enter the address of the computer or server running Lumia, the port (39231 by default) and your API token.

Your token is in Lumia under **Settings > API & MCP**, and the API must be turned on. In Docker, run `docker exec lumia lumia token`.

## Using events safely

Viewers can cause these events at any hour. Add a condition on stream mode or live status to your automations, and don't connect them to locks, garage doors, alarms or anything else with physical risk.

Lumia keeps no backlog, so events fired while Home Assistant can't reach Lumia are lost, and alerts above 10 per second are dropped.

`trigger_alert` runs the alert in Lumia but doesn't trigger the Alert entity. To test an automation, use a real event, or fire `lumia_stream_event` from **Developer Tools > Events**.

The Alert entity only reports alerts that are turned on in Lumia, and usually only while stream mode is on.

## Security

The connection uses plain HTTP and the token can control your whole Lumia setup. Only use it on a trusted network or over a VPN such as Tailscale.
