// LucidUI docs: every page is data, rendered by the small router below.
'use strict';

const $ = s => document.querySelector(s);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function highlight(src) {
  const re = /(--[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\b(local|function|end|if|then|else|elseif|for|in|do|while|return|not|and|or|true|false|nil)\b|\b(\d+(?:\.\d+)?)\b|([A-Za-z_]\w*)(?=\s*[({])/g;
  let out = '', last = 0, m;
  while ((m = re.exec(src))) {
    const cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : m[4] ? 'n' : 'f';
    out += esc(src.slice(last, m.index)) + `<span class="${cls}">${esc(m[0])}</span>`;
    last = re.lastIndex;
  }
  return out + esc(src.slice(last));
}

const code = (src, title = 'Luau') =>
  `<div class="code"><header><span>${title}</span><button class="copy">Copy</button></header><pre>${highlight(src)}</pre></div>`;
const table = rows =>
  `<table><tr><th>Option</th><th>What it does</th></tr>${rows.map(r => `<tr><td><code>${r[0]}</code></td><td>${r[1]}</td></tr>`).join('')}</table>`;
const head = (title, lead) => `<h1>${title}</h1><p class="lead">${lead}</p>`;
const stage = html => `<div class="stage"><label class="tag">Try it (web preview)</label>${html}</div>`;
const row = (title, sub, control) =>
  `<div class="row"><div><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</div>${control}</div>`;

// one component page: preview + code + options
const comp = (title, lead, demo, src, options, extra = '') => ({
  title, lead,
  html: head(title, lead) + (demo ? stage(demo) : '') + code(src) + (options ? '<h2>Options</h2>' + table(options) : '') + extra,
});

const GROUPS = [
  ['Start', ['home', 'install', 'first', 'window', 'tabs', 'floating']],
  ['Controls', ['button', 'buttongroup', 'switch', 'checkbox', 'keybind', 'slider', 'input', 'dropdown', 'colorpicker']],
  ['Display', ['label', 'paragraph', 'progress', 'code', 'image', 'viewport']],
  ['Layout', ['containers', 'spacing', 'accordion']],
  ['Popups', ['notification', 'dialog', 'keysystem']],
  ['More', ['themes', 'mobile', 'configs', 'build', 'credits']],
];

const PAGES = {
  home: {
    title: 'Welcome', lead: 'A Roblox UI library that fits on a phone.',
    html: `<div class="hero"><h1>LucidUI</h1><p>Windows, tabs, controls, popups and themes. Icons are built in, and the window shrinks by itself on phones.</p><a href="#install">Get started</a><a class="ghost" href="#button">See components</a></div>
<h2>Components</h2><div class="grid" id="cards"></div>`,
  },
  install: {
    title: 'Load the library', lead: 'main.lua loads it. The library itself lives in dist/main.luau.',
    html: head('Load the library', '<code>main.lua</code> loads it. The library itself lives in <code>dist/main.luau</code>.') +
      '<h2>Option 1: from your executor folder</h2><p>Copy the whole <code>LucidUI</code> folder into the executor\'s <code>workspace</code> folder, then run:</p>' +
      code('local Library = loadstring(readfile("LucidUI/main.lua"))()') +
      '<h2>Option 2: from the internet</h2><p>Upload <code>dist/main.luau</code> to a host you control (a GitHub repo works), then paste its raw link into <code>URL</code> at the top of <code>main.lua</code>.</p>' +
      code('local URL = "https://raw.githubusercontent.com/YOUR_NAME/LucidUI/main/dist/main.luau"', 'main.lua') +
      '<p>With the link set, users can load the library directly:</p>' +
      code('local Library = loadstring(game:HttpGet("https://raw.githubusercontent.com/YOUR_NAME/LucidUI/main/dist/main.luau"))()') +
      '<p>An executor can only run a separate file through <code>loadstring</code>. The library itself downloads no code: everything is inside that one file.</p>' +
      '<h2>Option 3: Roblox Studio</h2><p>Build a place from the source with Rojo, then <code>require</code> the module. The bundled file is too large to paste into a Studio script.</p>' +
      code('rojo build default.project.json -o LucidUI.rbxlx', 'Terminal') +
      code('local Library = require(game:GetService("ReplicatedStorage"):WaitForChild("LucidUI"))'),
  },
  first: {
    title: 'First window', lead: 'A working menu in a few lines.',
    html: head('First window', 'A working menu in a few lines.') + code(`local Library = loadstring(readfile("LucidUI/main.lua"))()

local Window = Library:Window({
    Title = "My Hub",
    Author = "by me",
    Icon = "solar:bolt-bold",
})

local Main = Window:Tab({ Title = "Main", Icon = "solar:home-2-bold" })

Main:Switch({
    Title = "Auto farm",
    Value = false,
    OnSwitch = function(on)
        print("Auto farm:", on)
    end,
})

Main:Slider({
    Title = "Walk speed",
    Min = 16, Max = 100, Value = 16,
    OnChange = function(speed)
        game.Players.LocalPlayer.Character.Humanoid.WalkSpeed = speed
    end,
})`) + '<p>Icons are written as <code>pack:name</code>. Packs: <code>lucide</code>, <code>solar</code>, <code>craft</code>, <code>geist</code>, <code>sfsymbols</code>, <code>gravity</code>. An <code>rbxassetid://</code> link works too.</p>',
  },
  window: comp('Window', 'The main menu. Everything else lives inside it.', '', `local Window = Library:Window({
    Title = "My Hub",
    Author = "by me",
    Icon = "solar:bolt-bold",
    Size = Vector2.new(690, 390),
    User = { Enabled = true, Anonymous = false },
})

Window:Tag({ Title = "BETA", Icon = "lucide:flask-conical" })
Window:BottomButton({ Title = "Discord", Icon = "lucide:message-circle", OnClick = function() end })
Window:SetTitle("New title")
Window:Close()
Window:Open()
Window:Destroy()`, [
    ['Title, Author, Icon', 'Header text and icon.'],
    ['Size', 'Starting size as a <code>Vector2</code>, kept between MinSize and MaxSize.'],
    ['MinSize, MaxSize', 'Resize limits. Defaults 540×300 and 930×720.'],
    ['SidebarWidth, SidebarOnlyIcon', 'Width of the tab list, or icons only.'],
    ['User', 'Shows the player card. <code>Anonymous</code> hides the name.'],
    ['AccentColor', 'Accent colour name, for example <code>"Blue"</code>.'],
    ['IsFlat', 'Flatter look.'],
    ['Config', 'Saving settings, see <a href="#configs">Configs</a>.'],
  ]),
  tabs: comp('Tabs', 'Pages listed in the sidebar. Every component is added to a tab or to a container.', '', `local Main = Window:Tab({ Title = "Main", Icon = "solar:home-2-bold" })
local Settings = Window:Tab({ Title = "Settings", Icon = "solar:settings-bold" })

Main:Tag({ Title = "NEW" })
Settings:SetTitle("Options")`, [['Title, Icon', 'Name and icon in the sidebar.'], ['Selected', 'Open this tab first.'], ['IconColor', 'Colour of the icon.']]),
  floating: {
    title: 'Floating layout', lead: 'Tabs as separate floating cards.',
    html: head('Floating layout', 'A second layout made of floating cards. It has its own loader and its own method names, so the other pages here do not apply to it. <code>example2.lua</code> shows every card.') + code(`local Library = loadstring(readfile("LucidUI/floating.lua"))()

local Window = Library:Window({ Title = "My Hub", Subtitle = "Hub" })
local Main = Window:Tab({ Title = "Main", Icon = "solar:home-2-bold" })

local Farm = Main:Card({ Slot = "Left", Title = "Farming" })
Farm:Toggle({ Title = "Auto farm", Value = false, OnSwitch = print })
Farm:Slider({ Title = "Walk speed", Value = 50, Min = 16, Max = 200, OnChange = print })`) +
      '<h2>Card slots</h2><p><code>Small</code>, <code>Left</code>, <code>Top</code>, <code>Right</code>, <code>Middle</code>, <code>Wide</code>, <code>Bottom</code>.</p>',
  },
  button: comp('Button', 'Runs a function when tapped.',
    row('Claim reward', 'With a description', '<button class="btn" data-toast="Button|Clicked">Run</button>'),
    `Tab:Button({
    Title = "Claim reward",
    Content = "With a description",
    Icon = "lucide:gift",
    OnClick = function()
        print("clicked")
    end,
})`, [['Title, Content', 'Name and description.'], ['Icon', 'Optional icon.'], ['OnClick', 'Called on tap.']]),
  buttongroup: comp('Button group', 'Several actions in one card.',
    row('Teleport', '', '<div class="chips"><button data-toast="Teleport|Spawn">Spawn</button><button data-toast="Teleport|Shop">Shop</button></div>'),
    `Tab:ButtonGroup({
    Title = "Teleport",
    Actions = {
        { Title = "Spawn", OnClick = function() end },
        { Title = "Shop", OnClick = function() end },
    },
})`, [['Title', 'Card title.'], ['Actions', 'List of <code>{ Title, OnClick }</code>.']]),
  switch: comp('Switch', 'On or off.', row('Auto farm', 'Collects for you', '<button class="sw on" data-toggle></button>'),
    `local Farm = Tab:Switch({
    Title = "Auto farm",
    Content = "Collects for you",
    Value = true,
    OnSwitch = function(on) print(on) end,
})

Farm:Set(false)`, [['Value', 'Starting state.'], ['OnSwitch', 'Gets <code>true</code> or <code>false</code>.'], ['Flag', 'Name used for saving.']]),
  checkbox: comp('Checkbox', 'On or off, with a tick.', row('Show timer', '', '<button class="cb" data-toggle>✓</button>'),
    `Tab:Checkbox({
    Title = "Show timer",
    Value = false,
    OnCheckbox = function(checked) print(checked) end,
})`, [['Value', 'Starting state.'], ['OnCheckbox', 'Called when it changes.']]),
  keybind: comp('Keybind', 'Lets the player choose a key.', row('Show or hide menu', 'Click, then press a key', '<button class="btn soft" id="bind">RightShift</button>'),
    `Tab:Keybind({
    Title = "Show or hide menu",
    KeyCode = Enum.KeyCode.RightShift,
    OnKeyCode = function()
        if Window.Opened then Window:Close() else Window:Open() end
    end,
})`, [['KeyCode', 'Starting key. Default <code>G</code>.'], ['OnKeyCode', 'Called when the key is pressed.'], ['CanToggled, Enabled, OnToggle', 'Adds a checkbox that turns the bind on and off.']]),
  slider: comp('Slider', 'Pick a number in a range.', row('Walk speed', '<span data-out="speed">50</span>', '<input type="range" min="16" max="200" value="50" data-bind="speed">'),
    `local Speed = Tab:Slider({
    Title = "Walk speed",
    Min = 16,
    Max = 200,
    Value = 50,
    Step = 1,
    FullWidth = false,
    OnChange = function(value) print(value) end,
})

Speed:Set(100)
Speed:SetMax(500)`, [['Min, Max, Value', 'Range and starting value.'], ['Step', 'Smallest change.'], ['FullWidth', 'Puts the bar on its own line.'], ['OnChange', 'Gets the number.']]),
  input: comp('Input', 'A text box.', row('Player name', '<span data-out="name">Nothing typed</span>', '<input type="text" placeholder="Type here" data-bind="name">'),
    `local Name = Tab:Input({
    Title = "Player name",
    Placeholder = "Type here",
    OnChange = function(text, enterPressed)
        print(text, enterPressed)
    end,
})

Name:Set("Felix")`, [['Placeholder', 'Hint shown when empty.'], ['Value', 'Starting text.'], ['OnChange', 'Gets the text and whether Enter was pressed.']]),
  dropdown: comp('Dropdown', 'Choose one or several options.', row('Weapon', '', '<div class="chips" data-pick><button class="on">Sword</button><button>Bow</button><button>Staff</button></div>'),
    `local Weapon = Tab:Dropdown({
    Title = "Weapon",
    Options = { "Sword", "Bow", "Staff" },
    Selected = "Sword",
    AllowNone = false,
    OnChange = function(choice) print(choice) end,
})

Tab:Dropdown({
    Title = "Rarities",
    Options = { "Common", "Rare", "Epic" },
    Selected = { "Common" },
    IsMulti = true,
    IsSearchBar = true,
    OnChange = function(list) print(table.concat(list, ", ")) end,
})

Weapon:Refresh({ "Axe", "Spear" })`, [['Options', 'Strings, or <code>{ Title, Icon, Content, OnClick }</code>.'], ['Selected', 'A string, or a list when multi.'], ['IsMulti, IsSearchBar, AllowNone', 'Multi select, search box, allow empty.']]),
  colorpicker: comp('Colorpicker', 'Choose a colour.', row('ESP colour', '<span data-out="color">#30d158</span>', '<input type="color" value="#30d158" data-bind="color">'),
    `Tab:Colorpicker({
    Title = "ESP colour",
    Color = Color3.fromRGB(48, 209, 88),
    IsTransparent = true,
    OnChange = function(color) print(color:ToHex()) end,
})`, [['Color, Transparency', 'Starting values.'], ['IsTransparent', 'Adds a transparency bar.'], ['OnChange', 'Gets the <code>Color3</code>.']]),
  label: comp('Label', 'A line of text.', '<div class="row"><b>This is a label</b></div>', `local Status = Tab:Label({ Text = "Waiting..." })
Status:Set("Ready")`, [['Text, TextSize, TextColor, Weight', 'What it says and how it looks.']]),
  paragraph: comp('Paragraph', 'A titled block that grows with its text.', row('Rules', 'Do not share your key. It is tied to you.', ''),
    `Tab:Paragraph({
    Title = "Rules",
    Content = "Do not share your key. It is tied to you.",
    Icon = "lucide:info",
})`, [['Title, Content, Icon', 'Heading, body and icon.']]),
  progress: comp('Progress', 'Shows how far along something is.', '<div class="row"><div class="track"><i id="bar" style="width:40%"></i></div><button class="btn" id="more">Add 10</button></div>',
    `local Bar = Tab:Progress({ Title = "Quest", Min = 0, Max = 100, Value = 40 })
Bar:Set(75)`, [['Min, Max, Value', 'Range and value.'], [':Set, :SetMin, :SetMax', 'Change it later.']]),
  code: comp('Code', 'A code box with a copy button.', '', `Tab:Code({
    Title = "Example",
    Code = 'print("hello")',
    CanCopy = true,
    MaxHeight = 200,
})`, [['Code', 'The text to show.'], ['CanCopy, MaxHeight', 'Copy button and scroll height.']]),
  image: comp('Image', 'A picture.', '', `Tab:Image({
    Image = "rbxassetid://123456789",
    AspectRatio = 16 / 9,
})`, [['Image', 'Asset id or, in executors, an image link.'], ['AspectRatio, Height', 'Shape and size.']]),
  viewport: comp('Viewport', 'A 3D model inside the menu.', '', `local Model = Instance.new("Part")
Model.Size = Vector3.new(4, 4, 4)

local Camera = Instance.new("Camera")
Camera.CFrame = CFrame.new(Vector3.new(6, 5, 8), Vector3.zero)

Tab:Viewport({ Object = Model, Camera = Camera, Height = 160, Interactive = true })`, [['Object, Camera', 'What to show and from where.'], ['Height', 'Default 200.'], ['Interactive', 'Lets the player turn it.']]),
  containers: comp('Group and stacks', 'Put components side by side or stacked. Containers have the same methods as a tab.',
    '<div class="row"><button class="btn soft" style="flex:1">Left</button><button class="btn soft" style="flex:1">Right</button></div>',
    `local Row = Tab:HStack({})
Row:Button({ Title = "Left" })
Row:Button({ Title = "Right" })

local Column = Tab:VStack({})
Column:Button({ Title = "Top" })
Column:Button({ Title = "Bottom" })

local Group = Tab:Group({})
Group:Switch({ Title = "Inside one card" })`),
  spacing: comp('Divider and Space', 'Separate parts of a tab.', '<div class="row">Above</div><hr style="border:0;border-top:1px solid var(--line);margin:12px 0"><div class="row">Below</div>',
    `Tab:Divider({})
Tab:Space({ Height = 12 })`),
  accordion: comp('Accordion', 'A section that opens and closes.', '<div class="row" id="acc" style="cursor:pointer"><b>Advanced ▾</b><div class="fold"><div class="row">Hidden switch <button class="sw" data-toggle></button></div></div></div>',
    `local More = Tab:Accordion({ Title = "Advanced", Content = "Tap to open", Icon = "lucide:folder" })
More:Switch({ Title = "Hidden switch" })
More:Slider({ Title = "Hidden slider", Value = 30 })`),
  notification: comp('Notification', 'A small message at the side of the screen.', '<button class="btn" data-toast="Saved|Your settings are saved">Show notification</button>',
    `Library:Notification({
    Title = "Saved",
    Content = "Your settings are saved",
    Icon = "lucide:check",
    Duration = 3,
})

Library:Notification({
    Title = "Rejoin?",
    Content = "Pick one",
    Actions = { { Title = "Yes" }, { Title = "No" } },
    Duration = 6,
})`, [['Title, Content, Icon', 'Text and icon.'], ['Duration', 'Seconds before it leaves.'], ['Actions', 'Buttons under the text.'], ['CanClose', 'Set <code>false</code> to hide the close button.']]),
  dialog: comp('Dialog', 'Asks the player to confirm something.', '',
    `Window:Dialog({
    Title = "Delete config?",
    Content = "You cannot undo this.",
    Icon = "lucide:trash-2",
    Actions = {
        { Title = "Cancel", OnClick = function(dialog) dialog:Close() end },
        { Title = "Delete", OnClick = function(dialog) dialog:Close() end },
    },
}):Open()`, [['Title, Content, Icon', 'Text and icon.'], ['Actions', 'Each <code>OnClick</code> gets the dialog.'], ['ActionsDirection', '<code>"Horizontal"</code> or <code>"Vertical"</code>.']]),
  keysystem: comp('Key system', 'Asks for a key. The player types it and presses Enter.', '',
    `Library:KeySystem({
    Title = "My Hub",
    Author = "Key system",
    Body = "Enter your key and press Enter.",
    GetKey = "https://example.com/getkey",
    OnKey = function(key)
        return key == "my-test-key" -- true closes the window
    end,
})`, [['Title, Author, Body', 'Text.'], ['GetKey', 'Your key link.'], ['OnKey', 'Return <code>true</code> to accept.'], ['Thumbnail', '<code>{ Enabled, Image }</code>.']],
    '<p>A key checked only inside the script can be read by anyone who opens it. For a real key system, check the key on your own server.</p>'),
  themes: {
    title: 'Themes', lead: 'Dark, Light and Emerald.',
    html: head('Themes', 'Dark, Light and Emerald. The dots at the top change the theme of these docs too.') + stage('<div class="chips" data-theme-pick><button data-t="dark">Dark</button><button data-t="light">Light</button><button data-t="emerald">Emerald</button></div>') + code('Library:SetTheme("Emerald")'),
  },
  mobile: {
    title: 'Phones and size', lead: 'The whole interface shrinks on small screens.',
    html: head('Phones and size', 'The whole interface shrinks on small screens. Computers and tablets with enough room stay at full size.') +
      stage('<div class="row"><span>Screen <b data-out="screen">844 × 390</b></span><div class="chips" id="screens"><button data-s="667,375">Small phone</button><button class="on" data-s="844,390">Phone</button><button data-s="932,430">Big phone</button><button data-s="1920,1080,pc">PC</button></div></div><div class="phone"><div id="win"></div></div>') +
      '<h2>Set your own scale</h2>' + code(`Library:SetScale(0.6) -- fixed scale
Library:SetScale(nil) -- automatic again`) + '<p>The scale is never below 0.5. It updates when the phone rotates.</p>',
  },
  configs: {
    title: 'Configs', lead: 'Remember the player\'s settings.',
    html: head('Configs', 'Remember the player\'s settings. Needs an executor with file functions.') + code(`local Window = Library:Window({
    Title = "My Hub",
    Config = { Path = "MyHub/settings", AutoSave = true, AutoLoad = true },
})

local Tab = Window:Tab({ Title = "Main" })
Tab:Switch({ Title = "Auto farm", Flag = "AutoFarm" })

print(Window.Flags.AutoFarm)
Window.Config:Save()
Window.Config:Load()`) + '<p>Only elements with a <code>Flag</code> are saved.</p>',
  },
  build: {
    title: 'Edit and build', lead: 'Change the source, then rebuild dist.',
    html: head('Edit and build', 'Change files in <code>src/</code>, then rebuild <code>dist/</code>. Tool versions are in <code>rokit.toml</code>.') + code(`rokit install
lune run wax bundle input=wax.project.json output=dist/main.luau env-name=lucidui_runtime minify=true`, 'Terminal') +
      table([['src/components', 'Elements, window, popups.'], ['src/modules', 'Theme, icons, tweening, saving.'], ['src/themes', 'The three themes.'], ['dist/main.luau', 'Built library. Do not edit by hand.'], ['main.lua', 'Loader only.'], ['example.lua', 'Demo with every component.']]),
  },
  credits: {
    title: 'Credits', lead: 'Where LucidUI comes from.',
    html: head('Credits', 'Where LucidUI comes from.') + '<p>LucidUI is a modified version of <a href="https://github.com/Footagesus/windui-v2" style="color:var(--acc)">WindUI</a> by Footagesus (.ftgs), used under the MIT License. The icon packs come from Footagesus/Icons.</p><p>Keep the <code>LICENSE</code> files when you share it.</p>',
  },
};

const ORDER = GROUPS.flatMap(g => g[1]);

// ---- navigation -----------------------------------------------------------
$('#nav').innerHTML = GROUPS.map(([name, ids]) =>
  `<h4>${name}</h4>` + ids.map(id => `<a href="#${id}">${PAGES[id].title}</a>`).join('')).join('');

function render() {
  const id = PAGES[location.hash.slice(1)] ? location.hash.slice(1) : 'home';
  const i = ORDER.indexOf(id), prev = ORDER[i - 1], next = ORDER[i + 1];
  $('#page').innerHTML = PAGES[id].html + `<div class="pager">${prev ? `<a href="#${prev}">← ${PAGES[prev].title}</a>` : ''}${next ? `<a href="#${next}">${PAGES[next].title} →</a>` : ''}</div>`;
  $('#crumb').textContent = (GROUPS.find(g => g[1].includes(id)) || [''])[0] + ' / ' + PAGES[id].title;
  document.querySelectorAll('#nav a').forEach(a => {
    const on = a.hash === '#' + id;
    a.classList.toggle('on', on);
    if (on) a.scrollIntoView({ block: 'nearest' });
  });
  const cards = $('#cards');
  if (cards) cards.innerHTML = ORDER.slice(6, -5).map(p => `<a href="#${p}">${PAGES[p].title}<small>${PAGES[p].lead}</small></a>`).join('');
  if ($('#win')) drawScreen(844, 390, false);
  $('#scroll').scrollTop = 0;
  $('#side').classList.remove('open');
}

// same maths as Creator:GetDeviceScale in the library
function drawScreen(w, h, pc) {
  const scale = pc ? 1 : Math.min(1, Math.max(0.5, Math.min(w * 0.64 / 690, h * 0.72 / 390)));
  const win = $('#win');
  $('.phone').style.aspectRatio = `${w}/${h}`;
  win.style.width = (690 * scale / w * 100) + '%';
  win.style.height = (390 * scale / h * 100) + '%';
  win.textContent = `Window at ${Math.round(scale * 100)}%`;
  $('[data-out=screen]').textContent = `${w} × ${h}`;
}

// ---- demos ----------------------------------------------------------------
function toast(title, body) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<b>${esc(title)}</b><small>${esc(body || '')}</small>`;
  $('#toasts').append(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, 2600);
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  toast('Copied', 'Paste it into your script');
}

function setTheme(name) {
  document.body.dataset.theme = name;
  try { localStorage.setItem('lucid-theme', name); } catch { /* storage can be blocked */ }
}

let binding = null;
$('#page').addEventListener('click', e => {
  const t = e.target.closest('button, #acc');
  if (!t) return;
  if (t.classList.contains('copy')) copy(t.closest('.code').querySelector('pre').textContent);
  if (t.dataset.toast) toast(...t.dataset.toast.split('|'));
  if (t.hasAttribute('data-toggle')) { e.stopPropagation(); t.classList.toggle('on'); return; }
  if (t.parentElement.matches('[data-pick], #screens')) {
    [...t.parentElement.children].forEach(c => c.classList.toggle('on', c === t));
  }
  if (t.dataset.s) { const [w, h, pc] = t.dataset.s.split(','); drawScreen(+w, +h, !!pc); }
  if (t.parentElement.matches('[data-theme-pick]')) setTheme(t.dataset.t);
  if (t.id === 'more') { const b = $('#bar'); b.style.width = ((parseInt(b.style.width) + 10) % 110) + '%'; }
  if (t.id === 'bind') { binding = t; t.textContent = '···'; }
  if (t.id === 'acc') t.querySelector('.fold').classList.toggle('on');
});

$('#page').addEventListener('input', e => {
  const key = e.target.dataset.bind;
  if (key) $(`[data-out=${key}]`).textContent = e.target.value || 'Nothing typed';
});

// ---- search ---------------------------------------------------------------
const palette = $('#palette'), query = $('#query'), results = $('#results');
let picked = 0;

function search() {
  const q = query.value.toLowerCase();
  const found = ORDER.filter(id => (PAGES[id].title + ' ' + PAGES[id].lead).toLowerCase().includes(q));
  picked = Math.max(0, Math.min(picked, found.length - 1));
  results.innerHTML = found.map((id, i) => `<li class="${i === picked ? 'on' : ''}" data-id="${id}">${PAGES[id].title}<small>${GROUPS.find(g => g[1].includes(id))[0]}</small></li>`).join('') || '<li>No match</li>';
  const on = results.querySelector('.on');
  if (on) on.scrollIntoView({ block: 'nearest' });
}
function openSearch() { palette.hidden = false; query.value = ''; picked = 0; search(); query.focus(); }
function go(id) { palette.hidden = true; if (id) location.hash = id; }

$('#openSearch').onclick = openSearch;
query.oninput = () => { picked = 0; search(); };
results.onclick = e => go(e.target.closest('li')?.dataset.id);
palette.onclick = e => { if (e.target === palette) go(); };

addEventListener('keydown', e => {
  if (binding) {
    e.preventDefault();
    binding.textContent = e.code;
    binding = null;
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openSearch();
  } else if (!palette.hidden) {
    if (e.key === 'Escape') go();
    if (e.key === 'ArrowDown') { e.preventDefault(); picked++; search(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); picked--; search(); }
    if (e.key === 'Enter') go(results.querySelector('.on')?.dataset.id);
  }
});

$('#menu').onclick = () => $('#side').classList.toggle('open');
$('#scroll').onclick = () => $('#side').classList.remove('open');
$('#themes').onclick = e => { if (e.target.dataset.t) setTheme(e.target.dataset.t); };

try { setTheme(localStorage.getItem('lucid-theme') || 'dark'); } catch { setTheme('dark'); }
addEventListener('hashchange', render);
render();
