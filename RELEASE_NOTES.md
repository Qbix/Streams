# Streams release notes

## Changes made for the Calendars app (December 2026)

These changes sit on top of upstream commit `9ea2bcf`.

### Added

- `Streams/types/{type}/messages/{messageType}/notifyReadLevel` lowers the read level that a person needs on a stream to be notified of one type of message (`Streams.Stream.prototype.notify`). A category whose participants must not be listed can tell its followers of new relations without being readable at level 35. The Calendars plugin sets it to `relations` for `Streams/relatedTo` on `Streams/category`.
- A delivery rule that is an empty list (for example `Streams/rules/deliver/digest` as `[]`) delivers nowhere. `Streams.Message.prototype.deliver` used to report "no destinations" for it. The message stays in the stream, and a summary that something else sends later can read it from there.

### Changed

- `Streams.Message.post` in node runs its work in one better-sqlite3 transaction when the Streams connection is SQLite, because the multi-statement query it sends to MySQL does not run there.

### Fixed

- Delivering a notification to a platform (`Streams.Message.prototype.deliver` with a destination such as `telegram`) never worked. The call was `_platform(p2.fill(d))` for a function that takes `(d, callback)`; the lookup of the person's `Users_ExternalFrom` row used `.WHERE`, which does not exist (it is `.where`); a person with no row, or an app with no bot on the platform, raised an error instead of moving on to the next destination; and the result of `pushNotification` was ignored, so a message that the platform refused counted as delivered. A destination now counts as reached only when the platform accepted the message, and a refusal is logged and passes to the next destination, so a person who blocked the bot is told by email.
- The pipe that waits for the stream, the participant and the subscription of a notification is started with `.run()`, because with a synchronous database adapter (SQLite) all three are filled before it is returned.
