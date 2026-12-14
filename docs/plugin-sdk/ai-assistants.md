---
sidebar_position: 6
title: AI Assistants
description: Use AI coding assistants to plan, build, and validate Lumia Stream plugins.
---

# AI Assistants

The Lumia Plugin SDK ships instructions for the AI coding tools you already use, so they know the manifest schema, the capability contracts, and the example plugins.

:::note
OpenAI retired custom GPTs on December 11, 2026, so the Lumia Plugin GPT is no longer available. Use the skills below with your AI coding tool instead.
:::

## Install the skills

From your plugin folder, install every supported skill at once (Claude, Copilot, Gemini, Cursor, and Codex):

```bash
npx lumia-plugin skills --target .
```

Or install just one:

```bash
npx lumia-plugin skills claude --target .
npx lumia-plugin skills copilot --target .
npx lumia-plugin skills gemini --target .
npx lumia-plugin skills cursor --target .
npx lumia-plugin skills codex
```

Run the same command again to update to the latest skill files.

## What they help with

- Brainstorm plugin ideas and requirements.
- Design `manifest.json` files that match the SDK schema.
- Generate JavaScript or TypeScript plugin code with the hooks each capability needs.
- Validate your plugin structure and catch common pitfalls.

## Tips

- Start with a short description of your plugin idea and the platform or API it talks to.
- Include real API responses or sample payloads when you have them.
- Ask for both a minimal version and a production-ready version.
- Validate your finished plugin with `npx lumia-plugin validate`.
- For on-screen visuals, use the **AI Assistant** button in the custom overlay editor.
