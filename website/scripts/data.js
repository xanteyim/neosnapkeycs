// Scriptlerinizi buraya ekleyin
// hasKey: true (keyli) veya false (keysiz)
// views: SAYI olarak yaz (tırnak yok!)

const scripts = [
    {
        id: 1,
        title: 'The Strongest Battlegrounds',
        description: 'Advanced combat script for TSB',
        author: 'neo_snap',
        views: 200,
        hasKey: true,
        code: `loadstring(game:HttpGet("https://raw.githubusercontent.com/neosnappp/the-strongest-battlegrounds/refs/heads/main/tsb"))()`,
        key: 'https://pastebin.com/raw/5Rgismp8'
    },
    {
        id: 2,
        title: 'Universal Aimlock',
        description: 'PS5-style smooth aimlock for all games - Toggle with C key',
        author: 'neo_snap',
        views: 1923,
        hasKey: false,
        code: `--Used ai fully made by neosnapp
--Pls support me report bugs discord : neo_snap_31882

-- Services
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local UserInputService = game:GetService("UserInputService")

-- Variables
local LocalPlayer = Players.LocalPlayer
local Camera = workspace.CurrentCamera

-- Configuration
local Settings = {
    LockEnabled = false,
    ToggleKey = Enum.KeyCode.C,
    Smoothness = 0.2,            -- 0.1 to 0.5 (PS5 feel)
    TargetPart = "HumanoidRootPart",
    TeamCheck = false            -- Set to true to ignore teammates
}

-- Function to find the NEAREST player by distance (3D Distance)
local function GetNearestPlayer()
    local target = nil
    local shortestDistance = math.huge -- Start with infinity
    
    for _, player in pairs(Players:GetPlayers()) do
        if player ~= LocalPlayer and player.Character then
            local root = player.Character:FindFirstChild(Settings.TargetPart)
            local hum = player.Character:FindFirstChild("Humanoid")
            local myRoot = LocalPlayer.Character and LocalPlayer.Character:FindFirstChild("HumanoidRootPart")
            
            if root and hum and hum.Health > 0 and myRoot then
                if Settings.TeamCheck and player.Team == LocalPlayer.Team then
                    continue
                end
                
                -- Calculate 3D distance between you and the enemy
                local distance = (myRoot.Position - root.Position).Magnitude
                
                -- Check if player is on screen (to avoid snapping to people behind walls)
                local _, isVisible = Camera:WorldToViewportPoint(root.Position)
                
                if isVisible and distance < shortestDistance then
                    target = root
                    shortestDistance = distance
                end
            end
        end
    end
    return target
end

-- Toggle Input
UserInputService.InputBegan:Connect(function(input, processed)
    if not processed and input.KeyCode == Settings.ToggleKey then
        Settings.LockEnabled = not Settings.LockEnabled
    end
end)

-- Main Loop
RunService:BindToRenderStep("ProximityLock", 201, function()
    if Settings.LockEnabled then
        local target = GetNearestPlayer()
        
        if target then
            -- Smooth PS5-style transition to the nearest body
            local targetCFrame = CFrame.lookAt(Camera.CFrame.Position, target.Position)
            Camera.CFrame = Camera.CFrame:Lerp(targetCFrame, Settings.Smoothness)
        end
    end
end)`,
        key: ''
    },
    {
        id: 3,
        title: 'Prison Life',
        description: 'Full features for Prison Life game',
        author: 'neo_snap',
        views: 156,
        hasKey: true,
        code: `loadstring(game:HttpGet("https://raw.githubusercontent.com/xanteyim/neosnap/refs/heads/main/script.lua"))()`,
        key: 'https://pastebin.com/raw/5Rgismp8'
    },
    {
        id: 4,
        title: 'Cheese Escape',
        description: 'Complete automation for Cheese Escape game',
        author: 'neo_snap',
        views: 134,
        hasKey: true,
        code: `loadstring(game:HttpGet("https://raw.githubusercontent.com/neosnappp/cheese-escape/main/cheese%20escape"))()`,
        key: 'neo_snappppp31brainrot'
    },
    {
        id: 5,
        title: 'Memory Bridge',
        description: 'Brainrot memory bridge automation script',
        author: 'neo_snap',
        views: 98,
        hasKey: true,
        code: `loadstring(game:HttpGet("https://raw.githubusercontent.com/neosnappp/brainrot-memory-bridge/main/brainrot%20memory%20bridge"))()`,
        key: 'neosnapp3123112*3912+^\'%^+\'&^+&^+\''
    },
    {
        id: 6,
        title: 'Dig Deeper for Brainrots',
        description: 'Auto dig script for Dig Deeper game',
        author: 'neo_snap',
        views: 76,
        hasKey: true,
        code: `loadstring(game:HttpGet("https://raw.githubusercontent.com/neosnappp/-Dig-DEEPER-for-Brainrots-/refs/heads/main/dig%20deeper%20for%20brainrots"))()`,
        key: 'neo(%&(%(/%&snap'
    },
    {
        id: 7,
        title: 'Guess The Clone',
        description: 'Auto guess script for Guess The Clone game',
        author: 'neo_snap',
        views: 52,
        hasKey: true,
        code: `loadstring(game:HttpGet("https://raw.githubusercontent.com/neosnappp/guesstheclone/refs/heads/main/guesstheclone"))()`,
        key: 'neosnap&^+&!^\'^!'
    },
    {
        id: 8,
        title: 'Ladders Obby Hard',
        description: 'Complete automation for Ladders Obby Hard',
        author: 'neo_snap',
        views: 41,
        hasKey: true,
        code: `loadstring(game:HttpGet("https://raw.githubusercontent.com/neosnappp/Ladders-Obby-Hard/refs/heads/main/Ladders%20obby%20hard"))()`,
        key: 'neosnapp^!\'^!\'^!\''
    }
];
