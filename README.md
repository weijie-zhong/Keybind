# Overleaf CM6 Keybinds Userscript

Custom keybind expansions and placeholder navigation for Overleaf's CodeMirror 6 editor.

## Install
1. Install Tampermonkey.
2. Create a new userscript and paste the contents of `overleaf-keybinds.user.js`.
3. Visit https://www.overleaf.com and open a project.

## Usage
- Type the leading character (default: `'`) followed by a trigger to expand it.
  - Example: `'a` → `\alpha`
  - Example: `'fr` → `\frac{⟪++⟫}{⟪++⟫}`
- Some keybinds are **direct replacements** (no leading character), e.g. `__` → `_{⟪++⟫}⟪++⟫`.
- Placeholders are **selected, not deleted** when you jump to them. Typing replaces the selected token.
- Press `Tab` to jump to the next placeholder.
- Press `Shift+Tab` to jump backward (can be disabled).
- You can optionally delete placeholders on jump and/or cycle Tab jumps (when enabled).

## Placeholder Token Tips
- Default placeholder: `§` (pdfLaTeX-friendly).
- If you want LaTeX to **error out** when placeholders are left behind, use `\PLACEHOLDER{}` and do not define it.
- If you want LaTeX to **ignore** placeholders, use a macro such as `\placeholder{}` and define it to empty:

```latex
\newcommand{\placeholder}[1]{}
```

## Customizing Keybinds
Open the UI:
- Shortcut: `Ctrl+Alt+K`
- If Tampermonkey menu commands are available, use `Overleaf Keybinds...`

You can edit the leading character, placeholder token, and keybind table (including whether each row uses the leader). Import/export JSON is provided.

## Notes
- `window.OverleafKeybinds` is exposed for convenience (`getConfig()`, `openUI()`).
- Overleaf sometimes re-mounts the editor; the userscript observes DOM changes and re-attaches automatically.
