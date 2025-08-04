// بيانات الاعتماد الافتراضية
const VIP_USER = {
    username: "vip",
    password: "1"
};

// انتظار تحميل DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('تم تحميل الصفحة بنجاح');
    
    // العناصر
    const loginForm = document.getElementById('loginForm');
    const dashboard = document.createElement('div');
    dashboard.className = 'dashboard';
    document.body.appendChild(dashboard);

    // معالجة تسجيل الدخول
    if (loginForm) {
        console.log('تم العثور على نموذج تسجيل الدخول');
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('تم الضغط على تسجيل الدخول');
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            console.log('اسم المستخدم:', username);
            console.log('كلمة المرور:', password);
            
            if (username === VIP_USER.username && password === VIP_USER.password) {
                console.log('تسجيل الدخول كمسؤول');
                showDashboard(true);
            } else {
                console.log('تسجيل الدخول كزائر');
                showDashboard(false);
            }
        });
    } else {
        console.error('لم يتم العثور على نموذج تسجيل الدخول');
    }

    // معالجة إنشاء الحساب
    const createAccountForm = document.getElementById('createAccountForm');
    if (createAccountForm) {
        createAccountForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('newUsername').value;
            const email = document.getElementById('newEmail').value;
            const password = document.getElementById('newPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (password !== confirmPassword) {
                alert('كلمات المرور غير متطابقة!');
                return;
            }
            
            if (password.length < 6) {
                alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل!');
                return;
            }
            
            // هنا يمكنك إضافة الكود لحفظ البيانات في قاعدة البيانات
            alert('تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول.');
            closeModal('createAccountModal');
            createAccountForm.reset();
        });
    }

    // إغلاق النوافذ المنبثقة عند النقر خارجها
    window.onclick = function(event) {
        const createModal = document.getElementById('createAccountModal');
        const contactModal = document.getElementById('contactModal');
        
        if (event.target === createModal) {
            createModal.style.display = 'none';
        }
        if (event.target === contactModal) {
            contactModal.style.display = 'none';
        }
    }
});

// وظائف النوافذ المنبثقة
function showCreateAccount() {
    document.getElementById('createAccountModal').style.display = 'block';
}

