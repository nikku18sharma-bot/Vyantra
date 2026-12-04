# VYNTRA main website (live snapshot)

Static files served at https://vyntra-7xx.pages.dev/ as captured on 2026-12-01 (IST). Private repository.

Coverage: every file reachable from the live hub and its linked pages, plus the file names in the 2026-11-06 canonical bundle; only responses that were real files were kept (hub catch-all responses were excluded). See MANIFEST.sha256 for the exact set and hashes (taken from the live responses).
Not included: unreleased Cricket/Driving trial builds (QA/Surge), build tooling, hosting configuration (Cloudflare Pages settings), any server-side code, and any file that the live site does not serve.
Known gaps: /og.jpg and /tn.html, /bd.html are referenced but not served live (the site returns the hub page for them). External dependencies loaded at runtime: cdn.jsdelivr.net (MediaPipe tasks-vision), storage.googleapis.com (MediaPipe models), unpkg.com (PeerJS), openrelay.metered.ca (public TURN).
Update rule: change this repo together with each approved main-site release, not with unreleased trials.
