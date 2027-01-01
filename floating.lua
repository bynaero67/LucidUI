--[[
    LucidUI loader - floating layout
    This file only LOADS the library. The library itself is in dist/floating.luau.

    Use it in one of two ways:
      1. Local:  put the LucidUI folder in your executor's "workspace" folder.
      2. Online: upload dist/floating.luau somewhere and paste its raw link into URL.
]]

local URL = "" -- example: "https://raw.githubusercontent.com/YOUR_NAME/LucidUI/main/dist/floating.luau"
local LOCAL_PATH = "LucidUI/dist/floating.luau"

local function ReadSource()
	if readfile and isfile and isfile(LOCAL_PATH) then
		return readfile(LOCAL_PATH)
	end

	if URL ~= "" then
		return game:HttpGet(URL)
	end

	error("[LucidUI] Put the LucidUI folder in your executor workspace, or set URL in floating.lua")
end

local Chunk, Problem = loadstring(ReadSource(), "=LucidUIFloating")
assert(Chunk, "[LucidUI] Could not compile the library: " .. tostring(Problem))

return Chunk()
