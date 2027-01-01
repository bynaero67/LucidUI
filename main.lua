--[[
    LucidUI loader
    This file only LOADS the library. The library itself is in dist/main.luau.

    Use it in one of two ways:
      1. Local:  put the LucidUI folder in your executor's "workspace" folder.
      2. Online: upload dist/main.luau somewhere and paste its raw link into URL.
]]

local URL = "" -- example: "https://raw.githubusercontent.com/YOUR_NAME/LucidUI/main/dist/main.luau"
local LOCAL_PATH = "LucidUI/dist/main.luau"

local function ReadSource()
	if readfile and isfile and isfile(LOCAL_PATH) then
		return readfile(LOCAL_PATH)
	end

	if URL ~= "" then
		return game:HttpGet(URL)
	end

	error("[LucidUI] Put the LucidUI folder in your executor workspace, or set URL in main.lua")
end

local Chunk, Problem = loadstring(ReadSource(), "=LucidUI")
assert(Chunk, "[LucidUI] Could not compile the library: " .. tostring(Problem))

return Chunk()
