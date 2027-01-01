-- Studio example: build the place with default.project.json (rojo), which puts the library in ReplicatedStorage
local Library = require(game:GetService("ReplicatedStorage"):WaitForChild("LucidUI"))

local Players = game:GetService("Players")
local LocalPlayer = Players.LocalPlayer
local Picture = "https://i.imgur.com/kd65fBV.jpeg"

local function Say(Title, Content)
    Library:Notification({ Title = Title, Content = Content, Icon = "lucide:check", Duration = 3 })
end

local Window = Library:Window({
    Title = "LucidUI",
    Author = "Component test",
    Icon = "solar:bolt-bold",
    User = { Enabled = true, Anonymous = false },
})

Window:Tag({ Title = "TEST", Icon = "lucide:flask-conical" })

local Buttons = Window:Tab({ Title = "Buttons", Icon = "solar:home-2-bold" })
local Inputs = Window:Tab({ Title = "Inputs", Icon = "solar:tuning-2-bold" })
local Display = Window:Tab({ Title = "Display", Icon = "solar:eye-bold" })
local Layout = Window:Tab({ Title = "Layout", Icon = "solar:widget-bold" })
local Popups = Window:Tab({ Title = "Popups", Icon = "solar:bell-bold" })

-- buttons and switches
Buttons:Button({ Title = "Button", OnClick = function() Say("Button", "Clicked") end })
Buttons:Button({ Title = "Button with icon", Content = "It also has a description", Icon = "lucide:mouse-pointer-click", OnClick = function() Say("Button", "Clicked") end })
Buttons:ButtonGroup({
    Title = "Button group",
    Actions = {
        { Title = "One", OnClick = function() Say("Group", "One") end },
        { Title = "Two", OnClick = function() Say("Group", "Two") end },
    },
})
Buttons:Switch({ Title = "Switch", Content = "On or off", Value = true, OnSwitch = function(value) print("Switch:", value) end })
Buttons:Checkbox({ Title = "Checkbox", Value = false, OnCheckbox = function(value) print("Checkbox:", value) end })
Buttons:Keybind({
    Title = "Show or hide this window",
    KeyCode = Enum.KeyCode.RightShift,
    OnKeyCode = function()
        if Window.Opened then Window:Close() else Window:Open() end
    end,
})
-- value inputs
Inputs:Slider({ Title = "Slider", Min = 16, Max = 200, Value = 50, Step = 1, OnChange = function(value) print("Slider:", value) end })
Inputs:Slider({ Title = "Full width slider", Min = 0, Max = 1, Value = 0.5, Step = 0.05, FullWidth = true, OnChange = function(value) print("Fine:", value) end })
Inputs:Input({ Title = "Input", Placeholder = "Type here", OnChange = function(value) print("Input:", value) end })
Inputs:Dropdown({ Title = "Dropdown", Options = { "Sword", "Bow", "Staff" }, Selected = "Sword", AllowNone = false, OnChange = function(value) print("Dropdown:", value) end })
Inputs:Dropdown({
    Title = "Multi dropdown with search",
    Options = { "Common", "Uncommon", "Rare", "Epic", "Legendary" },
    Selected = { "Common" },
    IsMulti = true,
    IsSearchBar = true,
    OnChange = function(values) print("Multi:", table.concat(values, ", ")) end,
})
Inputs:Colorpicker({ Title = "Color picker", Color = Color3.fromRGB(48, 209, 88), IsTransparent = true, OnChange = function(color) print("Color:", color:ToHex()) end })

-- display
Display:Label({ Text = "This is a label" })
Display:Paragraph({ Title = "Paragraph", Content = "Use it for notes and rules. It grows to fit the text.", Icon = "lucide:info" })
local Bar = Display:Progress({ Title = "Progress", Min = 0, Max = 100, Value = 40 })
Display:Button({ Title = "Add 10 to progress", OnClick = function() Bar:Set((Bar.Value + 10) % 110) end })
Display:Code({ Title = "Code", Code = 'local name = "LucidUI"\nprint("Hello from " .. name)' })
Display:Image({ Image = Picture, AspectRatio = 16 / 9 })

local Model = Instance.new("Part")
Model.Size = Vector3.new(4, 4, 4)
Model.Color = Color3.fromRGB(47, 140, 255)
local Camera = Instance.new("Camera")
Camera.CFrame = CFrame.new(Vector3.new(6, 5, 8), Vector3.zero)
Display:Viewport({ Object = Model, Camera = Camera, Height = 160, Interactive = true })

-- layout containers
Layout:Label({ Text = "Group" })
local Group = Layout:Group({})
Group:Button({ Title = "First in group", OnClick = function() Say("Group", "First") end })
Group:Switch({ Title = "Second in group" })
Layout:Divider()
Layout:Label({ Text = "HStack" })
local Row = Layout:HStack({})
Row:Button({ Title = "Left" })
Row:Button({ Title = "Right" })
Layout:Space({ Height = 8 })
Layout:Label({ Text = "VStack" })
local Column = Layout:VStack({})
Column:Button({ Title = "Top" })
Column:Button({ Title = "Bottom" })
local More = Layout:Accordion({ Title = "Accordion", Content = "Tap to open", Icon = "lucide:folder" })
More:Switch({ Title = "Hidden switch" })
More:Slider({ Title = "Hidden slider", Value = 30 })

-- popups
Popups:Dropdown({ Title = "Theme", Options = { "Dark", "Light", "Emerald" }, Selected = "Dark", AllowNone = false, OnChange = function(name) Library:SetTheme(name) end })
Popups:Button({ Title = "Notification", OnClick = function() Say("Saved", "Your settings are saved") end })
Popups:Button({
    Title = "Notification with buttons",
    OnClick = function()
        Library:Notification({
            Title = "Rejoin?",
            Content = "Pick one",
            Actions = { { Title = "Yes" }, { Title = "No" } },
            Duration = 6,
        })
    end,
})
Popups:Button({
    Title = "Dialog",
    OnClick = function()
        Window:Dialog({
            Title = "Delete config?",
            Content = "You cannot undo this.",
            Icon = "lucide:trash-2",
            Actions = {
                { Title = "Cancel", OnClick = function(dialog) dialog:Close() end },
                { Title = "Delete", OnClick = function(dialog) dialog:Close() Say("Dialog", "Deleted") end },
            },
        }):Open()
    end,
})
Popups:Button({
    Title = "Key system",
    Content = "The key is: lucid",
    OnClick = function()
        Library:KeySystem({
            Title = "LucidUI",
            Author = "Key system",
            Body = "Enter the key. The key for this test is: lucid",
            GetKey = "https://example.com",
            OnKey = function(key) return key == "lucid" end,
        })
    end,
})

Say("LucidUI", "Component test loaded")
