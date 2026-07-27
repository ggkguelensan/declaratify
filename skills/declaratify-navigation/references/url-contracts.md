# URL contracts

## URL as interface

Treat every supported URL as a public interface. A user, browser, crawler,
bookmark, notification, or external system may enter it without prior
in-memory state.

A good route contract is:

- directly enterable and reload-safe;
- serializable and stable enough to bookmark or share;
- explicit about defaults and invalid input;
- canonical, so equivalent states do not produce uncontrolled URL variants;
- compatible with back/forward navigation.

## State placement

| Location | Use for | Avoid |
| --- | --- | --- |
| Path | Resource or page identity and hierarchy | Optional presentation toggles |
| Search | Shareable view state such as filters, sorting, page, tab, or mode | Secrets, large payloads, high-frequency transient state |
| Hash | In-document location or a deliberate client-only convention | Domain identity already represented by the path |
| History state | Ephemeral state tied to one history entry | Anything required after reload, sharing, or direct entry |
| Memory/UI state | Local interaction that should not affect navigation identity | State users expect a URL to preserve |

## Parsing and canonicalization

Path and search values are untrusted strings until parsed. Route parsing belongs
to `declaratify-schema`; navigation owns how parsed values affect matching and
transitions.

Specify:

- input and output types;
- missing-value defaults;
- malformed-value behavior;
- unknown key policy;
- canonical serialization and ordering where stability matters;
- whether a fallback keeps the URL or redirects to a canonical URL.

Do not silently make malformed input look valid if the distinction affects
resource identity, permissions, or user expectations.
