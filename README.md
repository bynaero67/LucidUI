# LucidUI

A Roblox UI library: windows, tabs, 25+ components, dialogs, notifications,
three themes, and automatic smaller sizing on phones. Icons are built in.

## Quick start

1. Copy the `LucidUI` folder into your executor's `workspace` folder.
2. Run:

```lua
local Library = loadstring(readfile("LucidUI/main.lua"))()
local Window = Library:Window({ Title = "My Hub" })
local Tab = Window:Tab({ Title = "Main" })
Tab:Button({ Title = "Hello", OnClick = function() print("hi") end })
```

To load it from the internet instead, upload `dist/main.luau` and set `URL` in
`main.lua`. `example.lua` shows every component.

## Floating cards layout

A second layout where the tabs are separate floating cards. Load it with
`floating.lua` and try `example2.lua`:

```lua
local Library = loadstring(readfile("LucidUI/floating.lua"))()
```

It has its own methods (for example `Toggle` and `Card` instead of `Switch`).

Full documentation: open `docs/index.html` in a browser.

## Layout

| Path | What it is |
|---|---|
| `main.lua` | Loader. Only loads the library. |
| `example.lua` | Demo with every component |
| `floating.lua` | Loader for the floating cards layout |
| `example2.lua` | Demo of the floating cards layout |
| `dist/main.luau` | The built library (generated, do not edit) |
| `dist/floating.luau` | Floating layout (single file, not built from `src/`) |
| `src/` | Source: `components/`, `modules/`, `themes/`, `types/` |
| `client/`, `server/` | Rojo test scripts for Studio |
| `docs/` | HTML documentation |

## Building

Tools are listed in `rokit.toml` (Lune, Rojo, Darklua). After editing `src/`:

    lune run wax bundle input=wax.project.json output=dist/main.luau env-name=lucidui_runtime minify=true

## Credits

LucidUI is a modified version of [WindUI](https://github.com/Footagesus/windui-v2)
by Footagesus (.ftgs), used under the MIT License (see `LICENSE`). Icon packs
come from [Footagesus/Icons](https://github.com/Footagesus/Icons)
(see `src/modules/Icons/LICENSE`). Keep both notices when you share it.
