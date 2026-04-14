-- ESP Script Example
-- Add this to your scripts/data.js

local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local Camera = workspace.CurrentCamera

local espEnabled = true
local espColor = Color3.fromRGB(255, 0, 0)

print("NeoSnapHub - ESP Loaded!")

-- ESP Function
local function createESP(player)
    if player == Players.LocalPlayer then return end
    
    local highlight = Instance.new("Highlight")
    highlight.FillColor = espColor
    highlight.OutlineColor = espColor
    highlight.FillTransparency = 0.5
    highlight.OutlineTransparency = 0
    
    local function updateESP()
        if player.Character then
            highlight.Parent = player.Character
        end
    end
    
    player.CharacterAdded:Connect(updateESP)
    updateESP()
end

-- Apply ESP to all players
for _, player in pairs(Players:GetPlayers()) do
    createESP(player)
end

Players.PlayerAdded:Connect(createESP)
