// بيانات النظام
let users = [];
let customers = [];
let services = [];
let orders = [];
let expenses = [];
let equipment = [];
let offers = [];
let invoices = [];
let messages = [];
let employees = [];

// دالة لتحميل البيانات من ملفات JSON
function loadData() {
    // تحميل بيانات المستخدمين
    loadJSON('data/users.json', function(data) {
        users = data;
    });
    
    // تحميل بيانات العملاء
    loadJSON('data/customers.json', function(data) {
        customers = data;
    });
    
    // تحميل بيانات الخدمات
    loadJSON('data/services.json', function(data) {
        services = data;
    });
    
    // تحميل بيانات الطلبات
    loadJSON('data/orders.json', function(data) {
        orders = data;
        // بعد تحميل الطلبات، نقوم بتحديث العرض
        loadOrders();
    });
    
    // تحميل بيانات المصروفات
    loadJSON('data/expenses.json', function(data) {
        expenses = data;
    });
    
    // تحميل بيانات المعدات
    loadJSON('data/equipment.json', function(data) {
        equipment = data;
    });
    
    // تحميل بيانات العروض
    loadJSON('data/offers.json', function(data) {
        offers = data;
    });
    
    // تحميل بيانات الفواتير
    loadJSON('data/invoices.json', function(data) {
        invoices = data;
    });
    
    // تحميل بيانات الرسائل
    loadJSON('data/messages.json', function(data) {
        messages = data;
    });
    
    // تحميل بيانات الموظفين
    loadJSON('data/employees.json', function(data) {
        employees = data;
    });
}

// دالة مساعدة لتحميل ملفات JSON
function loadJSON(file, callback) {
    const xhr = new XMLHttpRequest();
    xhr.overrideMimeType("application/json");
    xhr.open('GET', file, true);
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            callback(JSON.parse(xhr.responseText));
        }
    };
    xhr.send(null);
}

// دالة تسجيل الدخول
function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        // إخفاء صفحة تسجيل الدخول
        document.querySelector('.login-section').style.display = 'none';
        document.querySelector('h1').style.display = 'none';
        
        // إظهار لوحة التحكم
        document.querySelector('.dashboard').style.display = 'block';
        
        // عرض اسم المستخدم ونوعه
        document.getElementById('userName').textContent = user.username;
        document.getElementById('userRole').textContent = user.role;
        
        // تهيئة لوحة التحكم حسب نوع المستخدم
        initializeDashboard(user.role);
        
        return true;
    } else {
        alert('اسم المستخدم أو كلمة المرور غير صحيحة');
        return false;
    }
}

// دالة تهيئة لوحة التحكم حسب نوع المستخدم
function initializeDashboard(role) {
    if (role === "مدير") {
        // إظهار جميع القوائم للمدير
        document.querySelectorAll('.nav-menu li').forEach(item => {
            item.style.display = 'block';
        });
    } else if (role === "عامل") {
        // إظهار القوائم المناسبة للعامل فقط
        document.getElementById('pos-menu').style.display = 'block';
        document.getElementById('customers-menu').style.display = 'block';
    }
}

// دالة تسجيل الخروج
function logout() {
    // إظهار صفحة تسجيل الدخول
    document.querySelector('.login-section').style.display = 'block';
    document.querySelector('h1').style.display = 'block';
    
    // إخفاء لوحة التحكم
    document.querySelector('.dashboard').style.display = 'none';
    
    // إعادة تعيين النموذج
    document.getElementById('loginForm').reset();
}

