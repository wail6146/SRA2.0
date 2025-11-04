// متغيرات النموذج
let currentStep = 1;
const totalSteps = 4;
let selectedCourse = null;
let selectedLevel = null;
let formState = {
    files: {},
    paymentMethod: null
};

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
    setupEventListeners();
});

// تهيئة النموذج
function initializeForm() {
    showStep(currentStep);
    updateProgressBar();
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // أزرار التنقل
    const nextButtons = document.querySelectorAll('.btn-next');
    const prevButtons = document.querySelectorAll('.btn-prev');
    const submitButton = document.querySelector('.btn-submit');
    
    nextButtons.forEach(btn => {
        btn.addEventListener('click', nextStep);
    });
    
    prevButtons.forEach(btn => {
        btn.addEventListener('click', prevStep);
    });
    
    if (submitButton) {
        submitButton.addEventListener('click', submitForm);
    }
    
    // اختيار الدورات
    const courseCards = document.querySelectorAll('.course-card');
    courseCards.forEach(card => {
        card.addEventListener('click', function() {
            selectCourse(this);
        });
    });
    
    // اختيار مستوى اللغة
    const levelCards = document.querySelectorAll('.level-card');
    levelCards.forEach(card => {
        card.addEventListener('click', function() {
            selectLevel(this);
        });
    });
    
    // التحقق من الحقول
    const formControls = document.querySelectorAll('.form-control');
    formControls.forEach(control => {
        control.addEventListener('blur', function() {
            validateField(this);
        });
        
        control.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
    
    // إعداد رفع الملفات
    setupFileUpload();
    
    // إعداد طرق الدفع
    setupPaymentMethods();
}

// الانتقال للخطوة التالية
function nextStep() {
    console.log('محاولة الانتقال للخطوة التالية من:', currentStep);
    
    if (validateCurrentStep()) {
        if (currentStep < totalSteps) {
            currentStep++;
            console.log('الانتقال للخطوة:', currentStep);
            showStep(currentStep);
            updateProgressBar();
        }
    } else {
        console.log('فشل التحقق من الخطوة الحالية');
    }
}

// الانتقال للخطوة السابقة
function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
        updateProgressBar();
    }
}

// إظهار الخطوة المحددة
function showStep(step) {
    console.log('إظهار الخطوة:', step);
    
    // إخفاء جميع الخطوات
    const allSteps = document.querySelectorAll('.form-step');
    allSteps.forEach(stepEl => {
        stepEl.classList.remove('active');
    });
    
    // إظهار الخطوة الحالية
    const currentStepEl = document.querySelector(`.form-step[data-step="${step}"]`);
    if (currentStepEl) {
        currentStepEl.classList.add('active');
        console.log('تم إظهار الخطوة بنجاح');
    } else {
        console.error('لم يتم العثور على الخطوة:', step);
    }
    
    // تحديث خطوات التقدم
    const progressSteps = document.querySelectorAll('.step');
    progressSteps.forEach((stepEl, index) => {
        const stepNumber = index + 1;
        stepEl.classList.remove('active', 'completed');
        
        if (stepNumber < step) {
            stepEl.classList.add('completed');
        } else if (stepNumber === step) {
            stepEl.classList.add('active');
        }
    });
}

// تحديث شريط التقدم
function updateProgressBar() {
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        const percentage = (currentStep / totalSteps) * 100;
        progressFill.style.width = percentage + '%';
    }
}

// اختيار الدورة
function selectCourse(courseElement) {
    // إزالة التحديد من جميع الدورات
    const allCourses = document.querySelectorAll('.course-card');
    allCourses.forEach(course => {
        course.classList.remove('selected');
    });
    
    // تحديد الدورة الحالية
    courseElement.classList.add('selected');
    selectedCourse = {
        id: courseElement.dataset.course,
        name: courseElement.querySelector('.course-title').textContent,
        price: courseElement.querySelector('.course-price').textContent,
        isLanguage: courseElement.dataset.language === 'true'
    };
    
    // حفظ في formState
    formState.selectedCourse = selectedCourse;
    
    // إظهار مستويات اللغة إذا كانت الدورة لغة
    const languageLevels = document.querySelector('.language-levels');
    if (selectedCourse.isLanguage && languageLevels) {
        languageLevels.style.display = 'block';
        showLanguageLevels(selectedCourse.id);
    } else if (languageLevels) {
        languageLevels.style.display = 'none';
        selectedLevel = null;
        formState.selectedLevel = null;
    }
    
    console.log('تم اختيار الدورة:', selectedCourse);
}