function showContactInfo() {
    document.getElementById('contactModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function showDashboard(isAdmin) {
    console.log('عرض لوحة التحكم، مسؤول:', isAdmin);
    const loginContainer = document.querySelector('.login-container');
    const dashboard = document.querySelector('.dashboard');
    
    if (loginContainer) loginContainer.style.display = 'none';
    if (dashboard) {
        dashboard.style.display = 'block';
        
        if (isAdmin) {
            renderAdminDashboard();
        } else {
            renderGuestDashboard();
        }
    }
}

function renderAdminDashboard() {
    const dashboard = document.querySelector('.dashboard');
    if (!dashboard) return;
    
    dashboard.innerHTML = `
        <header>
            <div class="logo-section">
                <i class="fas fa-building fa-3x logo-icon"></i>
                <h1>لوحة تحكم <span>الصيرفي دوبلكس</span></h1>
                <p><i class="fas fa-user-shield"></i> مرحبًا بك، مسؤول VIP</p>
            </div>
        </header>
        
        <div class="admin-controls">
            <h2><i class="fas fa-tools"></i> أدوات الإدارة</h2>
            <button id="addProperty"><i class="fas fa-plus"></i> إضافة عقار جديد</button>
            <button id="manageProperties"><i class="fas fa-edit"></i> إدارة العقارات</button>
            <button id="viewStats"><i class="fas fa-chart-bar"></i> الإحصائيات</button>
            <button id="logout"><i class="fas fa-sign-out-alt"></i> تسجيل الخروج</button>
        </div>
        
        <h2><i class="fas fa-home"></i> العقارات المتاحة</h2>
        <div class="properties-grid" id="propertiesGrid">
            <!-- سيتم إضافة العقارات هنا عبر JavaScript -->
        </div>
    `;
    
    // إضافة معالجات الأحداث للأزرار
    document.getElementById('addProperty').addEventListener('click', addNewProperty);
    document.getElementById('manageProperties').addEventListener('click', manageProperties);
    document.getElementById('viewStats').addEventListener('click', viewStats);
    document.getElementById('logout').addEventListener('click', logout);
    
    // تحميل العقارات
    loadProperties();
}

function renderGuestDashboard() {
    const dashboard = document.querySelector('.dashboard');
    if (!dashboard) return;
    
    dashboard.innerHTML = `
        <header>
            <div class="logo-section">
                <i class="fas fa-building fa-3x logo-icon"></i>
                <h1>مرحبًا بكم في <span>الصيرفي دوبلكس</span></h1>
                <p><i class="fas fa-eye"></i> عرض العقارات المتاحة</p>
            </div>
            <button id="logout"><i class="fas fa-sign-out-alt"></i> تسجيل الخروج</button>
        </header>
        
        <h2><i class="fas fa-home"></i> العقارات المتاحة</h2>
        <div class="properties-grid" id="propertiesGrid">
            <!-- سيتم إضافة العقارات هنا عبر JavaScript -->
        </div>
    `;
    
    document.getElementById('logout').addEventListener('click', logout);
    loadProperties();
}

function loadProperties() {
    // جلب البيانات من localStorage أولاً
    let properties = JSON.parse(localStorage.getItem('properties') || '[]');
    
    // إضافة العقارات الافتراضية إذا لم تكن موجودة
    if (properties.length === 0) {
        properties = [
            {
                id: 1,
                title: "فيلا فاخرة",
                description: "فيلا بمساحة 400 م² بحديقة خاصة وحمام سباحة",
                price: "5,000,000 جنيه",
                location: "القاهرة الجديدة",
                image: "villa.jpg",
                features: ["4 غرف نوم", "3 حمامات", "مطبخ مجهز", "حديقة خاصة"]
            },
            {
                id: 2,
                title: "شقة دوبلكس",
                description: "دوبلكس بمساحة 220 م² بإطلالة على النيل",
                price: "3,200,000 جنيه",
                location: "الزمالك",
                image: "duplex.jpg",
                features: ["3 غرف نوم", "2 حمامات", "مطبخ مفتوح", "إطلالة على النيل"]
            },
            {
                id: 3,
                title: "شقة مميزة",
                description: "شقة بمساحة 180 م² في برج فاخر",
                price: "2,800,000 جنيه",
                location: "مدينة نصر",
                image: "apartment.jpg",
                features: ["3 غرف نوم", "2 حمامات", "مطبخ مجهز", "مصعد خاص"]
            }
        ];
        
        // حفظ العقارات الافتراضية
        localStorage.setItem('properties', JSON.stringify(properties));
    }
    
    const grid = document.getElementById('propertiesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    properties.forEach(property => {
        const card = document.createElement('div');
        card.className = 'property-card';
        card.innerHTML = `
            <img src="images/${property.image}" alt="${property.title}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzQ5OGRiIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Zhtin2YbYqiDYp9mE2YHZitivPC90ZXh0Pjwvc3ZnPg=='">
            <div class="property-info">
                <h3><i class="fas fa-home"></i> ${property.title}</h3>
                <p><i class="fas fa-info-circle"></i> ${property.description}</p>
                <p><i class="fas fa-tag"></i> <strong>السعر:</strong> ${property.price}</p>
                <p><i class="fas fa-map-marker-alt"></i> <strong>الموقع:</strong> ${property.location}</p>
                <div class="property-features">
                    <h4><i class="fas fa-star"></i> المميزات:</h4>
                    <ul>
                        ${property.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                    </ul>
                </div>
                <button class="contact-property" onclick="contactAboutProperty('${property.title}')">
                    <i class="fas fa-phone"></i> استفسر عن هذا العقار
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function addNewProperty() {
    // إنشاء نافذة منبثقة لإضافة عقار جديد
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 600px;">
            <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <h2><i class="fas fa-plus"></i> إضافة عقار جديد</h2>
            <form id="addPropertyForm">
                <div class="input-group">
                    <label for="propertyTitle"><i class="fas fa-home"></i> عنوان العقار:</label>
                    <input type="text" id="propertyTitle" required>
                </div>
                <div class="input-group">
                    <label for="propertyDescription"><i class="fas fa-info-circle"></i> وصف العقار:</label>
                    <textarea id="propertyDescription" rows="3" required></textarea>
                </div>
                <div class="input-group">
                    <label for="propertyPrice"><i class="fas fa-tag"></i> السعر:</label>
                    <input type="text" id="propertyPrice" required>
                </div>
                <div class="input-group">
                    <label for="propertyLocation"><i class="fas fa-map-marker-alt"></i> الموقع:</label>
                    <input type="text" id="propertyLocation" required>
                </div>
                <div class="input-group">
                    <label for="propertyImages"><i class="fas fa-images"></i> صور العقار (حتى 20 صورة):</label>
                    <input type="file" id="propertyImages" multiple accept="image/*" max="20">
                    <small>يمكنك اختيار حتى 20 صورة</small>
                </div>
                <div class="input-group">
                    <label for="propertyFeatures"><i class="fas fa-star"></i> المميزات (افصل بين كل ميزة بفاصلة):</label>
                    <input type="text" id="propertyFeatures" placeholder="مثال: 3 غرف نوم، 2 حمامات، مطبخ مجهز">
                </div>
                <button type="submit"><i class="fas fa-save"></i> إضافة العقار</button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // معالجة النموذج
    const form = document.getElementById('addPropertyForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('propertyTitle').value;
        const description = document.getElementById('propertyDescription').value;
        const price = document.getElementById('propertyPrice').value;
        const location = document.getElementById('propertyLocation').value;
        const features = document.getElementById('propertyFeatures').value.split(',').map(f => f.trim());
        const images = document.getElementById('propertyImages').files;
        
        // معالجة الصور
        const imageNames = [];
        for (let i = 0; i < Math.min(images.length, 20); i++) {
            const file = images[i];
            const fileName = `property_${Date.now()}_${i}.${file.name.split('.').pop()}`;
            imageNames.push(fileName);
            
            // حفظ الصورة (في الواقع ستحتاج لرفعها لخادم)
            console.log('تم اختيار الصورة:', fileName);
        }
        
        // إضافة العقار للقائمة
        const newProperty = {
            id: Date.now(),
            title: title,
            description: description,
            price: price,
            location: location,
            image: imageNames[0] || 'default.jpg',
            features: features
        };
        
        // حفظ في localStorage (مؤقت)
        let properties = JSON.parse(localStorage.getItem('properties') || '[]');
        properties.push(newProperty);
        localStorage.setItem('properties', JSON.stringify(properties));
        
        alert('تمت إضافة العقار بنجاح!');
        modal.remove();
        loadProperties();
    });
    
    // إغلاق النافذة عند النقر خارجها
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function manageProperties() {
    alert("سيتم إضافة صفحة إدارة العقارات قريباً!");
}

function viewStats() {
    alert("سيتم إضافة صفحة الإحصائيات قريباً!");
}

function contactAboutProperty(propertyTitle) {
    showContactInfo();
    // يمكنك إضافة معلومات إضافية عن العقار المحدد
    setTimeout(() => {
        const contactInfo = document.querySelector('.contact-info');
        if (contactInfo) {
            const propertyInfo = document.createElement('div');
            propertyInfo.className = 'contact-item';
            propertyInfo.innerHTML = `
                <i class="fas fa-home"></i>
                <span>استفسار عن: ${propertyTitle}</span>
            `;
            contactInfo.appendChild(propertyInfo);
        }
    }, 100);
}

function logout() {
    const dashboard = document.querySelector('.dashboard');
    const loginContainer = document.querySelector('.login-container');
    const loginForm = document.getElementById('loginForm');
    
    if (dashboard) dashboard.style.display = 'none';
    if (loginContainer) loginContainer.style.display = 'block';
    if (loginForm) loginForm.reset();
}