// دالة إظهار صفحة معينة وإخفاء الباقي
function showPage(pageId) {
    // إخفاء جميع الصفحات
    document.querySelectorAll('.page').forEach(page => {
        page.style.display = 'none';
    });
    
    // إظهار الصفحة المطلوبة
    document.getElementById(pageId).style.display = 'block';
    
    // تحميل البيانات الخاصة بالصفحة
    switch(pageId) {
        case 'customers-page':
            loadCustomers();
            break;
        case 'services-page':
            loadServices();
            break;
        case 'orders-page':
            loadOrders();
            break;
        case 'reports-page':
            loadReports();
            break;
        case 'pos-page':
            loadPOS();
            break;
        case 'offers-page':
            loadOffers();
            break;
        case 'invoices-page':
            loadInvoices();
            break;
        case 'messages-page':
            loadMessages();
            break;
        case 'employees-page':
            loadEmployees();
            break;
    }
}

// دالة إنشاء حساب جديد
function createAccount() {
    // في النموذج الأولي، سنعرض رسالة فقط
    alert('في النموذج الكامل، سيتم فتح نموذج لإنشاء حساب جديد');
}

// دالة نسيت كلمة المرور
function forgotPassword() {
    // في النموذج الأولي، سنعرض رسالة فقط
    alert('في النموذج الكامل، سيتم فتح نموذج لاستعادة كلمة المرور');
}

