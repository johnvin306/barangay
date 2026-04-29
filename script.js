// ============================================================
// SECTION 1: COMMON / SHARED FUNCTIONS (ALL PAGES)
// ============================================================

/**
 * Toggle mobile menu
 */
function toggleMenu() {
    const menu = document.getElementById('mainMenu');
    const toggle = document.getElementById('menuToggle');
    if (menu) menu.classList.toggle('active');
    if (toggle) toggle.classList.toggle('active');
}

/**
 * Auto-close mobile menu when clicking links (on small screens)
 */
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.menu a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 768) {
                const menu = document.getElementById('mainMenu');
                const toggle = document.getElementById('menuToggle');
                if (menu) menu.classList.remove('active');
                if (toggle) toggle.classList.remove('active');
            }
        });
    });
});

/**
 * Update navigation based on login state
 */
function updateNav() {
    const isLoggedIn = localStorage.getItem('loggedIn');
    const userName = localStorage.getItem('fullname') || 'User';
    
    const userDisplay = document.getElementById('userDisplay');
    const navUserName = document.getElementById('navUserName');
    const btnLogout = document.getElementById('btnLogout');
    const btnLogin = document.getElementById('btnLogin');
    
    if (isLoggedIn) {
        if (userDisplay) userDisplay.classList.add('visible');
        if (navUserName) navUserName.textContent = userName;
        if (btnLogout) btnLogout.style.display = 'flex';
        if (btnLogin) btnLogin.style.display = 'none';
    } else {
        if (userDisplay) userDisplay.classList.remove('visible');
        if (btnLogout) btnLogout.style.display = 'none';
        if (btnLogin) btnLogin.style.display = 'flex';
    }
}

/**
 * Check if user is logged in before accessing protected pages
 */
function checkLogin(e) {
    if (!localStorage.getItem('loggedIn')) {
        e.preventDefault();
        alert('🔐 Kailangan mag-login muna!\\n\\nDadalhin ka sa login page...');
        window.location.href = 'login.html?redirect=' + encodeURIComponent(e.target.href);
        return false;
    }
    return true;
}

/**
 * Logout function
 */
function logout() {
    if (confirm('🚪 Sigurado ka bang gusto mong mag-logout?')) {
        // ============================================
        // REMOVE SESSION DATA ONLY - HINDI ANG USERS ARRAY!
        // ============================================
        localStorage.removeItem('loggedIn');
        localStorage.removeItem('currentUser');
        
        // Clear current user session data
        localStorage.removeItem('user');
        localStorage.removeItem('pass');
        localStorage.removeItem('fullname');
        localStorage.removeItem('age');
        localStorage.removeItem('birthdate');
        localStorage.removeItem('sex');
        localStorage.removeItem('bloodtype');
        localStorage.removeItem('nationality');
        localStorage.removeItem('address');
        localStorage.removeItem('seniorid');
        localStorage.removeItem('email');
        localStorage.removeItem('memberSince');
        
        // IMPORTANT: HINDI TINATANGGAL ANG 'users' ARRAY!
        
        alert('✅ Naka logout na!\n\nBabalik sa home page...');
        window.location.href = 'index.html';
    }
}

// ============================================================
// SECTION 2: ANNOUNCEMENTS PAGE
// ============================================================

/**
 * Show news modal with title and content
 */
