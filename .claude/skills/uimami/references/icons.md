# UI icons

Choose one family per surface for controls, navigation and status indicators. Reuse the existing family when it is approved and covers the task. Otherwise compare the required glyphs at their actual size and pick the best fit.

| Family | When to try it |
| --- | --- |
| Hugeicons | Dense toolbars, forms and lists that need clear outlines at small sizes. |
| Solar | Rounded controls or tabs where a filled or duotone state helps distinguish selection. |
| IconPark | Expressive categories or tools where layered shapes and controlled color carry meaning. |

These are starting points. Check coverage, weight, contrast and recognition in the target product. Keep stroke, optical size and state changes consistent. Preserve accessible labels and check selected and disabled states without relying on color alone.

- Never use Lucide, Expo icons (`@expo/vector-icons`, `expo-symbols`), or another family, even via a wrapper, copied SVG, template, native default or fallback. Expo itself remains a valid runtime.
- Inspect the actual imports, wrappers and asset sources. A screenshot alone cannot establish provenance. Catalog art, reference HTML and specialist examples can inform the design without dictating the library. Keep original logos, illustrations and source screenshots intact.
- Check the chosen family's actual exports, platform support and usage rights. If necessary use an authorized vector from the same family. If a glyph is missing, try an equivalent or reassess the family for the surface. Report a blocker instead of silently substituting an unapproved icon.
- For an authorized implementation, replace incompatible UI icons within the requested scope. Keep unrelated files and dependencies intact. Before handoff verify the resolved source and rendered controls. Report unverified sources. For proposals and critiques, recommend a compliant choice without edits.