// إظهار مستويات اللغة
function showLanguageLevels(language) {
    const levelCards = document.querySelectorAll('.level-card');
    levelCards.forEach(card => {
        const cardLanguage = card.dataset.language;
        if (cardLanguage === language) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// اختيار مستوى اللغة
function selectLevel(levelElement) {
    // إزالة التحديد من جميع المستويات
    const allLevels = document.querySelectorAll('.level-card');
    allLevels.forEach(level => {
        level.classList.remove('selected');
    });
    
    // تحديد المستوى الحالي
    levelElement.classList.add('selected');
    selectedLevel = {
        level: levelElement.dataset.level,
        language: levelElement.dataset.language,
        price: levelElement.querySelector('.level-price').textContent
    };
    
    // حفظ في formState
    formState.selectedLevel = selectedLevel;
    
    console.log('تم اختيار المستوى:', selectedLevel);
}

// التحقق من الخطوة الحالية
function validateCurrentStep() {
    console.log('التحقق من الخطوة:', currentStep);
    
    const currentStepEl = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    if (!currentStepEl) {
        console.error('لم يتم العثور على الخطوة الحالية');
        return false;
    }
    
    const requiredFields = currentStepEl.querySelectorAll('[required]');
    let isValid = true;
    
    console.log('عدد الحقول المطلوبة:', requiredFields.length);
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
            console.log('فشل التحقق من الحقل:', field.name);
        }
    });
    
    // التحقق من اختيار الدورة في الخطوة 3
    if (currentStep === 3 && !selectedCourse) {
        showError('يرجى اختيار دورة');
        isValid = false;
    }
    
    // التحقق من اختيار مستوى اللغة إذا كانت الدورة لغة
    if (currentStep === 3 && selectedCourse && selectedCourse.isLanguage && !selectedLevel) {
        showError('يرجى اختيار مستوى اللغة');
        isValid = false;
    }
    
    console.log('نتيجة التحقق:', isValid);
    return isValid;
}

// التحقق من حقل واحد
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';
    
    // التحقق من الحقول المطلوبة
    if (field.hasAttribute('required')) {
        // للحقول النصية والقوائم المنسدلة
        if (field.type !== 'file' && !value) {
            errorMessage = 'هذا الحقل مطلوب';
            isValid = false;
        }
        // لحقول الملفات
        else if (field.type === 'file' && (!field.files || field.files.length === 0)) {
            errorMessage = 'يرجى اختيار ملف';
            isValid = false;
        }
    }
    
    // التحقق من البريد الإلكتروني
    if (fieldName === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            errorMessage = 'يرجى إدخال بريد إلكتروني صحيح';
            isValid = false;
        }
    }
    
    // التحقق من رقم الهاتف
    if (fieldName === 'phone' && value) {
        const phoneRegex = /^[0-9+\-\s()]+$/;
        if (!phoneRegex.test(value) || value.length < 8) {
            errorMessage = 'يرجى إدخال رقم هاتف صحيح';
            isValid = false;
        }
    }
    
    // التحقق من رقم الهوية الوطنية
    if (fieldName === 'nationalId' && value) {
        if (value.length !== 18 || !/^[0-9]+$/.test(value)) {
            errorMessage = 'رقم الهوية الوطنية يجب أن يكون 18 رقماً';
            isValid = false;
        }
    }
    
    // التحقق من كلمة المرور
    if (fieldName === 'password' && value) {
        if (value.length < 8) {
            errorMessage = 'كلمة المرور يجب أن تكون 8 أحرف على الأقل';
            isValid = false;
        }
    }
    
    // عرض أو إخفاء رسالة الخطأ
    if (isValid) {
        clearFieldError(field);
    } else {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

// عرض خطأ في حقل محدد
function showFieldError(field, message) {
    field.classList.add('error');
    const errorDiv = field.parentNode.querySelector('.error-message');
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
    }
}

// إزالة خطأ من حقل محدد
function clearFieldError(field) {
    field.classList.remove('error');
    const errorDiv = field.parentNode.querySelector('.error-message');
    if (errorDiv) {
        errorDiv.textContent = '';
        errorDiv.style.display = 'none';
    }
}

