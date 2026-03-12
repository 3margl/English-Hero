// التحقق من صحة الشهادة
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const certificateId = urlParams.get('id');
    const resultDiv = document.getElementById('verification-result');
    
    if (!certificateId) {
        showError('لم يتم العثور على معرف الشهادة');
        return;
    }
    
    // البحث في الشهادات المعتمدة
    const approvedCertificates = JSON.parse(localStorage.getItem('approvedCertificates') || '[]');
    const certificate = approvedCertificates.find(c => c.id == certificateId);
    
    if (certificate) {
        showSuccess(certificate);
    } else {
        // البحث في الطلبات (للشهادات القديمة)
        const requests = JSON.parse(localStorage.getItem('certificateRequests') || '[]');
        const request = requests.find(r => r.id == certificateId && r.status === 'approved');
        
        if (request) {
            showSuccess(request);
        } else {
            showError('هذه الشهادة غير موجودة أو لم يتم اعتمادها بعد');
        }
    }
});

function showSuccess(certificate) {
    const resultDiv = document.getElementById('verification-result');
    const date = certificate.approvedDate || new Date().toLocaleString('ar-EG');
    
    resultDiv.innerHTML = `
        <div class="verification-success">
            <i class="fas fa-check-circle"></i>
            <h2>✓ شهادة صالحة ✓</h2>
            <div class="certificate-info">
                <p><strong>الاسم:</strong> ${certificate.fullname}</p>
                <p><strong>الرقم القومي:</strong> ${certificate.nationalId}</p>
                <p><strong>تاريخ الإصدار:</strong> ${date}</p>
                <p><strong>الحالة:</strong> <span style="color: #4caf50;">معتمدة رسمياً</span></p>
            </div>
            <div class="verification-message">
                <p>هذه الشهادة صادرة عن منصة English Hero وهي معتمدة وصالحة</p>
                <p>🎉 مبروك لك هذا الإنجاز! 🎉</p>
            </div>
        </div>
    `;
}

function showError(message) {
    const resultDiv = document.getElementById('verification-result');
    
    resultDiv.innerHTML = `
        <div class="verification-error">
            <i class="fas fa-times-circle"></i>
            <h2>✗ شهادة غير صالحة ✗</h2>
            <p>${message}</p>
            <p>للتحقق من صحة الشهادة، يرجى التواصل مع إدارة المنصة</p>
        </div>
    `;
}