function showNews(title, content) {
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const newsModal = document.getElementById('newsModal');
    
    if (modalTitle) modalTitle.textContent = title;
    if (modalBody) modalBody.innerHTML = content.replace(/\\\\n/g, '<br>');
    if (newsModal) {
        newsModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Close news modal
 */
function closeModal() {
    const newsModal = document.getElementById('newsModal');
    if (newsModal) {
        newsModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modal on overlay click (announcements)
document.addEventListener('DOMContentLoaded', function() {
    const newsModal = document.getElementById('newsModal');
    if (newsModal) {
        newsModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
    }
});

// ============================================================
// SECTION 3: ID CARD PAGE
// ============================================================

// Track photo state
let hasPhoto = false;

/**
 * Handle photo upload from file input
 */
function handlePhotoUpload(input) {
    if (input.files && input.files[0]) {
        handlePhotoFile(input.files[0]);
    }
}

/**
 * Process photo file (validate and display)
 */
function handlePhotoFile(file) {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!validTypes.includes(file.type)) {
        alert('❌ Invalid file type! Please upload JPG or PNG only.');
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert('❌ File too large! Maximum size is 5MB.');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const img = document.getElementById('idPhoto');
        const frame = document.getElementById('photoFrame');

        if (img) img.src = e.target.result;
        if (frame) frame.classList.add('has-image');
        localStorage.setItem('idPhotoData', e.target.result);
        hasPhoto = true;
        updateUploadUI();
    };
    reader.readAsDataURL(file);
}

/**
 * Remove uploaded photo
 */
function removePhoto() {
    const img = document.getElementById('idPhoto');
    const frame = document.getElementById('photoFrame');

    if (img) img.src = '';
    if (frame) frame.classList.remove('has-image');
    localStorage.removeItem('idPhotoData');
    hasPhoto = false;
    updateUploadUI();
    const photoInput = document.getElementById('photoInput');
    if (photoInput) photoInput.value = '';
}

/**
 * Load saved photo from localStorage
 */
function loadSavedPhoto() {
    const savedPhoto = localStorage.getItem('idPhotoData');
    if (savedPhoto) {
        const img = document.getElementById('idPhoto');
        const frame = document.getElementById('photoFrame');
        if (img) img.src = savedPhoto;
        if (frame) frame.classList.add('has-image');
        hasPhoto = true;
        updateUploadUI();
    } else {
        hasPhoto = false;
        updateUploadUI();
    }
}

/**
 * Update upload UI based on photo state
 */
function updateUploadUI() {
    const uploadText = document.getElementById('uploadText');
    const uploadHint = document.getElementById('uploadHint');
    if (hasPhoto) {
        if (uploadText) uploadText.textContent = '✅ Photo Uploaded';
        if (uploadHint) uploadHint.innerHTML = 'Click or drag to change photo<br>Accepted: JPG, PNG, JPEG (Max 5MB)';
    } else {
        if (uploadText) uploadText.textContent = 'Click to Upload Photo';
        if (uploadHint) uploadHint.innerHTML = 'or drag & drop here<br>Accepted: JPG, PNG, JPEG (Max 5MB)';
    }
}

/**
 * Load user data from registration into the ID card
 */
function loadUserData() {
    // Priority: URL params first, then localStorage, then defaults
    const params = new URLSearchParams(location.search);

    // Get all values with fallback chain: URL param -> localStorage -> default
    const fullname = params.get('name') || localStorage.getItem('fullname') || 'JUAN DELA CRUZ';
    const seniorid = params.get('id') || localStorage.getItem('seniorid') || 'SC982750128';
    const address = params.get('address') || localStorage.getItem('address') || '123 MAIN ST, BRGY PITI PIW, MANILA CITY';
    const age = params.get('age') || localStorage.getItem('age') || '70';
    const birthdate = params.get('birthdate') || localStorage.getItem('birthdate') || '';
    const sex = params.get('sex') || localStorage.getItem('sex') || 'MALE';
    const bloodtype = params.get('bloodtype') || localStorage.getItem('bloodtype') || 'O+';
    const nationality = params.get('nationality') || localStorage.getItem('nationality') || 'FILIPINO';

    // Parse full name into parts
    const parts = fullname.trim().split(/\\s+/);
    let surname = 'DELA CRUZ';
    let given = 'JUAN';
    let middle = 'SANTOS';

    if (parts.length === 1) {
        given = parts[0];
        surname = '';
        middle = '';
    } else if (parts.length === 2) {
        given = parts[0];
        surname = parts[1];
        middle = '';
    } else if (parts.length >= 3) {
        // Handle "Dela Cruz" as surname (2-word surname)
        if (parts[parts.length - 2].toLowerCase() === 'de' || 
            parts[parts.length - 2].toLowerCase() === 'del' || 
            parts[parts.length - 2].toLowerCase() === 'dela' ||
            parts[parts.length - 2].toLowerCase() === 'san' ||
            parts[parts.length - 2].toLowerCase() === 'santa') {
            given = parts[0];
            middle = parts.length > 3 ? parts.slice(1, -2).join(' ') : '';
            surname = parts.slice(-2).join(' ');
        } else {
            given = parts[0];
            middle = parts.length > 2 ? parts.slice(1, -1).join(' ') : '';
            surname = parts[parts.length - 1];
        }
    }

    // Format birthdate
    let formattedBirthDate;
    if (birthdate) {
        const dateObj = new Date(birthdate + 'T00:00:00'); // Fix timezone issue
        if (!isNaN(dateObj.getTime())) {
            const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
            const day = String(dateObj.getDate()).padStart(2, '0');
            const month = months[dateObj.getMonth()];
            const year = dateObj.getFullYear();
            formattedBirthDate = day + ' ' + month + ' ' + year;
        } else {
            const birthYear = new Date().getFullYear() - parseInt(age);
            formattedBirthDate = '01 JAN ' + birthYear;
        }
    } else {
        const birthYear = new Date().getFullYear() - parseInt(age);
        formattedBirthDate = '01 JAN ' + birthYear;
    }

    // Update ALL ID card fields
    const idSurname = document.getElementById('idSurname');
    const idGivenName = document.getElementById('idGivenName');
    const idMiddleName = document.getElementById('idMiddleName');
    const idBirthDate = document.getElementById('idBirthDate');
    const idSex = document.getElementById('idSex');
    const idBloodType = document.getElementById('idBloodType');
    const idNationality = document.getElementById('idNationality');
    const idAddress = document.getElementById('idAddress');
    const idQrNumber = document.getElementById('idQrNumber');
    const idFooterNumber = document.getElementById('idFooterNumber');

    if (idSurname) idSurname.textContent = surname.toUpperCase();
    if (idGivenName) idGivenName.textContent = given.toUpperCase();
    if (idMiddleName) idMiddleName.textContent = middle.toUpperCase();
    if (idBirthDate) idBirthDate.textContent = formattedBirthDate;
    if (idSex) idSex.textContent = sex.toUpperCase();
    if (idBloodType) idBloodType.textContent = bloodtype.toUpperCase();
    if (idNationality) idNationality.textContent = nationality.toUpperCase();
    if (idAddress) idAddress.innerHTML = address.replace(/,\\s*/g, ',<br>');
    if (idQrNumber) idQrNumber.textContent = seniorid;
    if (idFooterNumber) idFooterNumber.textContent = 'ID NO: ' + seniorid;
}

/**
 * Print ID card
 */
function printIdCard() { 
    window.print(); 
}

/**
 * Download ID card as image
 */
async function downloadIdCard() {
    try {
        const idCard = document.getElementById('idCard');
        if (!idCard) return;
        
        // Check if html2canvas is available
        if (typeof html2canvas !== 'undefined') {
            const canvas = await html2canvas(idCard, { scale: 2, useCORS: true });
            const link = document.createElement('a');
            const surname = document.getElementById('idSurname');
            link.download = 'Senior-Citizen-ID-' + (surname ? surname.textContent : 'User') + '.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        } else {
            alert('⚠️ html2canvas not loaded. Try printing (Ctrl+P) and save as PDF instead.');
        }
    } catch (e) {
        alert('❌ Error: ' + e.message + '. Try printing (Ctrl+P) and save as PDF instead.');
    }
}

// Initialize ID Card page
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('idCard')) {
        loadUserData();
        loadSavedPhoto();
        
        // Setup drag and drop
        const uploadArea = document.getElementById('uploadArea');
        if (uploadArea) {
            uploadArea.addEventListener('dragover', (e) => {
                e.preventDefault();
                uploadArea.classList.add('dragover');
            });
            uploadArea.addEventListener('dragleave', () => {
                uploadArea.classList.remove('dragover');
            });
            uploadArea.addEventListener('drop', (e) => {
                e.preventDefault();
                uploadArea.classList.remove('dragover');
                const files = e.dataTransfer.files;
                if (files.length > 0) {
                    handlePhotoFile(files[0]);
                }
            });
        }
    }
});

// ============================================================
// SECTION 4: LOGIN PAGE
// ============================================================

/**
 * Show specific box and hide others
 */