// إعداد رفع الملفات
function setupFileUpload() {
    const fileUploads = document.querySelectorAll('.file-upload');
    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 ميجابايت بالبايت
    
    fileUploads.forEach(upload => {
        const input = upload.querySelector('input[type="file"]');
        const uploadText = upload.querySelector('.upload-text');
        
        if (!input || !uploadText) return;
        
        // دالة للتحقق من حجم الملف
        function validateFileSize(file) {
            if (file.size > MAX_FILE_SIZE) {
                const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);
                showErrorMessage(`حجم الملف ${file.name} كبير جداً (${fileSizeMB} ميجابايت). الحد الأقصى المسموح هو 5 ميجابايت.`);
                return false;
            }
            return true;
        }
        
        // دالة لمعالجة الملف المختار
        function handleFileSelection(file) {
            if (!validateFileSize(file)) {
                // إعادة تعيين الحقل
                input.value = '';
                uploadText.textContent = 'اسحب الملف هنا أو انقر للاختيار';
                upload.classList.remove('has-file');
                
                // إزالة الملف من formState
                const fileType = upload.dataset.fileType;
                if (fileType && formState.files) {
                    delete formState.files[fileType];
                }
                return;
            }
            
            // إذا كان الحجم مناسب، احفظ الملف
            const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);
            uploadText.textContent = `تم اختيار: ${file.name} (${fileSizeMB} ميجابايت)`;
            upload.classList.add('has-file');
            
            // حفظ الملف في formState
            const fileType = upload.dataset.fileType;
            if (fileType) {
                if (!formState.files) formState.files = {};
                formState.files[fileType] = file;
            }
        }
        
        // النقر لاختيار الملف
        upload.addEventListener('click', () => {
            input.click();
        });
        
        // تغيير الملف
        input.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                handleFileSelection(file);
            }
        });
        
        // السحب والإفلات
        upload.addEventListener('dragover', (e) => {
            e.preventDefault();
            upload.classList.add('drag-over');
        });
        
        upload.addEventListener('dragleave', () => {
            upload.classList.remove('drag-over');
        });
        
        upload.addEventListener('drop', (e) => {
            e.preventDefault();
            upload.classList.remove('drag-over');
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                const file = files[0];
                if (validateFileSize(file)) {
                    input.files = files;
                    handleFileSelection(file);
                }
            }
        });
    });
}

// إعداد طرق الدفع
function setupPaymentMethods() {
    const paymentSelect = document.querySelector('select[name="paymentMethod"]');
    const paymentDetails = document.querySelector('.payment-details');
    
    if (paymentSelect && paymentDetails) {
        paymentSelect.addEventListener('change', function() {
            formState.paymentMethod = this.value;
            if (this.value) {
                paymentDetails.style.display = 'block';
            } else {
                paymentDetails.style.display = 'none';
            }
        });
    }
}

// رفع الملفات إلى Firebase Storage مع إعادة المحاولة
async function uploadFileWithRetry(file, path, maxRetries = 3) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const storageRef = storage.ref(path);
            const uploadTask = storageRef.put(file);
            
            return new Promise((resolve, reject) => {
                uploadTask.on('state_changed',
                    (snapshot) => {
                        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                        console.log(`تقدم الرفع: ${progress}%`);
                    },
                    (error) => {
                        console.error(`فشل المحاولة ${attempt}:`, error);
                        if (attempt === maxRetries) {
                            reject(error);
                        }
                    },
                    async () => {
                        try {
                            const downloadURL = await uploadTask.snapshot.ref.getDownloadURL();
                            resolve(downloadURL);
                        } catch (error) {
                            reject(error);
                        }
                    }
                );
            });
        } catch (error) {
            console.error(`خطأ في المحاولة ${attempt}:`, error);
            if (attempt === maxRetries) {
                throw error;
            }
            // انتظار قبل إعادة المحاولة
            await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
        }
    }
}

// إرسال النموذج
async function submitForm(e) {
    e.preventDefault();
    
    try {
        showLoading('جاري إرسال طلب التسجيل...');
        
        // جمع بيانات النموذج
        const formData = {
            firstName: document.querySelector('input[name="firstName"]').value,
            lastName: document.querySelector('input[name="lastName"]').value,
            email: document.querySelector('input[name="email"]').value,
            phone: document.querySelector('input[name="phone"]').value,
            nationalId: document.querySelector('input[name="nationalId"]').value,
            password: document.querySelector('input[name="password"]').value,
            birthDate: document.querySelector('input[name="birthDate"]').value,
            gender: document.querySelector('select[name="gender"]').value,
            educationLevel: document.querySelector('select[name="educationLevel"]').value,
            institution: document.querySelector('input[name="institution"]').value,
            selectedCourse: formState.selectedCourse,
            selectedLevel: formState.selectedLevel,
            paymentMethod: formState.paymentMethod,
            registrationDate: new Date().toISOString(),
            status: 'pending',
            files: {} // سيتم ملؤها بروابط الملفات
        };
        
        // رفع الملفات إلى Firebase Storage
        const fileInputs = {
            photo: document.querySelector('input[name="photo"]'),
            certificate: document.querySelector('input[name="certificate"]'),
            transcript: document.querySelector('input[name="transcript"]'),
            paymentProof: document.querySelector('input[name="paymentProof"]')
        };
        
        // رفع كل ملف إلى Storage
        for (const [fileType, input] of Object.entries(fileInputs)) {
            if (input && input.files && input.files[0]) {
                const file = input.files[0];
                const fileName = `${Date.now()}_${file.name}`;
                const filePath = `registrations/${formData.nationalId}/${fileType}/${fileName}`;
                
                try {
                    const downloadURL = await uploadFileWithRetry(file, filePath);
                    formData.files[fileType] = downloadURL;
                    console.log(`تم رفع ${fileType}:`, downloadURL);
                } catch (error) {
                    console.error(`فشل رفع ${fileType}:`, error);
                    throw new Error(`فشل في رفع ${fileType}: ${error.message}`);
                }
            }
        }
        
        console.log('بيانات النموذج مع الملفات:', formData);
        
        // حفظ البيانات في Firestore
        const docRef = await db.collection('registrations').add(formData);
        console.log('تم حفظ التسجيل بمعرف:', docRef.id);
        
        hideLoading();
        showSuccessMessage('تم إرسال طلب التسجيل بنجاح مع جميع الملفات!');
        
    } catch (error) {
        console.error('خطأ في حفظ التسجيل:', error);
        hideLoading();
        showErrorMessage('حدث خطأ أثناء إرسال طلب التسجيل: ' + error.message);
    }
}

