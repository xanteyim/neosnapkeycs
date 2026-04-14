// XanteObf - Roblox Lua Obfuscator (Güçlendirilmiş)

function obfuscateCode() {
    const input = document.getElementById('inputCode').value;
    const output = document.getElementById('outputCode');
    
    if (!input.trim()) {
        alert('⚠️ Please enter some code first!');
        return;
    }
    
    output.value = '-- Processing...';
    
    setTimeout(() => {
        try {
            let code = input;
            let varCounter = 0;
            const varMap = new Map();
            
            // Korunacak Roblox API'leri
            const protected = [
                'game', 'workspace', 'script', 'print', 'warn', 'wait', 'spawn',
                'Players', 'Workspace', 'ReplicatedStorage', 'RunService',
                'UserInputService', 'TweenService', 'HttpService', 'Lighting',
                'pairs', 'ipairs', 'next', 'pcall', 'xpcall', 'type', 'typeof',
                'tostring', 'tonumber', 'select', 'unpack', 'getfenv', 'setfenv',
                'math', 'string', 'table', 'coroutine', 'bit32', 'utf8',
                'Vector3', 'Vector2', 'CFrame', 'Color3', 'UDim2', 'UDim',
                'Instance', 'Enum', 'Ray', 'Region3', 'NumberRange', 'tick',
                'true', 'false', 'nil', 'and', 'or', 'not', 'if', 'then',
                'else', 'elseif', 'end', 'do', 'while', 'for', 'repeat',
                'until', 'function', 'local', 'return', 'break', 'in'
            ];
            
            function generateVarName() {
                const chars = 'lIoO0_';
                let name = '__';
                for (let i = 0; i < 8; i++) {
                    name += chars[Math.floor(Math.random() * chars.length)];
                }
                return name + varCounter++;
            }
            
            // 1. Yorumları kaldır
            code = code.replace(/--\[\[[\s\S]*?\]\]/g, '');
            code = code.replace(/--[^\n]*/g, '');
            
            // 2. Stringleri encode et
            code = code.replace(/"([^"]*)"/g, function(match, str) {
                if (str.length === 0) return '""';
                let chars = [];
                for (let i = 0; i < str.length; i++) {
                    chars.push(str.charCodeAt(i));
                }
                return 'string.char(' + chars.join(',') + ')';
            });
            
            code = code.replace(/'([^']*)'/g, function(match, str) {
                if (str.length === 0) return "''";
                let chars = [];
                for (let i = 0; i < str.length; i++) {
                    chars.push(str.charCodeAt(i));
                }
                return 'string.char(' + chars.join(',') + ')';
            });
            
            // 3. Sayıları karıştır (daha güçlü)
            code = code.replace(/\b(\d+)\b/g, function(match, num) {
                const n = parseInt(num);
                const ops = [
                    '(' + n + '+0)',
                    '(' + n + '*1)',
                    '(' + (n+10) + '-10)',
                    '(' + (n*2) + '/2)',
                    '(' + (n+100) + '-100)',
                    '(' + (n*3) + '/3)',
                    '(' + (n+50) + '-50)',
                    '(' + (n*5) + '/5)'
                ];
                return ops[Math.floor(Math.random() * ops.length)];
            });
            
            // 4. Local değişkenleri karıştır
            const localVars = [];
            code.replace(/\blocal\s+([a-zA-Z_][a-zA-Z0-9_]*)\b/g, function(match, varName) {
                if (!protected.includes(varName) && !varMap.has(varName)) {
                    localVars.push(varName);
                    varMap.set(varName, generateVarName());
                }
                return match;
            });
            
            // Değişkenleri değiştir
            varMap.forEach((newName, oldName) => {
                const regex = new RegExp('\\b' + oldName + '\\b', 'g');
                code = code.replace(regex, newName);
            });
            
            // 5. Function isimlerini karıştır
            const funcMap = new Map();
            code.replace(/\bfunction\s+([a-zA-Z_][a-zA-Z0-9_]*)\b/g, function(match, funcName) {
                if (!protected.includes(funcName) && !funcMap.has(funcName)) {
                    funcMap.set(funcName, generateVarName());
                }
                return match;
            });
            
            funcMap.forEach((newName, oldName) => {
                const regex = new RegExp('\\b' + oldName + '\\b', 'g');
                code = code.replace(regex, newName);
            });
            
            // 6. Junk code ekle
            const lines = code.split('\n');
            const junkLines = [];
            const junkCode = [
                'local _ = nil',
                'local __ = 0',
                'if false then end',
                'do end',
                'local ___ = {}'
            ];
            
            for (let i = 0; i < lines.length; i++) {
                junkLines.push(lines[i]);
                if (lines[i].trim() && Math.random() > 0.7) {
                    junkLines.push(junkCode[Math.floor(Math.random() * junkCode.length)]);
                }
            }
            code = junkLines.join('\n');
            
            // 7. Wrapper ekle
            code = '(function()\n' + code + '\nend)()';
            
            // Header ekle
            const result = `-- Obfuscated by XanteObf
-- NeoSnapHub Advanced Protection
-- Date: ${new Date().toLocaleString()}
-- Variables: ${varMap.size} | Functions: ${funcMap.size}
-- Protection: String Encoding, Number Obfuscation, Variable Mangling, Junk Code

${code}`;
            
            output.value = result;
            alert('✅ Code obfuscated successfully!\n\nVariables: ' + varMap.size + '\nFunctions: ' + funcMap.size);
            
        } catch (error) {
            output.value = '-- Error: ' + error.message;
            alert('❌ Error: ' + error.message);
            console.error(error);
        }
    }, 100);
}
