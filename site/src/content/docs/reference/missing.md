---
title: What's missing
description: The parts of Discord's API the kit doesn't cover yet.
---

At 0.7.0 the kit's tests reach 197 of the 213 REST routes a bot can call, and 66 of the 79 gateway events. If your bot calls a route the kit doesn't model, the test fails and names the route.

Only calls a test makes through discord.js count. A route the kit answers but no test calls is listed here as missing. Another 15 routes need a user or OAuth2 token, which a bot doesn't have, so they're left out of the 213.

## By area

- **Paid apps.** The entitlement and subscription events. The routes are covered.
- **Server integrations** such as Twitch and YouTube: their events.
- **Lists Discord fills in.** Sticker packs. The kit would have to make up their contents.
- **App identities.** Application identities and activity instances.
- **Also:** group DM members, message search, invite target users, GitHub- and Slack-compatible webhooks, the soundboard sounds update event, `CHANNEL_INFO` and `RATE_LIMITED`.
- discord.js partials.

## Every route and event

Each `:` stands for an id or a token.

### REST routes (16)

- `DELETE /channels/:/recipients/:`
- `GET /applications/:/activity-instances/:`
- `GET /applications/:/application-identities/:/:`
- `GET /applications/:/users/:/identities/:/profile`
- `GET /guilds/:/messages/search`
- `GET /invites/:/target-users`
- `GET /invites/:/target-users/job-status`
- `GET /sticker-packs`
- `GET /sticker-packs/:`
- `GET /users/:/application-identities/:`
- `PATCH /applications/:/users/:/identities/:/profile`
- `POST /users/:/application-identities/:/:/:/delete`
- `POST /webhooks/:/:/github`
- `POST /webhooks/:/:/slack`
- `PUT /channels/:/recipients/:`
- `PUT /invites/:/target-users`

### Gateway events (13)

- `CHANNEL_INFO`
- `ENTITLEMENT_CREATE`
- `ENTITLEMENT_DELETE`
- `ENTITLEMENT_UPDATE`
- `GUILD_INTEGRATIONS_UPDATE`
- `GUILD_SOUNDBOARD_SOUNDS_UPDATE`
- `INTEGRATION_CREATE`
- `INTEGRATION_DELETE`
- `INTEGRATION_UPDATE`
- `RATE_LIMITED`
- `SUBSCRIPTION_CREATE`
- `SUBSCRIPTION_DELETE`
- `SUBSCRIPTION_UPDATE`