// إلغاء عملية الإرسال
function cancelSubmission() {
    hideLoading();
    showErrorMessage('تم إلغاء عملية الإرسال.');
}

// عرض رسالة خطأ عامة
function showError(message) {
    alert('خطأ: ' + message);
}

// عرض رسالة التحميل
function showLoading(message = 'جاري التحميل...') {
    const loadingDiv = document.createElement('div');
    loadingDiv.id = 'loading-message';
    loadingDiv.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 9999;">
            <div style="background: white; padding: 30px; border-radius: 10px; text-align: center; max-width: 400px;">
                <div style="margin-bottom: 15px; font-size: 2rem;">⏳</div>
                <div style="margin-bottom: 15px;">${message}</div>
                <button onclick="cancelSubmission()" style="background: #e74c3c; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">إلغاء</button>
            </div>
        </div>
    `;
    document.body.appendChild(loadingDiv);
}

// إخفاء رسالة التحميل
function hideLoading() {
    const loadingDiv = document.getElementById('loading-message');
    if (loadingDiv) {
        loadingDiv.remove();
    }
}

// عرض رسالة النجاح
function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 9999;">
            <div style="background: white; padding: 30px; border-radius: 10px; text-align: center; max-width: 400px;">
                <div style="font-size: 3rem; color: #27ae60; margin-bottom: 15px;">✅</div>
                <h3 style="color: #27ae60; margin-bottom: 15px;">تم بنجاح!</h3>
                <p style="margin-bottom: 20px;">${message}</p>
                <button onclick="window.location.href='index.html'" style="background: #27ae60; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">العودة للرئيسية</button>
            </div>
        </div>
    `;
    document.body.appendChild(successDiv);
}

// عرض رسالة الخطأ
function showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 9999;">
            <div style="background: white; padding: 30px; border-radius: 10px; text-align: center; max-width: 400px;">
                <div style="font-size: 3rem; color: #e74c3c; margin-bottom: 15px;">❌</div>
                <h3 style="color: #e74c3c; margin-bottom: 15px;">خطأ!</h3>
                <p style="margin-bottom: 20px;">${message}</p>
                <button onclick="this.parentElement.parentElement.remove()" style="background: #e74c3c; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">إغلاق</button>
            </div>
        </div>
    `;
    document.body.appendChild(errorDiv);
}

// إضافة اختبار الاتصال بـ Firebase (مؤقت)
function testFirebaseConnection() {
    console.log('اختبار الاتصال بـ Firebase...');
    
    // اختبار Firestore
    db.collection('test').add({
        message: 'اختبار الاتصال',
        timestamp: new Date()
    })
    .then((docRef) => {
        console.log('✅ تم حفظ البيانات بنجاح! معرف المستند:', docRef.id);
        alert('✅ Firebase يعمل بشكل صحيح!');
    })
    .catch((error) => {
        console.error('❌ خطأ في حفظ البيانات:', error);
        alert('❌ خطأ في Firebase: ' + error.message);
    });
}

// استدعاء الاختبار عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // ... existing code ...
    
    // إضافة زر اختبار مؤقت
    const testButton = document.createElement('button');
    testButton.textContent = 'اختبار Firebase';
    testButton.style.position = 'fixed';
    testButton.style.top = '10px';
    testButton.style.right = '10px';
    testButton.style.zIndex = '9999';
    testButton.onclick = testFirebaseConnection;
    document.body.appendChild(testButton);
});
