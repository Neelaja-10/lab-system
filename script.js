// Global state
let currentUser = null;
let currentRole = null;
let currentLab = null;
let isModalOpen = false;

// Sample users
const users = {
    'student1': { password: '123', role: 'student', name: 'John Student' },
    'teacher1': { password: '123', role: 'teacher', name: 'Ms. Smith' },
    'admin1': { password: '123', role: 'admin', name: 'Admin User' }
};

// Labs data
let labs = {
    'comp-lab': {
        name: 'Computer Laboratory 💻',
        color: '#4facfe',
        equipments: [
            { id: 1, name: 'Laptop Dell XPS', totalQty: 4, availableQty: 3, qr: 'COMP001' },
            { id: 2, name: 'Monitor LG 24"', totalQty: 6, availableQty: 5, qr: 'COMP002' },
            { id: 3, name: 'Keyboard Logitech', totalQty: 8, availableQty: 0, qr: 'COMP003' },
            { id: 4, name: 'Mouse Wireless', totalQty: 2, availableQty: 2, qr: 'COMP004' }
        ]
    },
    'phys-lab': {
        name: 'Physics Laboratory 🔬',
        color: '#43e97b',
        equipments: [
            { id: 1, name: 'Oscilloscope Tektronix', totalQty: 2, availableQty: 2, qr: 'PHYS001' },
            { id: 2, name: 'Multimeter Fluke', totalQty: 5, availableQty: 4, qr: 'PHYS002' },
            { id: 3, name: 'Function Generator', totalQty: 3, availableQty: 3, qr: 'PHYS003' },
            { id: 4, name: 'Resistor Kit', totalQty: 10, availableQty: 0, qr: 'PHYS004' }
        ]
    }
};

// 🔥 FIXED: AUTO SETUP LAB BUTTONS ON LOAD
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔥 Lab System LOADED');
    loadData();
    
    // ✅ CRITICAL: Setup ALL lab buttons automatically
    setupLabButtons();
    setupLogin();
    checkAutoLogin();
});

function setupLabButtons() {
    // ✅ Find ALL lab buttons and make them clickable
    const compBtn = document.getElementById('comp-lab-btn');
    const physBtn = document.getElementById('phys-lab-btn');
    
    if (compBtn) {
        compBtn.onclick = function() { showLab('comp-lab'); };
        compBtn.style.cursor = 'pointer';
        console.log('✅ Computer Lab button ready');
    }
    
    if (physBtn) {
        physBtn.onclick = function() { showLab('phys-lab'); };
        physBtn.style.cursor = 'pointer';
        console.log('✅ Physics Lab button ready');
    }
    
    // ✅ Also setup any other lab buttons with data-lab attribute
    document.querySelectorAll('[data-lab]').forEach(btn => {
        btn.onclick = function() { 
            showLab(this.dataset.lab); 
        };
        btn.style.cursor = 'pointer';
    });
}

function setupLogin() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.onsubmit = function(e) {
            e.preventDefault();
            handleLogin();
        };
    }
}

function checkAutoLogin() {
    const savedUser = localStorage.getItem('currentUser');
    const savedRole = localStorage.getItem('currentRole');
    if (savedUser && savedRole && users[savedUser]?.role === savedRole) {
        currentUser = savedUser;
        currentRole = savedRole;
        showDashboard(savedRole);
    }
}

function handleLogin() {
    const username = document.getElementById('username')?.value;
    const password = document.getElementById('password')?.value;
    const role = document.getElementById('role')?.value;

    if (!username || !password || !role) {
        alert('❌ Fill all fields!');
        return;
    }

    if (users[username] && users[username].password === password && users[username].role === role) {
        currentUser = username;
        currentRole = role;
        localStorage.setItem('currentUser', username);
        localStorage.setItem('currentRole', role);
        showDashboard(role);
        alert('✅ Login successful!');
    } else {
        alert('❌ Wrong!\nadmin1/123/admin\nstudent1/123/student');
    }
}

function showDashboard(role) {
    document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
    const dash = document.getElementById(role + 'Dash');
    if (dash) dash.classList.add('active');
    document.getElementById('loginScreen')?.classList.remove('active');
    document.body.style.background = role === 'admin' ? '#ff6b6b' : '#45b7d1';
    setupLabButtons(); // 🔄 Re-setup buttons after dashboard change
}