function showBox(boxId) {
    const boxes = ['loginBox', 'registerBox', 'forgotBox', 'verifyBox', 'resetBox'];
    boxes.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
    });
    const target = document.getElementById(boxId);
    if (target) target.classList.remove('hidden');
    
    if (boxId !== 'forgotBox') {
        const searchResults = document.getElementById('searchResults');
        const searchInput = document.getElementById('searchInput');
        if (searchResults) searchResults.classList.add('hidden');
        if (searchInput) searchInput.value = '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Toggle password visibility
 */
function togglePass(id) {
    const input = document.getElementById(id);
    if (input) input.type = input.type === 'password' ? 'text' : 'password';
}

/**
 * Login function
 */
function login(e) {
    e.preventDefault();
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    
    if (!usernameInput || !passwordInput) return false;
    
    const u = usernameInput.value.trim();
    const p = passwordInput.value;
    
    // ============================================
    // GET USERS ARRAY AT HANAPIN ANG USER
    // ============================================
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Find user by username AND password
    const foundUser = users.find(user => user.user === u && user.pass === p);
    
    const urlParams = new URLSearchParams(window.location.search);
    const redirectPage = urlParams.get('redirect') || 'index.html';
    
    if (foundUser) {
        // Save session data
        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('currentUser', u);
        
        // Copy user data to top-level for easy access
        localStorage.setItem('user', foundUser.user);
        localStorage.setItem('pass', foundUser.pass);
        localStorage.setItem('fullname', foundUser.fullname);
        localStorage.setItem('age', foundUser.age);
        localStorage.setItem('birthdate', foundUser.birthdate);
        localStorage.setItem('sex', foundUser.sex);
        localStorage.setItem('bloodtype', foundUser.bloodtype);
        localStorage.setItem('nationality', foundUser.nationality);
        localStorage.setItem('address', foundUser.address);
        localStorage.setItem('seniorid', foundUser.seniorid);
        localStorage.setItem('email', foundUser.email);
        localStorage.setItem('memberSince', foundUser.memberSince);
        
        alert('✅ Login Successful!\n\nWelcome, ' + foundUser.fullname + '!');
        window.location.href = redirectPage;
    } else {
        alert('❌ Mali ang Username o Password!\n\nSubukan ulit o mag-register kung wala pang account.');
    }
    return false;
}

/**
 * Register function (login page version)
 */
function register(e) {
    e.preventDefault();
    const pass = document.getElementById('regPass').value;
    const confirm = document.getElementById('regConfirm').value;
    const age = parseInt(document.getElementById('regAge').value);
    const birthdate = document.getElementById('birthdate').value;

    if (pass !== confirm) return alert('❌ Hindi magkapareho ang mga password!'), false;
    if (pass.length < 6) return alert('❌ Dapat 6 characters pataas ang password!'), false;
    if (age < 60) return alert('❌ Dapat 60 years old pataas para maging Senior Citizen!'), false;

    // ============================================
    // GET EXISTING USERS ARRAY - HINDI OVERWRITE!
    // ============================================
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    
    const username = document.getElementById('regUser').value.trim();
    const seniorid = document.getElementById('regSeniorId').value.trim();
    
    // Check duplicates
    const usernameExists = users.some(u => u.user === username);
    const seniorIdExists = users.some(u => u.seniorid === seniorid);
    
    if (usernameExists) {
        alert('❌ Username "' + username + '" ay ginamit na! Pumili ng iba.');
        return false;
    }
    if (seniorIdExists) {
        alert('❌ Senior ID "' + seniorid + '" ay may account na!');
        return false;
    }

    // Create new user object
    const newUser = {
        user: username,
        pass: pass,
        fullname: document.getElementById('regName').value.trim(),
        age: age,
        birthdate: birthdate,
        sex: document.getElementById('sex').value,
        bloodtype: document.getElementById('bloodtype').value,
        nationality: document.getElementById('nationality').value.trim(),
        address: document.getElementById('regAddress').value.trim(),
        seniorid: seniorid,
        email: document.getElementById('regEmail').value.trim(),
        memberSince: new Date().toLocaleDateString('tl-PH', {
            year: 'numeric', month: 'long', day: 'numeric'
        })
    };

    // ============================================
    // APPEND LANG - HINDI REPLACE!
    // ============================================
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert('✅ Registered Successfully!\n\nPangalan: ' + newUser.fullname + '\nSenior ID: ' + newUser.seniorid + '\n\nPwede na kayong mag-login!');
    showBox('loginBox');
    return false;
}

/**
 * Search account for password recovery
 */
function searchAccount(e) {
    e.preventDefault();
    const searchInput = document.getElementById('searchInput');
    const resultsDiv = document.getElementById('searchResults');
    const listDiv = document.getElementById('resultsList');
    
    if (!searchInput || !resultsDiv || !listDiv) return false;
    
    const search = searchInput.value.trim().toLowerCase();
    
    // ============================================
    // GET USERS ARRAY
    // ============================================
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    if (users.length === 0) {
        listDiv.innerHTML = `
            <div class="no-result">
                <div class="icon">😕</div>
                <p><strong>Walang nakitang account.</strong></p>
                <p>Mag-register muna para gumawa ng account.</p>
            </div>
        `;
        resultsDiv.classList.remove('hidden');
        return false;
    }

    // Find matching users
    const matches = users.filter(u => {
        const userMatch = (u.user || '').toLowerCase().includes(search);
        const emailMatch = (u.email || '').toLowerCase().includes(search);
        const nameMatch = (u.fullname || '').toLowerCase().includes(search);
        return userMatch || emailMatch || nameMatch;
    });

    if (matches.length > 0) {
        listDiv.innerHTML = matches.map(u => {
            const initials = (u.fullname || 'U').split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
            return `
                <div class="account-item" onclick="selectAccount('${u.user}')">
                    <div class="avatar">${initials}</div>
                    <div class="info">
                        <div class="name">${u.fullname}</div>
                        <div class="detail">@${u.user} • ${u.email}</div>
                    </div>
                    <div class="arrow">›</div>
                </div>
            `;
        }).join('');
    } else {
        listDiv.innerHTML = `
            <div class="no-result">
                <div class="icon">🔍</div>
                <p><strong>Walang nakitang account.</strong></p>
                <p>Subukan ang ibang email o username.</p>
            </div>
        `;
    }

    resultsDiv.classList.remove('hidden');
    return false;
}

function selectAccount(username) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.user === username);
    
    if (!user) {
        alert('❌ Account not found!');
        return;
    }
    
    const email = user.email;
    const code = Math.floor(100000 + Math.random() * 900000);
    
    localStorage.setItem('verificationCode', code);
    localStorage.setItem('resetUsername', username);
    
    const displayCode = document.getElementById('displayCode');
    const verifyEmailDisplay = document.getElementById('verifyEmailDisplay');
    
    if (displayCode) displayCode.textContent = code;
    if (verifyEmailDisplay) verifyEmailDisplay.textContent = email;
    
    showBox('verifyBox');
    alert('📧 Nagsend na kami ng verification code sa ' + email);
}

function verifyCode(e) {
    e.preventDefault();
    const enteredCode = document.getElementById('enteredCode');
    if (!enteredCode) return false;
    
    if (enteredCode.value !== localStorage.getItem('verificationCode')) {
        alert('❌ Mali ang code! Subukan ulit.');
        return false;
    }
    alert('✅ Verified na!');
    showBox('resetBox');
    return false;
}

function resetPassword(e) {
    e.preventDefault();
    const newPass = document.getElementById('newPass').value;
    const confirmNewPass = document.getElementById('confirmNewPass').value;
    
    if (newPass !== confirmNewPass) return alert('❌ Hindi magkapareho ang mga password!'), false;
    if (newPass.length < 6) return alert('❌ Dapat 6 characters pataas ang password!'), false;
    
    const resetUsername = localStorage.getItem('resetUsername');
    if (!resetUsername) {
        alert('❌ Error: No account selected!');
        return false;
    }
    
    // ============================================
    // UPDATE PASSWORD IN USERS ARRAY
    // ============================================
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.user === resetUsername);
    
    if (userIndex !== -1) {
        users[userIndex].pass = newPass;
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    // Update session if current user
    if (localStorage.getItem('user') === resetUsername) {
        localStorage.setItem('pass', newPass);
    }
    
    localStorage.removeItem('verificationCode');
    localStorage.removeItem('resetUsername');
    
    alert('✅ Na-reset na ang password!\n\nPwede na kayong mag-login gamit ang bagong password.');
    showBox('loginBox');
    return false;
}

