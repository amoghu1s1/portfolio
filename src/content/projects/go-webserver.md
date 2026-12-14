---
name: Go Webserver
description: Small Go HTTP server built to learn net/http and deployment.
stack: Go · net/http
tags: [go, http, server]
status: active
featured: true
order: 2
repo: https://github.com/amoghu1s1/go-webserver
---

A small HTTP server written in Go, built to learn `net/http` properly:
routing, handlers, middleware-shaped thinking, and to learn what "deploying
it" actually involves beyond running it on localhost.

It is intentionally plain: standard library first, no framework magic to hide
behind. The point was never the server itself. The point was understanding
every layer between a request arriving and a response leaving, well enough to
explain it without hand-waving.