function showLab(labId) {
    console.log('🧪 Opening lab:', labId);
    closeAllModals();
    
    const lab = labs[labId];
    const totalItems = lab.equipments.reduce((sum, item) => sum + item.totalQty, 0);
    const availableItems = lab.equipments.reduce((sum, item) => sum + item.availableQty, 0);
    currentLab = labId;
    isModalOpen = true;

    const content = `
        <style>
            .lab-modal { max-width: 1400px !important; max-height: 95vh !important; }
            .lab-table th, .lab-table td { padding: 25px 20px !important; }
            .qty-input { width: 120px !important; padding: 15px !important; font-size: 20px !important; }
        </style>
        <div style="max-width: 1400px; max-height: 95vh; background: linear-gradient(135deg, ${lab.color}25, ${lab.color}45); padding: 50px; border-radius: 30px; border: 5px solid ${lab.color}; margin: 20px auto; overflow-y: auto;">
            <!-- 🔥 HUGE HEADER -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px;">
                <h1 style="color: ${lab.color}; font-size: 48px; margin: 0; text-shadow: 3px 3px 6px rgba(0,0,0,0.2);">${lab.name}</h1>
                <button onclick="closeAllModals()" style="background: rgba(255,255,255,0.95); border: none; border-radius: 50%; width: 60px; height: 60px; font-size: 28px; cursor: pointer; box-shadow: 0 8px 25px rgba(0,0,0,0.3); font-weight: bold;">×</button>
            </div>

            <!-- 🔥 HUGE STATS CARDS -->
            <div style="background: white; padding: 40px; border-radius: 25px; margin-bottom: 40px; box-shadow: 0 20px 50px rgba(0,0,0,0.15);">
                <div style="display: flex; gap: 50px; justify-content: center; flex-wrap: wrap;">
                    <div style="flex: 1; max-width: 250px;">
                        <div style="background: linear-gradient(135deg, #28a745, #20c997); color: white; padding: 30px; border-radius: 25px; text-align: center; font-size: 36px; font-weight: bold; box-shadow: 0 15px 40px rgba(40,167,69,0.4);">
                            ${availableItems}<br><span style="font-size: 18px;">Available</span>
                        </div>
                    </div>
                    <div style="flex: 1; max-width: 250px;">
                        <div style="background: linear-gradient(135deg, #6c757d, #495057); color: white; padding: 30px; border-radius: 25px; text-align: center; font-size: 36px; font-weight: bold; box-shadow: 0 15px 40px rgba(108,117,125,0.4);">
                            ${totalItems}<br><span style="font-size: 18px;">Total</span>
                        </div>
                    </div>
                    <div style="flex: 1; max-width: 250px;">
                        <div style="background: linear-gradient(135deg, ${lab.color}, ${lab.color}dd); color: white; padding: 30px; border-radius: 25px; text-align: center; font-size: 36px; font-weight: bold; box-shadow: 0 15px 40px ${lab.color}40;">
                            ${totalItems > 0 ? Math.round((availableItems/totalItems)*100) : 0}%<br><span style="font-size: 18px;">Uptime</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 🔥 HUGE EQUIPMENT TABLE -->
            <div style="background: white; padding: 40px; border-radius: 25px; box-shadow: 0 20px 50px rgba(0,0,0,0.15); overflow-x: auto;">
                <table class="lab-table" style="width: 100%; border-collapse: collapse;">
                    <thead style="background: linear-gradient(135deg, ${lab.color}, ${lab.color}cc); color: white;">
                        <tr>
                            <th style="padding: 30px 20px; font-size: 20px;">ID</th>
                            <th style="padding: 30px 20px; font-size: 20px;">Equipment</th>
                            <th style="padding: 30px 20px; font-size: 20px;">Total Qty</th>
                            <th style="padding: 30px 20px; font-size: 20px;">Available Qty</th>
                            <th style="padding: 30px 20px; font-size: 20px;">Status</th>
                            <th style="padding: 30px 20px; font-size: 20px;">QR Code</th>
                            <th style="padding: 30px 20px; font-size: 20px;">Action</th>
                        </tr>
                    </thead>
                    <tbody>
    `;

    lab.equipments.forEach(item => {
        const statusColor = item.availableQty > 0 ? '#28a745' : '#dc3545';
        content += `
            <tr style="border-bottom: 3px solid #eee;">
                <td style="padding: 25px 20px; font-size: 22px; font-weight: bold; color: ${lab.color};">${item.id}</td>
                <td style="padding: 25px 20px; font-size: 20px; font-weight: 600;">${item.name}</td>
                <td style="padding: 25px 20px; font-size: 22px; font-weight: bold; color: #6c757d;">${item.totalQty}</td>
                <td style="padding: 25px 20px;">
                    ${currentRole === 'admin' ? 
                        `<input type="number" class="qty-input" value="${item.availableQty}" min="0" max="${item.totalQty}" 
                               onchange="updateItemQuantity('${labId}', ${item.id}, this.value, '${item.name}')" 
                               style="border: 4px solid ${lab.color}; border-radius: 15px; font-size: 22px; font-weight: bold; text-align: center;">` :
                        `<span style="font-size: 24px; font-weight: bold; color: ${statusColor}; padding: 15px 25px; display: inline-block; border-radius: 15px; background: ${statusColor}25;">${item.availableQty}</span>`
                    }
                </td>
                <td style="padding: 25px 20px;">
                    <span style="padding: 15px 30px; border-radius: 30px; font-weight: bold; font-size: 18px; 
                                background: ${statusColor}40; color: ${statusColor}; display: inline-block; box-shadow: 0 5px 15px ${statusColor}20;">
                        ${item.availableQty > 0 ? '✅ AVAILABLE' : '❌ UNAVAILABLE'}
                    </span>
                </td>
                <td style="padding: 25px 20px; font-family: monospace; background: #f8f9fa; padding: 20px 30px; border-radius: 15px; font-size: 20px; font-weight: 600;">${item.qr}</td>
                <td style="padding: 25px 20px;">
                    ${currentRole === 'admin' ? `
                        <div style="display: flex; gap: 15px; flex-wrap: wrap;">
                            <button onclick="alert('Edit ${item.name}')" style="background: #007bff; color: white; border: none; padding: 15px 25px; border-radius: 15px; font-size: 16px; font-weight: bold; cursor: pointer;">✏️ Edit</button>
                            <button onclick="alert('Print QR: ${item.qr}')" style="background: #28a745; color: white; border: none; padding: 15px 25px; border-radius: 15px; font-size: 16px; font-weight: bold; cursor: pointer;">🖨️ QR</button>
                            <button onclick="if(confirm('Delete ${item.name}?')) alert('Deleted!')" style="background: #dc3545; color: white; border: none; padding: 15px 25px; border-radius: 15px; font-size: 16px; font-weight: bold; cursor: pointer;">🗑️ Delete</button>
                        </div>
                    ` : `
                        ${item.availableQty > 0 ? 
                            `<button onclick="alert('📥 Borrowed ${item.name} (${item.availableQty} available)')" 
                                     style="background: linear-gradient(135deg, #28a745, #20c997); color: white; border: none; padding: 20px 40px; border-radius: 30px; font-size: 22px; font-weight: bold; cursor: pointer; box-shadow: 0 8px 25px rgba(40,167,69,0.4);">📥 Borrow (${item.availableQty})</button>` :
                            `<button disabled style="background: #6c757d; color: white; border: none; padding: 20px 40px; border-radius: 30px; font-size: 22px; font-weight: bold;">❌ 0 Available</button>`
                        }
                    `}
                </td>
            </tr>
        `;
    });

    content += `
                    </tbody>
                </table>
                ${currentRole === 'admin' ? `
                    <div style="margin-top: 40px; text-align: center;">
                        <button onclick="alert('Add new equipment form coming!')" style="background: linear-gradient(135deg, ${lab.color}, ${lab.color}cc); color: white; border: none; padding: 25px 60px; border-radius: 35px; font-size: 24px; font-weight: bold; cursor: pointer; box-shadow: 0 15px 40px ${lab.color}50;">➕ Add New Equipment</button>
                    </div>
                ` : ''}
            </div>
        </div>
    `;

    const labContent = document.getElementById('labContent');
    const labModal = document.getElementById('labModal');
    
    if (labContent && labModal) {
        labContent.innerHTML = content;
        labModal.classList.add('active');
        labModal.style.display = 'flex';
        labModal.style.zIndex = '9999';
    }
}

function updateItemQuantity(labId, itemId, newQty, itemName) {
    const lab = labs[labId];
    const item = lab.equipments.find(item => item.id === itemId);
    if (item) {
        item.availableQty = Math.max(0, Math.min(parseInt(newQty) || 0, item.totalQty));
        saveData();
        showLab(labId);
        alert(`✅ ${itemName}\n📊 ${item.availableQty}/${item.totalQty} available`);
    }
}

function closeAllModals() {
    const modal = document.getElementById('labModal');
    if (modal) {
        modal.classList.remove('active');
        modal.style.display = 'none';
    }
    isModalOpen = false;
}

function saveData() {
    localStorage.setItem('labInventory', JSON.stringify(labs));
}

function loadData() {
    try {
        const saved = localStorage.getItem('labInventory');
        if (saved) labs = JSON.parse(saved);
    } catch (e) {}
}
