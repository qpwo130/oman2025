// دالة لإنشاء حساب جديد
function createAccount() {
    const username = document.getElementById('new-username').value;
    const password = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const role = document.getElementById('user-role').value;
    
    // التحقق من تطابق كلمات المرور
    if (password !== confirmPassword) {
        alert('كلمات المرور غير متطابقة');
        return;
    }
    
    // التحقق من أن جميع الحقول مملوءة
    if (!username || !password || !role) {
        alert('جميع الحقول مطلوبة');
        return;
    }
    
    // في النموذج الكامل، سيتم إرسال البيانات إلى الخادم
    alert('تم إنشاء الحساب بنجاح');
    window.location.href = 'index.html';
}

// دالة لاستعادة كلمة المرور
function resetPassword() {
    const username = document.getElementById('reset-username').value;
    const newPassword = document.getElementById('reset-password').value;
    const confirmNewPassword = document.getElementById('confirm-reset-password').value;
    
    // التحقق من تطابق كلمات المرور
    if (newPassword !== confirmNewPassword) {
        alert('كلمات المرور غير متطابقة');
        return;
    }
    
    // التحقق من أن جميع الحقول مملوءة
    if (!username || !newPassword) {
        alert('جميع الحقول مطلوبة');
        return;
    }
    
    // في النموذج الكامل، سيتم إرسال البيانات إلى الخادم
    alert('تم استعادة كلمة المرور بنجاح');
    window.location.href = 'index.html';
}

// عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // ربط نموذج إنشاء الحساب بالدالة
    const createAccountForm = document.getElementById('createAccountForm');
    if (createAccountForm) {
        createAccountForm.addEventListener('submit', function(e) {
            e.preventDefault();
            createAccount();
        });
    }
    
    // ربط نموذج استعادة كلمة المرور بالدالة
    const resetPasswordForm = document.getElementById('resetPasswordForm');
    if (resetPasswordForm) {
        resetPasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            resetPassword();
        });
    }
});