// دالة تحميل بيانات العملاء في الجدول
function loadCustomers() {
    const tableBody = document.querySelector('#customers-page tbody');
    tableBody.innerHTML = '';
    
    customers.forEach(customer => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${customer.id}</td>
            <td>${customer.name}</td>
            <td>${customer.phone}</td>
            <td>${customer.type}</td>
            <td>
                <button class="btn btn-primary" onclick="viewCustomer(${customer.id})">عرض</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// دالة عرض تفاصيل العميل
function viewCustomer(customerId) {
    const customer = customers.find(c => c.id == customerId);
    if (customer) {
        alert(`تفاصيل العميل:
الاسم: ${customer.name}
الهاتف: ${customer.phone}
النوع: ${customer.type}`);
    }
}

// دالة تحميل بيانات الخدمات في الجدول
function loadServices() {
    const tableBody = document.querySelector('#services-page tbody');
    tableBody.innerHTML = '';
    
    services.forEach(service => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${service.id}</td>
            <td>${service.name}</td>
            <td>${service.cost} ريال</td>
            <td>${service.price} ريال</td>
            <td>${service.price - service.cost} ريال</td>
        `;
        tableBody.appendChild(row);
    });
}

// دالة تحميل بيانات الطلبات في الجدول
function loadOrders() {
    const tableBody = document.querySelector('#orders-page tbody');
    tableBody.innerHTML = '';
    
    orders.forEach(order => {
        const customer = customers.find(c => c.id == order.customerId);
        const service = services.find(s => s.id == order.serviceId);
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${order.id}</td>
            <td>${customer ? customer.name : 'غير محدد'}</td>
            <td>${order.carType}</td>
            <td>${order.carNumber}</td>
            <td>${service ? service.name : 'غير محدد'}</td>
            <td>${order.paymentMethod}</td>
            <td>${order.status}</td>
            <td>${order.date}</td>
            <td>
                <button class="btn btn-success" onclick="markAsReady(${order.id})">جاهز</button>
                <button class="btn btn-danger" onclick="markAsDelivered(${order.id})">تم التسليم</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// دالة تحديد الطلب كجاهز
function markAsReady(orderId) {
    const order = orders.find(o => o.id == orderId);
    if (order) {
        order.status = "جاهز";
        loadOrders();
        alert('تم تحديث حالة الطلب إلى "جاهز"');
    }
}

// دالة تحديد الطلب كتم التسليم
function markAsDelivered(orderId) {
    const order = orders.find(o => o.id == orderId);
    if (order) {
        order.status = "تم التسليم";
        loadOrders();
        alert('تم تحديث حالة الطلب إلى "تم التسليم"');
    }
}

// دالة إضافة طلب جديد
function addOrder() {
    alert('في النموذج الكامل، سيتم فتح نموذج لإضافة طلب جديد');
}

// دالة تحميل بيانات نقطة البيع
function loadPOS() {
    // تحميل قائمة العملاء في قائمة الاختيار
    const customerSelect = document.getElementById('pos-customer');
    customerSelect.innerHTML = '<option value="">اختر عميل</option>';
    
    customers.forEach(customer => {
        const option = document.createElement('option');
        option.value = customer.id;
        option.textContent = customer.name;
        customerSelect.appendChild(option);
    });
    
    // تحميل قائمة الخدمات في قائمة الاختيار
    const serviceSelect = document.getElementById('pos-service');
    serviceSelect.innerHTML = '<option value="">اختر خدمة</option>';
    
    services.forEach(service => {
        const option = document.createElement('option');
        option.value = service.id;
        option.textContent = `${service.name} - ${service.price} ريال`;
        serviceSelect.appendChild(option);
    });
    
    // تحميل قائمة العروض في قائمة الاختيار
    const offerSelect = document.getElementById('pos-offer');
    offerSelect.innerHTML = '<option value="">بدون عرض</option>';
    
    offers.filter(offer => offer.isActive).forEach(offer => {
        const option = document.createElement('option');
        option.value = offer.id;
        option.textContent = `${offer.name} (${offer.discountPercentage}%)`;
        offerSelect.appendChild(option);
    });
}

// دالة حفظ طلب نقطة البيع
function savePOSOrder() {
    alert('في النموذج الكامل، سيتم حفظ الطلب الجديد');
}

// دالة تحميل بيانات التقارير
function loadReports() {
    // حساب الإحصائيات الأساسية
    const totalOrders = orders.length;
    const readyOrders = orders.filter(o => o.status === "جاهز").length;
    const deliveredOrders = orders.filter(o => o.status === "تم التسليم").length;
    const inProgressOrders = orders.filter(o => o.status === "قيد الغسيل").length;
    
    // تحديث النصوص في صفحة التقارير
    document.getElementById('total-orders').textContent = totalOrders;
    document.getElementById('ready-orders').textContent = readyOrders;
    document.getElementById('delivered-orders').textContent = deliveredOrders;
    document.getElementById('inprogress-orders').textContent = inProgressOrders;
    
    // حساب إجمالي المبيعات
    let totalSales = 0;
    orders.forEach(order => {
        const service = services.find(s => s.id == order.serviceId);
        if (service) {
            totalSales += service.price;
            // إضافة تكلفة التوصيل إذا كانت مفعلة
            if (order.delivery) totalSales += 0.5;
            // إضافة تكلفة التكييس إذا كانت مفعلة
            if (order.ac) totalSales += 0.5;
        }
    });
    
    document.getElementById('total-sales').textContent = totalSales.toFixed(2);
}

// دالة تحميل بيانات العروض في الجدول
function loadOffers() {
    const tableBody = document.querySelector('#offers-page tbody');
    tableBody.innerHTML = '';
    
    offers.forEach(offer => {
        const status = offer.isActive ? 'مفعل' : 'غير مفعل';
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${offer.id}</td>
            <td>${offer.name}</td>
            <td>${offer.description}</td>
            <td>${offer.discountPercentage}%</td>
            <td>${offer.startDate}</td>
            <td>${offer.endDate}</td>
            <td>${status}</td>
            <td>
                <button class="btn btn-primary" onclick="editOffer(${offer.id})">تعديل</button>
                <button class="btn btn-danger" onclick="deleteOffer(${offer.id})">حذف</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// دالة إضافة عرض جديد
function addOffer() {
    document.getElementById('offer-form-section').style.display = 'block';
    // إعادة تعيين النموذج
    document.getElementById('offer-form').reset();
    document.getElementById('offer-active').checked = true;
}

// دالة إلغاء إضافة عرض
function cancelOffer() {
    document.getElementById('offer-form-section').style.display = 'none';
}

// دالة حفظ العرض
function saveOffer() {
    alert('في النموذج الكامل، سيتم حفظ العرض الجديد');
    // إخفاء نموذج إضافة العرض
    document.getElementById('offer-form-section').style.display = 'none';
}

// دالة تعديل عرض
function editOffer(offerId) {
    const offer = offers.find(o => o.id == offerId);
    if (offer) {
        document.getElementById('offer-form-section').style.display = 'block';
        document.getElementById('offer-name').value = offer.name;
        document.getElementById('offer-description').value = offer.description;
        document.getElementById('offer-discount').value = offer.discountPercentage;
        document.getElementById('offer-start-date').value = offer.startDate;
        document.getElementById('offer-end-date').value = offer.endDate;
        document.getElementById('offer-active').checked = offer.isActive;
    }
}

// دالة حذف عرض
function deleteOffer(offerId) {
    if (confirm('هل أنت متأكد من حذف هذا العرض؟')) {
        alert('في النموذج الكامل، سيتم حذف العرض');
    }
}

// دالة تحميل بيانات الفواتير في الجدول
function loadInvoices() {
    const tableBody = document.querySelector('#invoices-page tbody');
    tableBody.innerHTML = '';
    
    invoices.forEach(invoice => {
        const customer = customers.find(c => c.id == invoice.customerId);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${invoice.id}</td>
            <td>${customer ? customer.name : 'غير محدد'}</td>
            <td>${invoice.date}</td>
            <td>${invoice.totalAmount} ريال</td>
            <td>${invoice.status}</td>
            <td>
                <button class="btn btn-primary" onclick="viewInvoice(${invoice.id})">عرض</button>
                <button class="btn btn-success" onclick="printInvoice(${invoice.id})">طباعة</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// دالة عرض تفاصيل الفاتورة
function viewInvoice(invoiceId) {
    const invoice = invoices.find(i => i.id == invoiceId);
    if (invoice) {
        let itemsDetails = '';
        invoice.items.forEach(item => {
            const service = services.find(s => s.id == item.serviceId);
            itemsDetails += `\n- ${service ? service.name : 'خدمة غير محددة'}: ${item.quantity} × ${item.price} ريال`;
        });
        
        alert(`تفاصيل الفاتورة:
رقم الفاتورة: ${invoice.id}
التاريخ: ${invoice.date}
العميل: ${customers.find(c => c.id == invoice.customerId)?.name || 'غير محدد'}
العناصر:${itemsDetails}
المبلغ الإجمالي: ${invoice.totalAmount} ريال
الحالة: ${invoice.status}
طريقة الدفع: ${invoice.paymentMethod}`);
    }
}

// دالة طباعة الفاتورة
function printInvoice(invoiceId) {
    alert('في النموذج الكامل، سيتم طباعة الفاتورة');
}

// دالة إضافة فاتورة جديدة
function addInvoice() {
    alert('في النموذج الكامل، سيتم فتح نموذج لإضافة فاتورة جديدة');
}

// دالة تحميل بيانات الرسائل في الجدول
function loadMessages() {
    const tableBody = document.querySelector('#messages-page tbody');
    tableBody.innerHTML = '';
    
    messages.forEach(message => {
        // تقليص عرض المحتوى ليناسب الجدول
        const shortContent = message.content.length > 50 ? 
            message.content.substring(0, 50) + '...' : message.content;
            
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${message.id}</td>
            <td>${message.name}</td>
            <td>${shortContent}</td>
            <td>${message.type}</td>
            <td>
                <button class="btn btn-primary" onclick="editMessage(${message.id})">تعديل</button>
                <button class="btn btn-danger" onclick="deleteMessage(${message.id})">حذف</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// دالة إضافة قالب رسالة جديد
function addMessage() {
    document.getElementById('message-form-section').style.display = 'block';
    // إعادة تعيين النموذج
    document.getElementById('message-form').reset();
}

// دالة إلغاء إضافة رسالة
function cancelMessage() {
    document.getElementById('message-form-section').style.display = 'none';
}

// دالة حفظ القالب
function saveMessage() {
    alert('في النموذج الكامل، سيتم حفظ قالب الرسالة الجديد');
    // إخفاء نموذج إضافة الرسالة
    document.getElementById('message-form-section').style.display = 'none';
}

// دالة تعديل قالب رسالة
function editMessage(messageId) {
    const message = messages.find(m => m.id == messageId);
    if (message) {
        document.getElementById('message-form-section').style.display = 'block';
        document.getElementById('message-name').value = message.name;
        document.getElementById('message-content').value = message.content;
        document.getElementById('message-type').value = message.type;
    }
}

// دالة حذف قالب رسالة
function deleteMessage(messageId) {
    if (confirm('هل أنت متأكد من حذف هذا القالب؟')) {
        alert('في النموذج الكامل، سيتم حذف القالب');
    }
}

// دالة تحميل بيانات الموظفين في الجدول
function loadEmployees() {
    const tableBody = document.querySelector('#employees-page tbody');
    tableBody.innerHTML = '';
    
    // حساب إجمالي الرواتب
    let totalSalaries = 0;
    employees.forEach(employee => {
        totalSalaries += employee.salary;
    });
    
    // تحديث إجمالي الرواتب
    document.querySelector('#employees-page .stat-card:nth-child(2) p').textContent = 
        totalSalaries.toFixed(2) + ' ريال';
    
    // العثور على الموظف المثالي (الأعلى نقاطاً)
    const bestEmployee = employees.reduce((prev, current) => 
        (prev.points > current.points) ? prev : current);
    
    // تحديث الموظف المثالي
    document.querySelector('#employees-page .stat-card:nth-child(3) p').textContent = 
        bestEmployee.name;
    
    // تحديث عدد الموظفين
    document.querySelector('#employees-page .stat-card:nth-child(1) p').textContent = 
        employees.length;
    
    // تحميل بيانات الموظفين في الجدول
    employees.forEach(employee => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.salary} ريال</td>
            <td>${employee.points}</td>
            <td>
                <button class="btn btn-primary" onclick="editEmployee(${employee.id})">تعديل</button>
                <button class="btn btn-success" onclick="addPoints(${employee.id})">إضافة نقاط</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
    
    // تحميل قائمة الموظفين في نموذج إضافة النقاط
    const employeeSelect = document.querySelector('#points-form select');
    employeeSelect.innerHTML = '<option value="">اختر موظف</option>';
    
    employees.forEach(employee => {
        const option = document.createElement('option');
        option.value = employee.id;
        option.textContent = employee.name;
        employeeSelect.appendChild(option);
    });
}

// دالة تعديل بيانات موظف
function editEmployee(employeeId) {
    const employee = employees.find(e => e.id == employeeId);
    if (employee) {
        alert(`تعديل بيانات الموظف:
الاسم: ${employee.name}
الراتب: ${employee.salary} ريال
النقاط: ${employee.points}
الوظيفة: ${employee.position}`);
    }
}

// دالة إضافة نقاط لموظف
function addPoints(employeeId) {
    const employee = employees.find(e => e.id == employeeId);
    if (employee) {
        const points = prompt('أدخل عدد النقاط المراد إضافتها:', '10');
        if (points !== null && !isNaN(points)) {
            employee.points += parseInt(points);
            loadEmployees();
            alert('تمت إضافة النقاط بنجاح');
        }
    }
}

// عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تحميل البيانات من ملفات JSON
    loadData();
    
    // ربط نموذج تسجيل الدخول بالدالة
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        login();
    });
    
    // ربط زر تسجيل الخروج
    document.getElementById('logoutBtn').addEventListener('click', function() {
        logout();
    });
    
    // ربط قائمة التنقل
    document.querySelectorAll('.nav-menu li').forEach(item => {
        item.addEventListener('click', function() {
            const pageId = this.getAttribute('data-page');
            if (pageId) {
                showPage(pageId);
            }
        });
    });
    
    // ربط أزرار الحفظ في نموذج نقطة البيع
    document.getElementById('savePosOrder').addEventListener('click', function() {
        savePOSOrder();
    });
});