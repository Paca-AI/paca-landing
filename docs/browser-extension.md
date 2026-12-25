---
title: Paca browser extension for page comments
nav: Browser extension
description: Comment on elements of a running app preview and turn each comment into a Paca task with its console errors and failed requests attached.
updated: 2026-12-25
---

The browser extension lets you comment on an element of a running [environment](/docs/environments/) preview, then turn the comment into a task. Console errors and failed requests are captured with it.

## Install

The extension is not on the Chrome Web Store. Each release ships it as a zip.

1. Download [paca-extension.zip](https://github.com/Paca-AI/paca/releases/latest/download/paca-extension.zip) and unzip it.
2. Open `chrome://extensions`, turn on **Developer mode** and choose **Load unpacked**, then pick the `paca-extension` folder.
3. Sign in to Paca in a normal tab.

Open a forwarded preview and the toolbar appears. There is nothing else to configure and the extension never reads your sign-in token.

## When the toolbar does not appear

The preview must be on the same host name as Paca, on a different port. Set `PORT_FORWARD_HOST` to the host name your Paca app uses.

## Why it asks for access to all sites

A self-hosted Paca can be at any address, so the extension requests access to all sites. It stays inactive unless it finds the cookie your Paca instance sets.

## Update

Download the new zip over the same folder and click reload on the extension's card.