// ============================================================
// SECTION 5: PROFILE PAGE
// ============================================================

/**
 * Show toast notification
 */
function showToast(message, isError) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.className = 'toast' + (isError ? ' error' : '');
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

/**
 * Toggle password visibility (profile page)
 */
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    if (input) input.type = input.type === 'password' ? 'text' : 'password';
}

/**
 * Open edit profile modal
 */
function openEditModal() {
    const editFullname = document.getElementById('editFullname');
    const editUsername = document.getElementById('editUsername');
    const editEmail = document.getElementById('editEmail');
    const editAge = document.getElementById('editAge');
    const editBirthdate = document.getElementById('editBirthdate');
    const editAddress = document.getElementById('editAddress');
    const editSeniorId = document.getElementById('editSeniorId');
    const editCurrentPassword = document.getElementById('editCurrentPassword');
    const editNewPassword = document.getElementById('editNewPassword');
    const editConfirmPassword = document.getElementById('editConfirmPassword');
    const editModal = document.getElementById('editModal');

    if (editFullname) editFullname.value = localStorage.getItem('fullname') || '';
    if (editUsername) editUsername.value = localStorage.getItem('user') || '';
    if (editEmail) editEmail.value = localStorage.getItem('email') || '';
    if (editAge) editAge.value = localStorage.getItem('age') || '';
    if (editBirthdate) editBirthdate.value = localStorage.getItem('birthdate') || '';
    if (editAddress) editAddress.value = localStorage.getItem('address') || '';
    if (editSeniorId) editSeniorId.value = localStorage.getItem('seniorid') || '';

    // Clear password fields
    if (editCurrentPassword) editCurrentPassword.value = '';
    if (editNewPassword) editNewPassword.value = '';
    if (editConfirmPassword) editConfirmPassword.value = '';

    if (editModal) {
        editModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Close edit profile modal
 */
function closeEditModal() {
    const editModal = document.getElementById('editModal');
    if (editModal) {
        editModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/**
 * Save profile changes
 */
function saveProfile(e) {
    e.preventDefault();

    const fullname = document.getElementById('editFullname');
    const username = document.getElementById('editUsername');
    const email = document.getElementById('editEmail');
    const age = document.getElementById('editAge');
    const birthdate = document.getElementById('editBirthdate');
    const address = document.getElementById('editAddress');
    const seniorid = document.getElementById('editSeniorId');
    const currentPassword = document.getElementById('editCurrentPassword');
    const newPassword = document.getElementById('editNewPassword');
    const confirmPassword = document.getElementById('editConfirmPassword');

    if (!fullname.value.trim() || !username.value.trim() || !email.value.trim() || 
        !age.value || !address.value.trim() || !seniorid.value.trim()) {
        showToast('⚠️ Lahat ng field ay kailangan maliban sa bagong password!', true);
        return;
    }

    const storedPassword = localStorage.getItem('pass');
    if (!currentPassword.value) {
        showToast('⚠️ Kailangan ilagay ang kasalukuyang password!', true);
        return;
    }
    if (currentPassword.value !== storedPassword) {
        showToast('❌ Mali ang kasalukuyang password! Subukan ulit.', true);
        return;
    }

    if (newPassword.value) {
        if (newPassword.value !== confirmPassword.value) {
            showToast('⚠️ Hindi magkatugma ang bagong password!', true);
            return;
        }
        if (newPassword.value.length < 6) {
            showToast('⚠️ Ang bagong password ay dapat hindi bababa sa 6 characters!', true);
            return;
        }
    }

    if (parseInt(age.value) < 60) {
        showToast('⚠️ Dapat 60 years old pataas!', true);
        return;
    }

    // ============================================
    // GET CURRENT USERNAME AT USERS ARRAY
    // ============================================
    const currentUsername = localStorage.getItem('user');
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.user === currentUsername);
    
    if (userIndex === -1) {
        showToast('❌ Error: User not found in database!', true);
        return;
    }

    // Check if new username taken by OTHER user
    if (username.value.trim() !== currentUsername && users.some(u => u.user === username.value.trim())) {
        showToast('❌ Username na ginamit na!', true);
        return;
    }

    // ============================================
    // UPDATE USER IN ARRAY
    // ============================================
    users[userIndex].fullname = fullname.value.trim();
    users[userIndex].user = username.value.trim();
    users[userIndex].email = email.value.trim();
    users[userIndex].age = age.value;
    users[userIndex].birthdate = birthdate.value;
    users[userIndex].address = address.value.trim();
    users[userIndex].seniorid = seniorid.value.trim();
    
    if (newPassword.value) {
        users[userIndex].pass = newPassword.value;
    }

    // Save updated array
    localStorage.setItem('users', JSON.stringify(users));

    // Update session
    localStorage.setItem('user', users[userIndex].user);
    localStorage.setItem('pass', users[userIndex].pass);
    localStorage.setItem('fullname', users[userIndex].fullname);
    localStorage.setItem('age', users[userIndex].age);
    localStorage.setItem('birthdate', users[userIndex].birthdate);
    localStorage.setItem('address', users[userIndex].address);
    localStorage.setItem('seniorid', users[userIndex].seniorid);
    localStorage.setItem('email', users[userIndex].email);

    closeEditModal();
    showToast('✅ Matagumpay na na-update ang profile!');

    setTimeout(() => {
        updateNav();
        loadProfile();
    }, 300);
}

/**
 * Open Senior ID Card in new tab
 */
function openSeniorIdCard() {
    const fullname = localStorage.getItem('fullname') || 'Hindi Kilala';
    const seniorid = localStorage.getItem('seniorid') || 'SC000000000';
    const address = localStorage.getItem('address') || 'N/A';
    const age = localStorage.getItem('age') || '60';

    const params = new URLSearchParams({
        name: fullname,
        id: seniorid,
        address: address,
        age: age
    });

    window.open('id_card.html?' + params.toString(), '_blank');
}

/**
 * Open ID Card modal
 */
function openIdCardModal() {
    const fullname = localStorage.getItem('fullname') || 'Hindi Kilala';
    const username = localStorage.getItem('user') || 'user';
    const email = localStorage.getItem('email') || 'N/A';
    const age = localStorage.getItem('age') || 'N/A';
    const address = localStorage.getItem('address') || 'N/A';
    const seniorid = localStorage.getItem('seniorid') || 'N/A';

    const initials = fullname.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

    // Populate ID card
    const idCardInitials = document.getElementById('idCardInitials');
    const idCardName = document.getElementById('idCardName');
    const idCardUsername = document.getElementById('idCardUsername');
    const idCardSeniorId = document.getElementById('idCardSeniorId');
    const idCardAge = document.getElementById('idCardAge');
    const idCardAddress = document.getElementById('idCardAddress');
    const idCardEmail = document.getElementById('idCardEmail');
    const idCardBarcode = document.getElementById('idCardBarcode');
    const idCardBarcodeText = document.getElementById('idCardBarcodeText');
    const idCardValidUntil = document.getElementById('idCardValidUntil');
    const idCardModal = document.getElementById('idCardModal');

    if (idCardInitials) idCardInitials.textContent = initials;
    if (idCardName) idCardName.textContent = fullname;
    if (idCardUsername) idCardUsername.textContent = '@' + username;
    if (idCardSeniorId) idCardSeniorId.textContent = seniorid;
    if (idCardAge) idCardAge.textContent = age + ' years old';
    if (idCardAddress) idCardAddress.textContent = address;
    if (idCardEmail) idCardEmail.textContent = email;

    // Generate barcode-like text
    if (idCardBarcode) idCardBarcode.textContent = '*' + seniorid.replace(/-/g, '') + '*';
    if (idCardBarcodeText) idCardBarcodeText.textContent = seniorid;

    // Valid until (1 year from now)
    const validDate = new Date();
    validDate.setFullYear(validDate.getFullYear() + 1);
    if (idCardValidUntil) {
        idCardValidUntil.textContent = validDate.toLocaleDateString('tl-PH', {
            year: 'numeric', month: 'long', day: 'numeric'
        });
    }

    if (idCardModal) {
        idCardModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Close ID Card modal
 */
function closeIdCardModal() {
    const idCardModal = document.getElementById('idCardModal');
    if (idCardModal) {
        idCardModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/**
 * Print ID Card from modal
 */
function printIdCard() {
    const bootstrapIdCard = document.getElementById('bootstrapIdCard');
    if (!bootstrapIdCard) return;
    
    const printContent = bootstrapIdCard.innerHTML;
    const originalContent = document.body.innerHTML;

    document.body.innerHTML = `
        <div style="max-width: 400px; margin: 0 auto; padding: 20px;">
            ${printContent}
        </div>
    `;
    window.print();
    document.body.innerHTML = originalContent;

    // Re-initialize after print
    setTimeout(() => {
        updateNav();
        loadProfile();
        location.reload();
    }, 100);
}

/**
 * Download ID Card as SVG
 */
function downloadIdCard() {
    const idCard = document.getElementById('bootstrapIdCard');
    if (!idCard) return;

    const svgData = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="600">
        <foreignObject width="100%" height="100%">
            <div xmlns="http://www.w3.org/1999/xhtml">
                ${idCard.outerHTML}
            </div>
        </foreignObject>
    </svg>`;

    const svgBlob = new Blob([svgData], {type: 'image/svg+xml;charset=utf-8'});
    const url = URL.createObjectURL(svgBlob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'Senior-Citizen-ID-' + (localStorage.getItem('user') || 'user') + '.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast('✅ ID Card downloaded!');
}

/**
 * Get birthday information
 */
function getBirthdayInfo() {
    const birthdate = localStorage.getItem('birthdate'); // format: YYYY-MM-DD
    if (!birthdate) return null;
    
    const today = new Date();
    const birth = new Date(birthdate);
    const thisYear = today.getFullYear();
    
    // Calculate next birthday
    let nextBirthday = new Date(thisYear, birth.getMonth(), birth.getDate());
    nextBirthday.setHours(0,0,0,0); // Normalize time
    if (nextBirthday < today) {
        nextBirthday.setFullYear(thisYear + 1);
    }
    
    // Calculate age
    let age = thisYear - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    // Check if birthday today
    const isBirthdayToday = today.getMonth() === birth.getMonth() && today.getDate() === birth.getDate();
    
    // Days until birthday
    const diffTime = nextBirthday - today;
    const daysUntil = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return {
        birthdate: birthdate,
        age: age,
        isToday: isBirthdayToday,
        daysUntil: daysUntil,
        nextBirthday: nextBirthday.toLocaleDateString('tl-PH', { month: 'long', day: 'numeric' })
    };
}

/**
 * Get birthday badge HTML
 */
function getBirthdayBadge() {
    const info = getBirthdayInfo();
    if (!info) return '';
    
    if (info.isToday) {
        return `<div style="background: linear-gradient(135deg, #f1c40f, #e67e22); color: white; padding: 10px 20px; border-radius: 20px; font-weight: 700; text-align: center; margin-bottom: 15px; animation: pulse 2s infinite;">🎂 Maligayang Kaarawan! ${info.age} years old ka na!</div>`;
    } else if (info.daysUntil <= 7) {
        return `<div style="background: linear-gradient(135deg, #e74c3c, #c0392b); color: white; padding: 10px 20px; border-radius: 20px; font-weight: 600; text-align: center; margin-bottom: 15px;">🎉 ${info.daysUntil} araw na lang, kaarawan mo na! (${info.nextBirthday})</div>`;
    }
    return `<div style="background: rgba(255,255,255,0.1); padding: 8px 15px; border-radius: 15px; font-size: 13px; text-align: center; margin-bottom: 15px; opacity: 0.9;">🎂 Next Birthday: ${info.nextBirthday} • Magiging ${info.age + 1} years old</div>`;
}

/**
 * Load profile page content
 */
function loadProfile() {
    const mainContent = document.getElementById('mainContent');
    if (!mainContent) return;
    
    const isLoggedIn = localStorage.getItem('loggedIn');

    if (!isLoggedIn) {
        mainContent.innerHTML = `
            <div class="not-logged">
                <div class="not-logged-icon">🔒</div>
                <h2>Hindi Naka-login</h2>
                <p>Kailangan mong mag-login muna para makita ang iyong profile at mga detalye.</p>
                <a href="login.html?redirect=profile.html" class="btn-primary">🔐 Mag-Login</a>
            </div>
        `;
        return;
    }

    // Get user data from localStorage
    const fullname = localStorage.getItem('fullname') || 'Hindi Kilala';
    const username = localStorage.getItem('user') || 'user';
    const email = localStorage.getItem('email') || 'N/A';
    const age = localStorage.getItem('age') || 'N/A';
    const address = localStorage.getItem('address') || 'N/A';
    const seniorid = localStorage.getItem('seniorid') || 'N/A';

    // Generate initials
    const initials = fullname.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

    // Generate member since date
    const memberSince = localStorage.getItem('memberSince') || new Date().toLocaleDateString('tl-PH', {
        year: 'numeric', month: 'long', day: 'numeric'
    });

    // Format birthdate
    let birthdateDisplay = 'N/A';
    const storedBirthdate = localStorage.getItem('birthdate');
    if (storedBirthdate) {
        birthdateDisplay = new Date(storedBirthdate + 'T00:00:00').toLocaleDateString('tl-PH', {
            month: 'long', day: 'numeric', year: 'numeric'
        });
    }

    mainContent.innerHTML = `
        <!-- DIGITAL ID CARD -->
        <div class="profile-section">
            <div class="id-card">
                <div class="id-header">
                    <div class="avatar">${initials}</div>
                    <div class="id-title">
                        <h2>${fullname}</h2>
                        <p>@${username} • ${email}</p>
                    </div>
                </div>

                ${getBirthdayBadge()}
                <div class="badge-container">
                    <span class="badge badge-active">🟢 Active Member</span>
                    <span class="badge badge-verified">✅ Verified</span>
                    <span class="badge badge-senior">👴 Senior Citizen</span>
                </div>

                <div class="id-number">
                    <div class="id-number-label">Senior Citizen ID Number</div>
                    <div class="id-number-value">${seniorid}</div>
                </div>
            </div>
        </div>

        <!-- PERSONAL DETAILS -->
        <div class="details-card">
            <div class="section-title">
                <div class="section-icon">📋</div>
                <h3>Mga Detalye ng Profile</h3>
            </div>

            <div class="details-grid">
                <div class="detail-item">
                    <div class="detail-label">👤 Buong Pangalan</div>
                    <div class="detail-value">${fullname}</div>
                </div>

                <div class="detail-item">
                    <div class="detail-label">🔑 Username</div>
                    <div class="detail-value">${username}</div>
                </div>

                <div class="detail-item">
                    <div class="detail-label">🎂 Edad</div>
                    <div class="detail-value">${age} taong gulang</div>
                </div>

                <div class="detail-item">
                    <div class="detail-label">📧 Email</div>
                    <div class="detail-value">${email}</div>
                </div>

                <div class="detail-item">
                    <div class="detail-label">🎂 Kaarawan</div>
                    <div class="detail-value">${birthdateDisplay}</div>
                </div>

                <div class="detail-item">
                    <div class="detail-label">🏠 Tirahan</div>
                    <div class="detail-value">${address}</div>
                </div>

                <div class="detail-item">
                    <div class="detail-label">🆔 Senior ID</div>
                    <div class="detail-value">${seniorid}</div>
                </div>
            </div>
        </div>

        <!-- QUICK ACTIONS -->
        <div class="actions-card">
            <div class="section-title">
                <div class="section-icon">⚡</div>
                <h3>Mabilis na Aksyon</h3>
            </div>

            <div class="actions-grid">
                <a href="#" class="action-btn" onclick="openEditModal(); return false;">
                    <div class="action-icon edit">✏️</div>
                    <span class="action-label">Edit Profile</span>
                </a>

                <a href="request.html" class="action-btn">
                    <div class="action-icon requests">📝</div>
                    <span class="action-label">Mga Request</span>
                </a>

                <a href="id-card.html" class="action-btn" onclick="openSeniorIdCard(); return false;">
                    <div class="action-icon download">💾</div>
                    <span class="action-label">Download Senior Citizen ID</span>
                </a>

                <a href="status.html" class="action-btn">
                    <div class="action-icon status">📊</div>
                    <span class="action-label">Status</span>
                </a>
            </div>
        </div>

        <!-- ACCOUNT SUMMARY -->
        <div class="summary-card">
            <div class="section-title">
                <div class="section-icon" style="background: linear-gradient(135deg, #f1c40f, #f39c12);">📊</div>
                <h3>Buod ng Account</h3>
            </div>

            <div class="summary-grid">
                <div class="summary-item">
                    <h4>1</h4>
                    <p>Account Created</p>
                </div>
                <div class="summary-item">
                    <h4>0</h4>
                    <p>Active Requests</p>
                </div>
                <div class="summary-item">
                    <h4>0</h4>
                    <p>Completed</p>
                </div>
                <div class="summary-item">
                    <h4>${memberSince}</h4>
                    <p>Member Since</p>
                </div>
            </div>
        </div>
    `;
}

// Profile page event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Close edit modal on overlay click
    const editModal = document.getElementById('editModal');
    if (editModal) {
        editModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeEditModal();
            }
        });
    }

    // Close edit modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeEditModal();
        }
    });

    // Close ID card modal on overlay click
    const idCardModal = document.getElementById('idCardModal');
    if (idCardModal) {
        idCardModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeIdCardModal();
            }   
        });
    }
});

// ============================================================
// SECTION 6: REGISTER PAGE
// ============================================================

/**
 * Toggle password visibility (register page)
 */
function togglePasswords() {
    const newPass = document.getElementById('newPass');
    const confirmPass = document.getElementById('confirmPass');
    if (!newPass || !confirmPass) return;
    
    const type = newPass.type === 'password' ? 'text' : 'password';
    newPass.type = type;
    confirmPass.type = type;
}

/**
 * Handle registration (register page)
 */
function handleRegister(e) {
    e.preventDefault();

    const newPass = document.getElementById('newPass');
    const confirmPass = document.getElementById('confirmPass');
    const ageInput = document.getElementById('age');
    const birthdateInput = document.getElementById('birthdate');
    
    if (!newPass || !confirmPass || !ageInput || !birthdateInput) return false;

    const pass = newPass.value;
    const confirm = confirmPass.value;
    const age = parseInt(ageInput.value);
    const birthdate = birthdateInput.value;

    if (pass !== confirm) {
        alert('❌ Hindi magkatulad ang password!');
        return false;
    }
    if (pass.length < 6) {
        alert('❌ Ang password ay dapat hindi bababa sa 6 letra!');
        return false;
    }
    if (age < 60) {
        alert('❌ Dapat po ay 60 taong gulang pataas para makapag-register!');
        return false;
    }

    // ============================================
    // GET EXISTING USERS ARRAY - HINDI OVERWRITE!
    // ============================================
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    
    const newUserInput = document.getElementById('newUser');
    const seniorIdInput = document.getElementById('seniorId');
    const username = newUserInput ? newUserInput.value.trim() : '';
    const seniorid = seniorIdInput ? seniorIdInput.value.trim() : '';
    
    // Check duplicates
    if (users.some(u => u.user === username)) {
        alert('❌ Username "' + username + '" ay ginamit na! Pumili ng iba.');
        return false;
    }
    if (users.some(u => u.seniorid === seniorid)) {
        alert('❌ Senior ID "' + seniorid + '" ay may account na!');
        return false;
    }

    // Create new user
    const newUser = {
        user: username,
        pass: pass,
        fullname: document.getElementById('fullName') ? document.getElementById('fullName').value.trim() : '',
        age: age,
        birthdate: birthdate,
        sex: document.getElementById('sex') ? document.getElementById('sex').value : 'MALE',
        bloodtype: document.getElementById('bloodtype') ? document.getElementById('bloodtype').value : 'O+',
        nationality: document.getElementById('nationality') ? document.getElementById('nationality').value.trim() : 'FILIPINO',
        address: document.getElementById('address') ? document.getElementById('address').value.trim() : '',
        seniorid: seniorid,
        email: document.getElementById('email') ? document.getElementById('email').value.trim() : '',
        memberSince: new Date().toLocaleDateString('tl-PH', {
            year: 'numeric', month: 'long', day: 'numeric'
        })
    };

    // ============================================
    // APPEND LANG - HINDI REPLACE!
    // ============================================
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert('✅ Matagumpay na Pagrehistro!\n\nPangalan: ' + newUser.fullname + '\nSenior ID: ' + newUser.seniorid + '\n\nDadalhin ka sa login page...');

    setTimeout(function() {
        window.location.href = 'login.html';
    }, 2000);

    return false;
}

// ============================================================
// SECTION 7: REQUEST PAGE
// ============================================================

/**
 * Update needs checkboxes based on service type
 */
function updateNeeds(type) {
    const needsBox = document.getElementById('needsBox');
    if (!needsBox) return;
    
    const needs = {
        'medical': [
            'Libreng check-up',
            'Libreng gamot',
            'Laboratory test',
            'Dental services',
            'Eye check-up'
        ],
        'financial': [
            'Social pension (₱500/buwan)',
            'Burial assistance',
            'Emergency cash aid',
            'Tulong sa bills'
        ],
        'education': [
            'Health seminar',
            'Livelihood training',
            'Computer class',
            'Arts workshop'
        ],
        'transport': [
            'Sakay papuntang hospital',
            'Barangay event',
            'Grocery shopping',
            'Emergency transport'
        ],
        'food': [
            'Food pack',
            'Hot meal',
            'Nutrition supplement',
            'Special diet'
        ],
        'document': [
            'National ID Requests',
            'Senior Citizen ID Requests',
            'Brgy Certificate of Residency',
            'Brgy Certificate of Permit',
            'Brgy Certificate of Indigency',
            'Brgy Certificate of Clearance'
        ]
    };

    if (needs[type]) {
        needsBox.innerHTML = needs[type].map(need => `
            <label class="checkbox-label">
                <input type="checkbox" name="needs" value="${need}">
                ${need}
            </label>
        `).join('');
    } else {
        needsBox.innerHTML = '<p style="color: #999; font-style: italic; margin: 0; padding: 15px; background: #f5f5f5; border-radius: 12px; text-align: center;">Pumili muna ng uri ng serbisyo sa taas para makita ang mga options.</p>';
    }
}

/**
 * Submit request form
 */
function submitRequest(e) {
    e.preventDefault();
    
    // Generate reference number
    const ref = 'REF-' + Date.now().toString().slice(-6);
    
    // Get selected needs
    const selectedNeeds = [];
    document.querySelectorAll('input[name="needs"]:checked').forEach(cb => {
        selectedNeeds.push(cb.value);
    });
    
    const serviceType = document.getElementById('serviceType');
    const urgency = document.querySelector('input[name="urgency"]:checked');
    const details = document.getElementById('details');
    const fullName = document.getElementById('fullName');
    const seniorId = document.getElementById('seniorId');
    const contact = document.getElementById('contact');
    const address = document.getElementById('address');
    
    // Create request object
    const newRequest = {
        refNumber: ref,
        date: new Date().toLocaleDateString('tl-PH'),
        serviceType: serviceType ? serviceType.value : '',
        serviceName: serviceType ? serviceType.options[serviceType.selectedIndex].text : '',
        urgency: urgency ? urgency.value : 'normal',
        status: 'pending',
        details: details ? details.value : '',
        needs: selectedNeeds,
        fullName: fullName ? fullName.value : '',
        seniorId: seniorId ? seniorId.value : '',
        contact: contact ? contact.value : '',
        address: address ? address.value : ''
    };
    
    // Get existing requests
    const requests = JSON.parse(localStorage.getItem('requests') || '[]');
    
    // Add new request
    requests.push(newRequest);
    
    // Save to localStorage
    localStorage.setItem('requests', JSON.stringify(requests));
    
    // Show success modal with reference number
    const refNumber = document.getElementById('refNumber');
    const successModal = document.getElementById('successModal');
    
    if (refNumber) refNumber.textContent = ref;
    if (successModal) {
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    return false;
}

/**
 * Go to status page
 */
function goToStatus() {
    window.location.href = 'status.html';
}

// Request page initialization
document.addEventListener('DOMContentLoaded', function() {
    // Check login for request page
    if (document.getElementById('requestForm')) {
        if (!localStorage.getItem("loggedIn")) {
            alert("🔐 Kailangan mag-login muna!");
            alert('Ire-redirect kayo sa login page...');
            window.location.href = "login.html?redirect=request.html";
            return;
        }
        
        // Load user data
        const fullName = document.getElementById('fullName');
        const seniorId = document.getElementById('seniorId');
        const age = document.getElementById('age');
        const address = document.getElementById('address');
        
        if (fullName) fullName.value = localStorage.getItem('fullname') || '';
        if (seniorId) seniorId.value = localStorage.getItem('seniorid') || '';
        if (age) age.value = localStorage.getItem('age') || '';
        if (address) address.value = localStorage.getItem('address') || '';

        // Set service type from URL
        const urlParams = new URLSearchParams(window.location.search);
        const serviceType = urlParams.get('type');
        const serviceTypeSelect = document.getElementById('serviceType');
        
        if (serviceType && serviceTypeSelect) {
            serviceTypeSelect.value = serviceType;
            updateNeeds(serviceType);
        }

        // Update needs based on service type change
        if (serviceTypeSelect) {
            serviceTypeSelect.addEventListener('change', function() {
                updateNeeds(this.value);
            });
        }
    }
    
    // Close success modal on overlay click
    const successModal = document.getElementById('successModal');
    if (successModal) {
        successModal.addEventListener('click', function(e) {
            if (e.target === this) {
                goToStatus();
            }
        });
    }
});

// ============================================================
// SECTION 8: SERVICES PAGE
// ============================================================

/**
 * Request a service (redirect to request page)
 */
function requestService(type) {
    if (!localStorage.getItem('loggedIn')) {
        alert('🔐 Kailangan mag-login muna!\\n\\nDadalhin ka sa login page...');
        window.location.href = 'login.html?redirect=services.html';
        return;
    }
    window.location.href = 'request.html?type=' + type;
}

// ============================================================
// SECTION 9: STATUS PAGE
// ============================================================

// Service icons mapping
const serviceIcons = {
    'medical': '💊',
    'financial': '💰',
    'education': '🎓',
    'transport': '🚌',
    'food': '🍱',
    'document': '📄'
};

let allRequests = [];

/**
 * Load requests from localStorage
 */
function loadRequests() {
    const currentUserId = localStorage.getItem('seniorid');
    
    // Get all requests but filter by current user ONLY
    const allRequestsData = JSON.parse(localStorage.getItem('requests') || '[]');
    allRequests = allRequestsData.filter(r => 
        r.seniorId === currentUserId || r.userId === currentUserId
    );
    
    updateStats();
    displayRequests(allRequests);
}

/**
 * Update statistics counters
 */
function updateStats() {
    const pending = allRequests.filter(r => r.status === 'pending').length;
    const approved = allRequests.filter(r => r.status === 'approved').length;
    const completed = allRequests.filter(r => r.status === 'completed').length;
    
    const pendingCount = document.getElementById('pendingCount');
    const approvedCount = document.getElementById('approvedCount');
    const completedCount = document.getElementById('completedCount');
    const totalCount = document.getElementById('totalCount');
    
    if (pendingCount) pendingCount.textContent = pending;
    if (approvedCount) approvedCount.textContent = approved;
    if (completedCount) completedCount.textContent = completed;
    if (totalCount) totalCount.textContent = allRequests.length;
}

/**
 * Display requests in table
 */
function displayRequests(requests) {
    const container = document.getElementById('requestsTableContainer');
    if (!container) return;
    
    if (requests.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📭</div>
                <h3>Wala pa kayong request</h3>
                <p>Wala pa kayong nagawang service request. Mag-request na para makita dito!</p>
                <a href="services.html" class="btn-new-request">Gumawa ng Request</a>
            </div>
        `;
        return;
    }
    
    let html = `
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Reference #</th>
                        <th>Serbisyo</th>
                        <th>Petsa</th>
                        <th>Importante?</th>
                        <th>Status</th>
                        <th>Aksyon</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    requests.forEach(req => {
        const icon = serviceIcons[req.serviceType] || '📋';
        const urgencyClass = 'urgency-' + req.urgency;
        const urgencyText = req.urgency === 'normal' ? 'Normal' : 
                           req.urgency === 'urgent' ? 'Urgent' : 'Emergency';
        const statusClass = 'status-' + req.status;
        const statusText = req.status === 'pending' ? 'Naghihintay' : 
                          req.status === 'approved' ? 'Approved' : 
                          req.status === 'completed' ? 'Completed' : 'Rejected';
        
        html += `
            <tr>
                <td><span class="ref-number">${req.refNumber}</span></td>
                <td>${icon} ${req.serviceName.replace(/^[^ ]+ /, '')}</td>
                <td>${req.date}</td>
                <td><span class="urgency-badge ${urgencyClass}">${urgencyText}</span></td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td><button class="btn-view" onclick="viewDetails('${req.refNumber}')">Tingnan</button></td>
            </tr>
        `;
    });
    
    html += '</tbody></table></div>';
    container.innerHTML = html;
}

/**
 * Filter requests by status
 */
function filterRequests(status) {
    const buttons = document.querySelectorAll('.btn-filter');
    buttons.forEach(btn => btn.classList.remove('active'));
    if (event && event.target) event.target.classList.add('active');
    
    if (status === 'all') {
        displayRequests(allRequests);
    } else {
        const filtered = allRequests.filter(r => r.status === status);
        displayRequests(filtered);
    }
}

/**
 * Search requests
 */
function searchRequests() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    const query = searchInput.value.toLowerCase();
    const filtered = allRequests.filter(r => 
        r.refNumber.toLowerCase().includes(query) ||
        r.serviceName.toLowerCase().includes(query)
    );
    displayRequests(filtered);
}

/**
 * View request details in modal
 */
function viewDetails(refNumber) {
    const request = allRequests.find(r => r.refNumber === refNumber);
    if (!request) return;
    
    const statusClass = 'status-' + request.status;
    const statusText = request.status === 'pending' ? 'Naghihintay' : 
                      request.status === 'approved' ? 'Approved' : 
                      request.status === 'completed' ? 'Completed' : 'Rejected';
    
    const modalBody = document.getElementById('modalBody');
    if (modalBody) {
        modalBody.innerHTML = `
            <div class="detail-row">
                <div class="detail-label">Reference Number:</div>
                <div class="detail-value"><strong>${request.refNumber}</strong></div>
            </div>
            <div class="detail-row">
                <div class="detail-label">Uri ng Serbisyo:</div>
                <div class="detail-value">${request.serviceName}</div>
            </div>
            <div class="detail-row">
                <div class="detail-label">Petsa ng Request:</div>
                <div class="detail-value">${request.date}</div>
            </div>
            <div class="detail-row">
                <div class="detail-label">Gaano Ka-importante:</div>
                <div class="detail-value">${request.urgency.charAt(0).toUpperCase() + request.urgency.slice(1)}</div>
            </div>
            <div class="detail-row">
                <div class="detail-label">Kasalukuyang Status:</div>
                <div class="detail-value"><span class="status-badge ${statusClass}">${statusText}</span></div>
            </div>
            <div class="detail-row">
                <div class="detail-label">Detalye:</div>
                <div class="detail-value">${request.details || 'Walang karagdagang detalye.'}</div>
            </div>
            
            <div class="timeline">
                <div class="timeline-item ${request.status === 'pending' ? 'pending' : ''}">
                    <div class="timeline-date">${request.date}</div>
                    <div class="timeline-title">Request na-submit</div>
                    <div>Ang inyong request ay natanggap na at pinoproseso.</div>
                </div>
                ${request.status !== 'pending' ? `
                <div class="timeline-item">
                    <div class="timeline-date">${request.date}</div>
                    <div class="timeline-title">Request ${request.status === 'approved' ? 'Approved' : 'Completed'}</div>
                    <div>Ang inyong request ay ${request.status === 'approved' ? 'na-approve na' : 'nacomplete na'}.</div>
                </div>
                ` : ''}
            </div>
        `;
    }
    
    const detailModal = document.getElementById('detailModal');
    if (detailModal) {
        detailModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Close detail modal
 */
function closeModal() {
    const detailModal = document.getElementById('detailModal');
    if (detailModal) {
        detailModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Status page initialization
document.addEventListener('DOMContentLoaded', function() {
    // Check login for status page
    if (document.getElementById('requestsTableContainer')) {
        if (!localStorage.getItem("loggedIn")) {
            alert("🔐 Kailangan mag-login muna!");
            alert('Ire-redirect kayo sa login page...');
            window.location.href = "login.html?redirect=status.html";
            return;
        }
        loadRequests();
    }
    
    // Close detail modal on overlay click
    const detailModal = document.getElementById('detailModal');
    if (detailModal) {
        detailModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
    }
});

// ============================================================
// SECTION 10: GLOBAL INITIALIZATION
// ============================================================

/**
 * Initialize everything on page load
 */
document.addEventListener('DOMContentLoaded', function() {
    // Update navigation on all pages
    updateNav();
    
    // Load profile if on profile page
    if (document.getElementById('mainContent')) {
        loadProfile();
    }
});
