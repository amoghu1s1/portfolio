---
name: Whisper Windows Transcriber
description: "Zero-config, drag-and-drop local GPU transcription (whisper.cpp) for Windows. No Python or PyTorch required."
stack: whisper.cpp · Batchfile
tags: [windows, transcription, whisper.cpp]
status: active
featured: true
order: 1
repo: https://github.com/amoghu1s1/whisper-windows-transcriber
---

Drop an audio or video file on it; get a transcript back. That is the whole
interaction, and it is deliberately the whole interaction. The transcriber
wraps whisper.cpp so transcription runs locally on your GPU: no Python
environment to babysit, no PyTorch install, no cloud upload of anything you
said out loud.

It exists because the alternatives kept failing the "just works on a fresh
Windows machine" test. What remains is a small, boring batch-driven tool that
does one job well: local, private, drag-and-drop speech-to-text.
