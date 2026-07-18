// Navigation Logic
function openPage(pageName, element) {
    var pages = document.getElementsByClassName("page-section");
    for (var i = 0; i < pages.length; i++) { pages[i].classList.remove("active"); }
    
    var tabs = document.getElementsByClassName("tab-link");
    for (var i = 0; i < tabs.length; i++) { tabs[i].classList.remove("active"); }
    
    document.getElementById(pageName).classList.add("active");
    element.classList.add("active");
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openPaymentPopup() {
    document.getElementById('payment-modal').style.display = 'flex';
}

function closePaymentPopup() {
    document.getElementById('payment-modal').style.display = 'none';
}

// STORE DATA (RANKS & KEYS)
const storeData = {
    // --- RANKS ---
    jadugar: {
        type: "rank", name: "JADUGAR RANK", price: "₹199", color: "#e91e63", image: "jadugar-kit.jpg",
        items: [
            "Diamond Helmet", "Diamond Chestplate", "Diamond Leggings", "Diamond Boots",
            "Diamond Sword", "Diamond Axe", "Diamond Pickaxe", "17x Diamond",
            "7x Netherite Ingot", "6x Gold Ingot", "1x Skeleton Spawner", "3x Creeper Spawner"
        ]
    },
    demon: {
        type: "rank", name: "DEMON RANK", price: "₹399", color: "#ffcc00", image: "demon-kit.jpg",
        items: [
            "Netherite Helmet", "Netherite Chestplate", "Netherite Leggings", "Netherite Boots",
            "Netherite Sword", "Netherite Axe", "Netherite Pickaxe", "Netherite Shovel", "Netherite Hoe",
            "16x Skeleton Spawner", "16x Creeper Spawner", "32x Diamond Block", "24x Netherite Block",
            "32x Emerald Block", "19x Enchanted Golden Apple", "64x Golden Apple"
        ]
    },
    vip: {
        type: "rank", name: "VIP RANK", price: "₹699", color: "#00cccc", image: "vip-kit.jpg",
        items: [
            "32x Skeleton Spawner", "32x Creeper Spawner", "32x Netherite Block", "32x Diamond Block",
            "32x Emerald Block", "32x Gold Block", "32x Enchanted Golden Apple", "64x Golden Apple",
            "Netherite Helmet", "Netherite Chestplate", "Netherite Leggings", "Netherite Boots",
            "Netherite Sword", "Netherite Axe", "Netherite Pickaxe", "Netherite Shovel", "Netherite Hoe"
        ]
    },
    luxury_plus: {
        type: "rank", name: "LUXURY+ RANK", price: "₹999", color: "#3366ff", image: "luxuryplus-kit.jpg",
        items: [
            "Netherite Helmet", "Netherite Chestplate", "Netherite Leggings", "Netherite Boots",
            "Netherite Sword", "Netherite Axe", "Netherite Pickaxe", "Netherite Shovel", "Netherite Hoe",
            "64x Skeleton Spawner", "64x Creeper Spawner", "64x Gold Block", "64x Netherite Block",
            "64x Enchanted Golden Apple", "64x Golden Apple", "64x Diamond Block", "64x Emerald Block"
        ]
    },
    godlike: {
        type: "rank", name: "GODLIKE RANK", price: "₹1999", color: "#ff1a1a", image: "godlike-kit.jpg",
        items: [
            "Netherite Helmet", "Netherite Chestplate", "Netherite Leggings", "Netherite Boots",
            "Netherite Sword", "Netherite Axe", "Netherite Pickaxe", "Netherite Shovel", "Netherite Hoe",
            "32x Skeleton Spawner", "32x Creeper Spawner", "64x Skeleton Spawner", "64x Creeper Spawner",
            "64x Diamond Block", "64x Netherite Block", "64x Emerald Block", "64x Gold Block",
            "32x Enchanted Golden Apple", "64x Golden Apple"
        ]
    },
    immortal: {
        type: "rank", name: "IMMORTAL RANK", price: "₹3999", color: "#a6a6a6", image: "immortal-kit.jpg",
        items: [
            "Netherite Helmet (Protection VI, Fire Protection VI, Projectile Protection VI)",
            "Netherite Chestplate (Protection VI, Fire Protection VI, Projectile Protection VI)",
            "Netherite Leggings (Protection VI, Fire Protection VI, Projectile Protection VI)",
            "Netherite Boots (Protection VI, Fire Protection VI, Projectile Protection VI)",
            "Netherite Sword", "Netherite Axe", "Netherite Pickaxe", "Netherite Shovel", "Netherite Hoe",
            "32x Skeleton Spawner", "64x Creeper Spawner", "64x Skeleton Spawner", "32x Creeper Spawner", 
            "64x Skeleton Spawner", "64x Creeper Spawner",
            "64x Golden Apple", "64x Enchanted Golden Apple",
            "64x Netherite Block", "64x Diamond Block", "64x Emerald Block", "1x Bucket"
        ]
    },

    // --- KEYS ---
    prime_key: {
        type: "key", name: "PRIME CRATE KEY", price: "₹150", color: "#1976D2", image: "prime-key-preview.jpg",
        note: "Choose 1 reward per 1 key",
        items: [
            "Prime Helmet [Netherite] (Protection IV, Unbreaking III, Mending, Respiration III)",
            "Prime Chestplate [Netherite] (Protection IV, Unbreaking III, Mending)",
            "Prime Leggings [Netherite] (Blast Protection IV, Unbreaking III, Mending, Swift Sneak III)",
            "Prime Boots [Netherite] (Protection IV, Unbreaking III, Mending, Soul Speed III, Feather Falling IV, Depth Strider III)",
            "Prime Sword [Netherite] (Sharpness V, Knockback I, Looting III, Unbreaking III, Mending)",
            "Prime Crossbow (Multishot, Mending, Quick Charge III, Unbreaking III)",
            "Prime Elytra (Mending, Unbreaking III)"
        ]
    },
    amethyst_key: {
        type: "key", name: "AMETHYST CRATE KEY", price: "₹200", color: "#7B1FA2", image: "amethyst-key-preview.jpg",
        note: "Choose 1 reward per 1 key",
        items: [
            "Amethyst Axe (Silk Touch, Efficiency V, Mending, Unbreaking III) - Breaks trees instantly",
            "Amethyst Sell Axe (Efficiency V, Mending, Unbreaking III) - Instantly sells all items in a chest",
            "Amethyst Pickaxe (Efficiency V, Mending, Unbreaking III) - Breaks 3x3 blocks",
            "Amethyst Shovel (Efficiency V, Unbreaking III, Mending) - Breaks 3x3 blocks",
            "Amethyst Shard Booster - 4x Shards production for 24 hours",
            "Amethyst Bucket - Drains 27 water blocks at once"
        ]
    },
    crimson_key: {
        type: "key", name: "CRIMSON CRATE KEY", price: "₹99", color: "#D32F2F", image: "crimson-key-preview.jpg",
        note: "Choose 1 reward per 1 key",
        items: [
            "Crimson Helmet [Netherite] (Protection IV, Unbreaking III, Mending, Respiration III, Thorns III)",
            "Crimson Chestplate [Netherite] (Protection IV, Unbreaking III, Mending, Thorns III)",
            "Crimson Leggings [Netherite] (Protection IV, Unbreaking III, Mending, Swift Sneak III, Thorns III)",
            "Crimson Boots [Netherite] (Protection IV, Unbreaking III, Mending, Thorns III, Soul Speed III, Feather Falling IV, Depth Strider III)",
            "Crimson Sword [Netherite] (Sharpness V, Fire Aspect II, Knockback II, Looting III, Unbreaking III, Mending)",
            "Crimson Pickaxe [Netherite] (Silk Touch, Efficiency V, Mending, Unbreaking III)",
            "Crimson Axe [Netherite] (Sharpness V, Silk Touch, Mending, Unbreaking III, Efficiency V)"
        ]
    },
    luxury_key: {
        type: "key", name: "LUXURY CRATE KEY", price: "₹130", color: "#d4af37", image: "luxury-key-preview.jpg",
        note: "Choose 1 reward per 1 key",
        items: [
            "Luxury Cow Spawner",
            "Luxury Spider Spawner",
            "Luxury Zombie Pigman Spawner",
            "Luxury Skeleton Spawner",
            "Luxury Creeper Spawner",
            "Luxury Blaze Spawner"
        ]
    }
};

// Modal Logic
function openModal(itemKey) {
    const data = storeData[itemKey];
    if(!data) return;

    // Set Header
    document.getElementById('modal-kit-img').src = data.image;
    
    const titleEl = document.getElementById('modal-title');
    titleEl.innerText = data.name;
    titleEl.style.color = data.color;
    
    document.getElementById('modal-price').innerText = data.price;
    
    // Toggle Rank vs Key specific UI
    const rankInfo = document.getElementById('modal-rank-info');
    const keyNote = document.getElementById('modal-key-note');
    
    if (data.type === "key") {
        rankInfo.style.display = "none";
        keyNote.style.display = "flex";
        document.getElementById('note-text').innerText = data.note;
    } else {
        rankInfo.style.display = "block";
        keyNote.style.display = "none";
    }

    // Load Items Checklist
    const checklist = document.getElementById('modal-items');
    checklist.innerHTML = '';
    
    data.items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'checklist-item';
        div.style.color = data.color;
        
        // Smart split for Enchantments/Tags inside brackets
        let formattedText = item;
        if(item.includes("[")) {
            let parts = item.split("]");
            formattedText = `<strong>${parts[0]}]</strong> <span>${parts[1]}</span>`;
        } else if (item.includes("(")) {
            let parts = item.split("(");
            formattedText = `<strong>${parts[0]}</strong> <span>(${parts[1]}</span>`;
        } else {
            formattedText = `<strong>${item}</strong>`;
        }

        div.innerHTML = `<i class="fa-solid fa-square-check" style="color: ${data.color}"></i> <div>${formattedText}</div>`;
        checklist.appendChild(div);
    });

    document.getElementById('kitModal').style.display = 'flex';
}

function closeModal() { document.getElementById('kitModal').style.display = 'none'; }

function openPaymentFromRank() {
    closeModal();
    openPaymentPopup();
}

window.onclick = function(event) {
    var payModal = document.getElementById('payment-modal');
    var kitModal = document.getElementById('kitModal');
    if (event.target == payModal) { closePaymentPopup(); }
    if (event.target == kitModal) { closeModal(); }
}

// Background Particles
function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 50; i++) {
        let p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 5 + 5) + 's';
        p.style.animationDelay = Math.random() * 5 + 's';
        let size = Math.random() * 3 + 1; 
        p.style.width = size + 'px'; p.style.height = size + 'px';
        container.appendChild(p);
    }
}
createParticles();

// Server Status
async function fetchPlayerCount() {
    const countElement = document.getElementById('player-count');
    try {
        const response = await fetch('https://api.mcsrvstat.us/2/play.luxurymc.fun');
        const data = await response.json();
        if (data.online) {
            countElement.innerText = data.players.online;
        } else {
            countElement.innerText = "Offline";
            countElement.style.color = "#ff4d4d";
        }
    } catch (error) { countElement.innerText = "Error"; }
}
fetchPlayerCount(); 
setInterval(fetchPlayerCount, 60000);
