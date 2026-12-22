# Does the screen communicate the product?

Run this check before choosing a direction and again on the rendered result. The agent performs the visual assessment. Keep it local. Never send project screenshots or private briefs to catalog tools.

## Before choosing references

- State who is here, what they came to do, and the attitude that helps them do it. Translate tone into visible decisions about imagery, type, hierarchy, wording and controls. Identify the closest product someone could mistake this for.
- Decide which cues must be visible **on this surface** to distinguish the task from that alternative. Ground them in the brief and relevant real products. A rental search, a vehicle detail and a booking confirmation each have different jobs. For a component, consider its context.
- Ask what the customer needs to see to make the decision. For food ordering, list each dish or drink on the selection screen and the chosen item on its detail screen. Require an appetizing photo of each as served. Check that the preparation, contents and portion are clear at the displayed size. Keep this requirement separate from permission to use a cartoon brand. An illustrated storefront may identify the restaurant while leaving the food unseen.
- Default to the visual language of the category and the established brand. Keep the product distinctive through relevant content and craft. Only use a dominant themed treatment such as cartoon, pixel art or an arcade interface when deliberately requested for this surface or explicitly established by its approved identity. Record the supporting words or decision. “Surprise me”, a profile name, an available asset, an analogous reference or choosing a single component supplies no such direction. Distinguish a supporting illustration or mascot from a theme applied to the entire product.
- When no direction was specified, proceed with the category default. When sources disagree, prefer the current explicit brief. Respect negative instructions and the requested scope. A user asking to avoid cartoon has not asked for cartoon.
- Inspect candidates with these criteria. A reference can inform one interaction without supplying the art direction. If all candidates lead to the wrong reading, search for the task or use the product's own conventions. Never silently adopt an unrelated aesthetic to fill a gap.

## At the first render and before handoff

Check [UI icons](icons.md) against their actual source and inspect the rendered states. Report an incompatible family as a revision and missing source evidence as unverified.

1. Inspect the actual first viewport at target size, then the decisive step of the flow. Hide the app name, filename, brief and explanatory caption from the first read where possible. Leave real controls and product copy in view. Record the apparent category, what the user would do next and the feeling conveyed. Cite visible details. Do not present this as an independent user study.
2. Compare that reading with the original intent. Check each required cue against visible evidence. A generic toolbar or a label added to explain a confusing design is weak evidence. Check whether the imagery and dominant interaction suggest the competing product. Test the action separately. A working flow alone cannot establish visual fit.
3. Check the dominant treatment against its authorization separately. An explicitly requested cartoon rental app can pass the style check and still fail if the primary action reads as picking a racer.
4. Report **pass** only if the category, action, tone, required cues and product photos are clear and the treatment is supported. **Revise** for any mismatch, including missing or misleading sales imagery. Identify the misleading element, explain the likely interpretation and make the smallest in-scope correction, then render and check again. In read-only work recommend the correction without edits. **Unverified** if the render or essential evidence is missing or stale. Never infer success from metadata, code, the brief or a previous version.

Use a short finding in the user's language. Include evidence and the unresolved issue or correction. If a local automation workflow uses `uimami check-fit`, supply these observations in its review file. The CLI checks evidence and screenshot identity. Do the visual read even when the CLI is unavailable. Keep research-only work read-only.

## Example

A dark skyline, pixel cars and “Night fleet” can suggest a racing garage even with a daily rate. For a conventional rental, prioritize pickup location, dates or rental period, comparable vehicles, price and the action to check availability. Use representative vehicle imagery. If the user asks for pixel art, keep the artwork and make the rental decisions equally clear. A playful mascot next to an Italian exercise can reinforce language practice without turning it into a different product.

## Local review records

For a surface with UI icons, set `intent.uiIconFamily` to the chosen family (`Hugeicons`, `Solar` or `IconPark`). Record the actual source under `observed.uiIcons`, for example `{"family":"Solar","evidence":"The tab bar imports both states from the local Solar SVG set."}`. List all families together in the family string if mixed so the review fails. Leave the observation absent if the source cannot be verified. Omit both fields only for a surface without UI icons.

Always set `intent.productPhotos` to the list of items that require photos on this surface. Use `[]` where no photos are required, such as a pickup receipt. For every required item, record its actual depiction in `observed.productPhotos` under the exact item name. Include `kind` (`photo`, `icon`, `illustration` or `none`) and visible `evidence`. For a photo, set `representative` to a boolean based on inspection. For example, `{"Cheese arepa":{"kind":"photo","representative":true,"evidence":"The toasted corn crust, cut edge and fresh cheese filling are visible on the plate."}}`. A photo of a different dish or just the shop fails. Missing observations require inspection.

If the project uses the CLI gate, keep one record per surface. Set intent from the brief before designing. After inspection record the actual reading and a separate match decision for each axis. Key each item in `visible` by its corresponding cue. Omit missing cues. Set `observed.theme` to the dominant special treatment, or null for a category-led design. Only set `intent.theme` when there is explicit direction, with the same canonical name and evidence such as `{"name":"cartoon","source":"user_request","evidence":"Use a cartoon style throughout the rental app"}`. For a documented, approved identity use `approved_identity` with its specific decision. Never invent a quote or promote a suggestion to an approval.

Example of a review requiring revision, with placeholder image digest. Use the SHA-256 of the exact inspected file in a real review. Keep the record next to the image or use a relative image path.

```json
{
  "image": "home.png",
  "sha256": "<SHA-256 of inspected image>",
  "intent": {
    "audience": "Travelers",
    "category": "Car rental",
    "task": "Find availability",
    "tone": "Dependable",
    "productPhotos": [],
    "cues": ["pickup", "period", "rate"]
  },
  "observed": {
    "category": "Racing garage",
    "task": "Pick a car",
    "tone": "Arcade competition",
    "matches": { "category": false, "task": false, "tone": false },
    "theme": "pixel-art",
    "visible": { "rate": "$92/day" }
  }
}
```

Run `uimami check-fit review.json` when supported. Missing or changed captures require a new inspection. Never refresh a digest just to pass the check. The reviewer is responsible for the accuracy of the observations and the source of the style request.
