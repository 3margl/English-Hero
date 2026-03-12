// بيانات تسجيل الدخول
const ADMIN_CREDENTIALS = {
    username: 'omar',
    password: 'userisomarqwaz'
};

// عرض طلبات الشهادات
function displayCertificateRequests() {
    const requests = JSON.parse(localStorage.getItem('certificateRequests') || '[]');
    const listElement = document.getElementById('certificates-list');
    const pendingCount = document.getElementById('pending-count');
    const approvedCount = document.getElementById('approved-count');
    
    if (!listElement) return;
    
    // تحديث الإحصائيات
    const pending = requests.filter(r => r.status === 'pending').length;
    const approved = requests.filter(r => r.status === 'approved').length;
    
    if (pendingCount) pendingCount.textContent = pending;
    if (approvedCount) approvedCount.textContent = approved;
    
    // عرض الجدول
    listElement.innerHTML = '';
    
    if (requests.length === 0) {
        listElement.innerHTML = '<tr><td colspan="6" style="text-align: center;">لا توجد طلبات حتى الآن</td></tr>';
        return;
    }
    
    requests.sort((a, b) => new Date(b.date) - new Date(a.date)).forEach(request => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${request.date}</td>
            <td>${request.fullname}</td>
            <td>${request.nationalId}</td>
            <td>${request.contact}</td>
            <td>
                <span class="status-badge ${request.status === 'approved' ? 'status-approved' : 'status-pending'}">
                    ${request.status === 'approved' ? 'تمت الموافقة' : 'قيد المراجعة'}
                </span>
            </td>
            <td>
                <button class="action-btn view-btn" onclick="previewCertificate('${request.id}')">
                    <i class="fas fa-eye"></i> عرض
                </button>
                ${request.status === 'pending' ? 
                    `<button class="action-btn approve-btn" onclick="approveCertificate('${request.id}')">
                        <i class="fas fa-check"></i> موافقة
                    </button>` : ''}
            </td>
        `;
        listElement.appendChild(row);
    });
}

// معاينة الشهادة
window.previewCertificate = function(requestId) {
    const requests = JSON.parse(localStorage.getItem('certificateRequests') || '[]');
    const request = requests.find(r => r.id == requestId);
    
    if (!request) return;
    
    const certificateContent = generateCertificateHTML(request);
    document.getElementById('preview-certificate-content').innerHTML = certificateContent;
    
    // تخزين ID الطلب الحالي
    document.getElementById('approve-certificate-btn').setAttribute('data-request-id', requestId);
    
    document.getElementById('certificate-preview-modal').style.display = 'flex';
    
    // إنشاء QR code
    setTimeout(() => {
        generateQRCode(request);
    }, 100);
};

// الموافقة على الشهادة
window.approveCertificate = function(requestId) {
    const requests = JSON.parse(localStorage.getItem('certificateRequests') || '[]');
    const requestIndex = requests.findIndex(r => r.id == requestId);
    
    if (requestIndex === -1) return;
    
    // تحديث الحالة
    requests[requestIndex].status = 'approved';
    requests[requestIndex].approvedDate = new Date().toLocaleString('ar-EG');
    
    localStorage.setItem('certificateRequests', JSON.stringify(requests));
    
    // حفظ الشهادة للمستخدم
    const approvedCertificates = JSON.parse(localStorage.getItem('approvedCertificates') || '[]');
    approvedCertificates.push({
        ...requests[requestIndex],
        certificateId: generateCertificateId()
    });
    localStorage.setItem('approvedCertificates', JSON.stringify(approvedCertificates));
    
    alert('تمت الموافقة على الشهادة بنجاح!');
    
    // إغلاق المودال وتحديث العرض
    document.getElementById('certificate-preview-modal').style.display = 'none';
    displayCertificateRequests();
};

// إنشاء كود QR
function generateQRCode(request) {
    const qrContainer = document.getElementById('qr-code-container');
    if (!qrContainer) return;
    
    qrContainer.innerHTML = '';
    
    const verificationUrl = `https://3margl.github.io/English-Hero/verify.html?id=${request.id}`;
    
    // استخدام مكتبة QRCode إذا كانت متوفرة
    if (typeof QRCode !== 'undefined') {
        new QRCode(qrContainer, {
            text: verificationUrl,
            width: 150,
            height: 150
        });
    } else {
        // إنشاء QR code بسيط كنص
        qrContainer.innerHTML = `<div class="simple-qr">🔳 QR Code للتحقق<br><small>${verificationUrl}</small></div>`;
    }
}

// إنشاء HTML الشهادة
function generateCertificateHTML(request) {
    const date = new Date().toLocaleDateString('ar-EG');
    const certificateId = generateCertificateId();
    
    return `
        <div class="certificate" id="certificate-${request.id}">
            <h1>🏆 English Hero 🏆</h1>
            <h2>شهادة إتمام</h2>
            <div class="student-name">${request.fullname}</div>
            <div class="national-id">الرقم القومي: ${request.nationalId}</div>
            <div class="message">
                نشهد بأن المستخدم المذكور أعلاه قد أكمل بنجاح جميع مراحل<br>
                <strong>English Hero</strong> لتعليم اللغة الإنجليزية من الصفر حتى الاحتراف<br>
                وذلك بتفوق واجتهاد
            </div>
            <div class="message" style="color: #ffd700; font-size: 1.5rem;">
                ★ ★ ★ ★ ★
            </div>
            <div class="message">
                نتمنى له دوام التوفيق والنجاح في مسيرته التعليمية
            </div>
            <div class="qr-code" id="qr-code-container"></div>
            <div class="date">
                تاريخ الإصدار: ${date}<br>
                رقم الشهادة: ${certificateId}
            </div>
        </div>
    `;
}

// توليد رقم شهادة فريد
function generateCertificateId() {
    return 'EH-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// تسجيل الدخول
document.getElementById('admin-login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        document.getElementById('login-section').style.display = 'none';
        document.getElementById('admin-panel').style.display = 'block';
        displayCertificateRequests();
    } else {
        alert('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
});

// تسجيل الخروج
document.getElementById('logout-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('login-section').style.display = 'flex';
    document.getElementById('admin-panel').style.display = 'none';
    document.getElementById('admin-login-form').reset();
});

// الموافقة من خلال زر في المودال
document.getElementById('approve-certificate-btn')?.addEventListener('click', function() {
    const requestId = this.getAttribute('data-request-id');
    if (requestId) {
        approveCertificate(requestId);
    }
});

// إغلاق المودال
document.querySelectorAll('.close').forEach(btn => {
    btn.addEventListener('click', function() {
        this.closest('.modal').style.display = 'none';
    });
});

// النقر خارج المودال
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
});

// التحقق من الجلسة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // عرض طلبات الشهادات إذا كان مسجل الدخول
    if (document.getElementById('admin-panel').style.display === 'block') {
        displayCertificateRequests();
    }
});