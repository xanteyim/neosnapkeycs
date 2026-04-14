-- Auto Farm Script Example
-- Add this to your scripts/data.js

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local player = Players.LocalPlayer

local farmEnabled = true

print("NeoSnapHub - Auto Farm Loaded!")

-- Main Farm Loop
spawn(function()
    while farmEnabled do
        wait(0.5)
        
        -- Your farming logic here
        local character = player.Character
        if character then
            local humanoid = character:FindFirstChild("Humanoid")
            if humanoid and humanoid.Health > 0 then
                -- Farm code
                print("Farming...")
            end
        end
    end
end)
