# Uimami in your project

Run this from the project root. Select your agent and project scope, review changes before confirming, then restart the client.

```sh
npx skills@latest add oscarmiranda90/uimami-skill --skill uimami --copy
```

| Client | Project folder | Connect | Start |
| --- | --- | --- | --- |
| Codex | `.agents/skills/` | Run `codex mcp add uimami --url https://mcp.uimami.com/mcp` then `codex mcp login uimami` if prompted to authenticate | `$uimami freshstart A recipe app for students` |
| Claude Code | `.claude/skills/` | Run `claude mcp add --transport http uimami https://mcp.uimami.com/mcp`, open `/mcp`, choose uimami and authenticate | `/uimami freshstart A recipe app for students` |
| Cursor | `.agents/skills/` | Merge the server entry below into `.cursor/mcp.json` and connect in MCP settings | Ask “Use Uimami Fresh Start for a recipe app” |
| Antigravity | `.agents/skills/` | Add a remote HTTP server named uimami with the endpoint below in MCP settings. Use an OAuth-capable client if your version lacks interactive login. | Ask “Use Uimami Fresh Start for a recipe app” |

```json
{ "mcpServers": { "uimami": { "url": "https://mcp.uimami.com/mcp" } } }
```

## Connect your account

The [free UIMAMI Alpha](https://uimami.com/en/pricing) includes 100 successful MCP library calls per month, up to 25 per day. No card or invitation required. Free accounts can search the full current screen catalogue and open 20 distinct full screens daily, up to 100 monthly across web and MCP. [Connect Claude Code, Codex or Cursor](https://uimami.com/en/docs/mcp). Open the browser from your MCP client, enter your email, confirm the link, and approve the named client. If you opened the link on another device, enter the transfer code in the original browser. Existing accounts use their email. Keep credentials out of the project and chat.

Free accounts also have 120 additional screen previews per day. Members and promotional trials share 1,500 successful calls per UTC calendar month across agents. Check daily_remaining, view balances, resets_at and trial_ends_at when relevant. Asset calls use credits without consuming screen views.

Check the connection by asking the agent to use Uimami `get_credits`. This check is free. See your [history](https://uimami.com/account) for usage and returned screens. If the tool is missing, check the server URL and restart the client. For an expired session, reconnect from the client. If a command is unavailable, check the skill folder or mention Uimami and the task directly.

## Choose a task

| Goal | Codex | Claude Code |
| --- | --- | --- |
| Decide a direction for a new product | `$uimami freshstart` | `/uimami freshstart` |
| Improve a specific existing interface | `$uimami enhance` | `/uimami enhance` |
| Get a critique without file changes | `$uimami roast` | `/uimami roast` |
| Adapt a selected reference | `$uimami Adapt um_4109e342 to my Home screen. Keep my palette.` | `/uimami Adapt um_4109e342 to my Home screen. Keep my palette.` |

For other clients, mention Uimami Fresh Start, Enhance or Roast in a normal message. If asked only for ideas, the skill stays read-only. You can mix decisions, for example “Use the hierarchy from A, search from B and the ingredient rows from C.” Include the feature and platform if the project does not already identify them.

## UI icons

Choose one of [Hugeicons, Solar or IconPark](references/icons.md) for the controls on each surface. This applies to every profile and command, including Expo projects. Lucide and Expo icons are excluded.

## Design profiles and credits

[Choose or reuse a profile](references/design-profiles.md) for each surface. For example, “Use Editorial for recipe details, keep the search screen in Producto and use compact spacing on both.” Fresh Start combines the recommendation with reference selection. A clear brief skips that question. Accepted decisions stay in the project, usually in `.agents/design-profile.md`. Enhance preserves the direction. Roast only critiques it.

The Uimami skill includes the following readings. Full installations are optional for their additional specialists and executable checks. The third-party materials retain their own licenses.

- Interaction design by **Emil Kowalski**. [emil-design-eng](https://github.com/emilkowalski/skills/blob/8191efe18fc813cc77854c0b7dc10960d18130fa/skills/emil-design-eng/SKILL.md) is included [unchanged under a reference filename](references/sources/emil-design-eng.md). [MIT](references/sources/emil-license.md).
- Product hierarchy by **Paul Bakaus**. [Impeccable](https://github.com/pbakaus/impeccable) mode excerpts selected and regrouped by Uimami. [Apache 2.0](references/sources/impeccable-license.md) and [notices](references/sources/impeccable-notice.md).
- Composition by **Leonxlnx**. [TasteSkill](https://github.com/Leonxlnx/taste-skill) layout examples selected and annotated by Uimami. [MIT](references/sources/taste-license.md).
