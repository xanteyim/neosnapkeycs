let currentScript = null;

// View sistemi için LocalStorage
function initViewSystem() {
    // LocalStorage'dan view'ları yükle
    const savedViews = localStorage.getItem('scriptViews');
    if (savedViews) {
        const viewData = JSON.parse(savedViews);
        scripts.forEach(script => {
            if (viewData[script.id]) {
                script.views = viewData[script.id];
            }
        });
    }
}

// View'ı artır
function incrementView(scriptId) {
    // Bu scripti daha önce görüntüledik mi kontrol et
    const viewedScripts = JSON.parse(localStorage.getItem('viewedScripts') || '[]');
    
    if (!viewedScripts.includes(scriptId)) {
        // İlk kez görüntüleniyor, view'ı artır
        const script = scripts.find(s => s.id === scriptId);
        if (script) {
            script.views++;
            
            // LocalStorage'a kaydet
            const savedViews = JSON.parse(localStorage.getItem('scriptViews') || '{}');
            savedViews[scriptId] = script.views;
            localStorage.setItem('scriptViews', JSON.stringify(savedViews));
            
            // Bu scripti görüntülendi olarak işaretle
            viewedScripts.push(scriptId);
            localStorage.setItem('viewedScripts', JSON.stringify(viewedScripts));
        }
    }
}

// Sayıyı formatla (1234 -> 1,234)
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Yağmur efekti oluştur
function createRain() {
    const rainContainer = document.getElementById('rain');
    const numberOfDrops = 100;
    
    for (let i = 0; i < numberOfDrops; i++) {
        const drop = document.createElement('div');
        drop.className = 'rain-drop';
        
        // Rastgele pozisyon
        drop.style.left = Math.random() * 100 + '%';
        
        // Rastgele animasyon süresi (hız)
        const duration = Math.random() * 1 + 0.5;
        drop.style.animationDuration = duration + 's';
        
        // Rastgele başlangıç gecikmesi
        drop.style.animationDelay = Math.random() * 2 + 's';
        
        // Rastgele opacity
        drop.style.opacity = Math.random() * 0.5 + 0.3;
        
        rainContainer.appendChild(drop);
    }
}

// Sayfa yüklendiğinde scriptleri göster ve yağmur efekti başlat
window.onload = function() {
    initViewSystem();
    loadScripts();
    createRain();
};

// Scriptleri yükle
function loadScripts() {
    const grid = document.getElementById('scriptsGrid');
    grid.innerHTML = '';
    
    scripts.forEach(script => {
        const card = document.createElement('div');
        card.className = 'script-card';
        card.onclick = () => openModal(script);
        
        // Keyli/Keysiz badge - sadece yazı
        const badge = script.hasKey 
            ? '<span class="key-badge keyed">KEYED</span>' 
            : '<span class="key-badge keyless">KEYLESS</span>';
        
        card.innerHTML = `
            ${badge}
            <div class="card-header">
                <h3>${script.title}</h3>
                <span class="views">👁️ ${formatNumber(script.views)} views</span>
            </div>
            <p class="description">${script.description}</p>
            <div class="card-footer">
                <span class="author">by ${script.author}</span>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Arama fonksiyonu
function searchScripts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const grid = document.getElementById('scriptsGrid');
    grid.innerHTML = '';
    
    const filtered = searchTerm === '' 
        ? scripts 
        : scripts.filter(script => 
            script.title.toLowerCase().includes(searchTerm) ||
            script.description.toLowerCase().includes(searchTerm) ||
            script.author.toLowerCase().includes(searchTerm)
        );
    
    if (filtered.length === 0) {
        grid.innerHTML = '<p style="color: #888; text-align: center; grid-column: 1/-1; padding: 40px;">No scripts found</p>';
        return;
    }
    
    filtered.forEach(script => {
        const card = document.createElement('div');
        card.className = 'script-card';
        card.onclick = () => openModal(script);
        
        const badge = script.hasKey 
            ? '<span class="key-badge keyed">KEYED</span>' 
            : '<span class="key-badge keyless">KEYLESS</span>';
        
        card.innerHTML = `
            ${badge}
            <div class="card-header">
                <h3>${script.title}</h3>
                <span class="views">👁️ ${formatNumber(script.views)} views</span>
            </div>
            <p class="description">${script.description}</p>
            <div class="card-footer">
                <span class="author">by ${script.author}</span>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Tab değiştir
function switchTab(tab) {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(t => t.classList.remove('active'));
    
    if (tab === 'scripts') {
        document.getElementById('scripts-section').style.display = 'block';
        document.getElementById('obf-section').style.display = 'none';
        tabs[0].classList.add('active');
    } else {
        document.getElementById('scripts-section').style.display = 'none';
        document.getElementById('obf-section').style.display = 'block';
        tabs[1].classList.add('active');
    }
}

// Modal aç
function openModal(script) {
    currentScript = script;
    
    // View'ı artır
    incrementView(script.id);
    
    // Scripti yeniden yükle (güncel view sayısını göster)
    loadScripts();
    
    document.getElementById('modalTitle').textContent = script.title;
    document.getElementById('modalDesc').textContent = script.description;
    document.getElementById('modalCode').textContent = script.code;
    
    // Key butonunu göster/gizle
    const keyBtn = document.querySelector('.key-btn');
    if (script.hasKey) {
        keyBtn.style.display = 'flex';
    } else {
        keyBtn.style.display = 'none';
    }
    
    document.getElementById('modal').style.display = 'flex';
}

// Modal kapat
function closeModal() {
    document.getElementById('modal').style.display = 'none';
    currentScript = null;
}

// Script kopyala
function copyScript() {
    if (currentScript) {
        navigator.clipboard.writeText(currentScript.code);
        alert('✅ Script copied!');
    }
}

// Key kopyala
function copyKey() {
    if (currentScript) {
        navigator.clipboard.writeText(currentScript.key);
        alert('✅ Key copied!');
    }
}

// Obfuscate fonksiyonu obfuscator.js'de tanımlı

// Obfuscated kodu kopyala
function copyObfuscated() {
    const output = document.getElementById('outputCode').value;
    
    if (!output.trim()) {
        alert('⚠️ No obfuscated code to copy!');
        return;
    }
    
    navigator.clipboard.writeText(output);
    alert('✅ Obfuscated code copied!');
}

// ESC tuşu ile modal kapat
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});
