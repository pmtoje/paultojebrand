# Perspectives

Each `.md` file here (except this README) becomes an entry at `/perspectives/<filename>`.

## Frontmatter

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Exact original title |
| `date` | yes | `YYYY-MM-DD`, original publication date |
| `updated` | no | `YYYY-MM-DD`, shown as "Updated …" |
| `category` | yes | `banking-and-fintech`, `credit-and-capital`, `product-strategy`, `financial-inclusion`, `leadership`, `entrepreneurship`, `technology-and-society` |
| `kind` | yes | `essay`, `linkedin`, `x-thread`, `medium`, `research-note`, `reflection`, `analysis` |
| `summary` | yes | One sentence. Only describe what the piece actually says. |
| `canonicalPlatform`, `canonicalUrl` | for pieces first published elsewhere | The page then links to the original and canonicalises to it |
| `tags` | no | List |
| `featured` | no | `true` puts it in the lead slot |
| `citations` | no | List of `{ label, url }` sources |
| `state` | yes | `draft`, `review`, `scheduled` or `published` |
| `publishAt` | for `scheduled` | `YYYY-MM-DD`. Goes live on the first build on or after this date. |

## Workflow

`draft` → `review` → `scheduled` or `published`. Production builds show only `published` pieces and `scheduled` pieces whose date has passed. Preview builds show everything, labelled with its state.

**Nothing drafted by an AI assistant moves past `review` without Paul's sign-off.**

LinkedIn posts and X threads: paste the text Paul wrote (it's his own words), set `kind`, and set `canonicalPlatform`/`canonicalUrl` to the original post. Don't paste other people's content.
