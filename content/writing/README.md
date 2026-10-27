# Writing

Each `.md` file in this folder (except this README) becomes an entry at `/writing/<filename>`.

Frontmatter fields:

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Exact original title |
| `date` | yes | `YYYY-MM-DD`, original publication date |
| `category` | yes | One of `innovation-and-development`, `institutions-and-organisations`, `financial-inclusion`, `technology-and-systems` |
| `summary` | yes | One sentence. Only describe what the piece actually says. |
| `canonicalPlatform`, `canonicalUrl` | for pieces first published elsewhere | Shows "Originally published on …" and sets the canonical URL to the original |
| `tags` | yes | List |
| `approval` | yes | `approved` or `pending` (hidden in production) |

Write the article body in Markdown below the frontmatter. Leave the body empty for link-only entries; don't paste full third-party articles without permission.
