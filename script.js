
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // إزالة كود النافذة المنبثقة القديم
    // تم حذف جميع الأكواد المتعلقة بالنافذة المنبثقة
    // الآن الأزرار ستعمل بشكل طبيعي وتوجه إلى registration.html
            
            // Multi-step Form Navigation
            const formSteps = document.querySelectorAll('.form-step');
            const nextButtons = document.querySelectorAll('.next-step');
            const prevButtons = document.querySelectorAll('.prev-step');
            const progressSteps = document.querySelectorAll('.progress-step');
            
            let currentStep = 0;
            
            // Show the first step initially
            if (formSteps.length > 0) {
                formSteps[0].style.display = 'block';
            }
            
            // Next button functionality
            nextButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Validate current step
                    const currentFormStep = formSteps[currentStep];
                    const inputs = currentFormStep.querySelectorAll('input[required], select[required]');
                    let isValid = true;
                    
                    // إخفاء حقول رقم الهوية الوطنية ومكان الميلاد
                    if (currentStep === 0) {
                        const nationalIdField = currentFormStep.querySelector('input[name="nationalId"]');
                        const birthPlaceField = currentFormStep.querySelector('input[name="birthPlace"]');
                        
                        if (nationalIdField && birthPlaceField) {
                            // تعيين قيم افتراضية للحقول المخفية
                            nationalIdField.value = 'تم التخطي';
                            birthPlaceField.value = 'تم التخطي';
                            
                            // إخفاء صف الحقول
                            const formRow = nationalIdField.closest('.form-row');
                            if (formRow) {
                                formRow.style.display = 'none';
                            }
                        }
                    }
                    
                    inputs.forEach(input => {
                        if (!input.value.trim()) {
                            input.classList.add('invalid');
                            isValid = false;
                            
                            // Add visual feedback
                            const formGroup = input.closest('.form-group');
                            if (formGroup) {
                                const errorMsg = document.createElement('div');
                                errorMsg.className = 'error-message';
                                errorMsg.textContent = 'هذا الحقل مطلوب';
                                
                                // Remove existing error message if any
                                const existingError = formGroup.querySelector('.error-message');
                                if (existingError) {
                                    formGroup.removeChild(existingError);
                                }
                                
                                formGroup.appendChild(errorMsg);
                                
                                // Remove error message after animation completes
                                setTimeout(() => {
                                    if (formGroup.contains(errorMsg)) {
                                        formGroup.removeChild(errorMsg);
                                    }
                                }, 3000);
                            }
                            
                            // Remove invalid class after animation completes
                            setTimeout(() => {
                                input.classList.remove('invalid');
                            }, 500);
                        }
                    });
                    
                    // Special validation for course selection
                    if (currentStep === 2) {
                        const selectedCourseInput = document.querySelector('input[name="selectedCourse"]');
                        if (!selectedCourseInput.value) {
                            const courseOptions = document.querySelectorAll('.course-option');
                            courseOptions.forEach(option => {
                                option.classList.add('invalid');
                            });
                            isValid = false;
                            
                            // Add visual feedback for course selection
                            const courseSelection = document.querySelector('.course-selection');
                            if (courseSelection) {
                                const errorMsg = document.createElement('div');
                                errorMsg.className = 'error-message';
                                errorMsg.textContent = 'يرجى اختيار دورة واحدة على الأقل';
                                errorMsg.style.textAlign = 'center';
                                errorMsg.style.marginTop = '10px';
                                errorMsg.style.color = '#ff3860';
                                
                                // Remove existing error message if any
                                const existingError = courseSelection.nextElementSibling;
                                if (existingError && existingError.className === 'error-message') {
                                    existingError.parentNode.removeChild(existingError);
                                }
                                
                                courseSelection.parentNode.insertBefore(errorMsg, courseSelection.nextSibling);
                                
                                // Remove error message after animation completes
                                setTimeout(() => {
                                    if (errorMsg.parentNode) {
                                        errorMsg.parentNode.removeChild(errorMsg);
                                    }
                                }, 3000);
                            }
                            
                            setTimeout(() => {
                                courseOptions.forEach(option => {
                                    option.classList.remove('invalid');
                                });
                            }, 500);
                        }
                    }
                    
                    if (!isValid) return;
                    
                    // Check if we need to show language level selection
                    if (currentStep === 2) { // Course selection step
                        const selectedCourseOption = document.querySelector('.course-option.active');
                        if (selectedCourseOption && selectedCourseOption.getAttribute('data-course-type') === 'language') {
                            const language = selectedCourseOption.getAttribute('data-language');
                            
                            // Hide all language level selections
                            document.querySelectorAll('.language-levels-selection').forEach(el => {
                                el.style.display = 'none';
                            });
                            
                            // Show the appropriate language level selection
                            const levelSelection = document.getElementById(language + '-levels');
                            if (levelSelection) {
                                levelSelection.style.display = 'block';
                                
                                // Show language level step
                                formSteps[currentStep].style.opacity = '0';
                                formSteps[currentStep].style.transform = 'translateY(-10px)';
                                
                                setTimeout(() => {
                                    formSteps[currentStep].style.display = 'none';
                                    languageLevelStep.style.display = 'block';
                                    
                                    // Trigger reflow for animation
                                    void languageLevelStep.offsetWidth;
                                    
                                    // Reset opacity and transform for fade in
                                    languageLevelStep.style.opacity = '1';
                                    languageLevelStep.style.transform = 'translateY(0)';
                                    
                                    // Don't increment currentStep yet
                                    // We'll handle this specially
                                    
                                    // Update progress indicator
                                    progressSteps[3].classList.add('active');
                                }, 300);
                                
                                return; // Stop here, don't proceed to next regular step
                            }
                        }
                    }
                    
                    // Special case for language level step
                    if (formSteps[currentStep] === languageLevelStep) {
                        // Validate level selection
                        if (!selectedLevelInput.value) {
                            const levelOptions = document.querySelectorAll('.level-option');
                            levelOptions.forEach(option => {
                                option.classList.add('invalid');
                            });
                            
                            // Add visual feedback
                            const levelSelection = document.querySelector('.language-levels-selection[style*="display: block"]');
                            if (levelSelection) {
                                const errorMsg = document.createElement('div');
                                errorMsg.className = 'error-message';
                                errorMsg.textContent = 'يرجى اختيار مستوى اللغة';
                                errorMsg.style.textAlign = 'center';
                                errorMsg.style.marginTop = '10px';
                                errorMsg.style.color = '#ff3860';
                                errorMsg.style.fontWeight = 'bold';
                                errorMsg.style.fontSize = '1rem';
                                
                                // Remove existing error message if any
                                const existingError = levelSelection.nextElementSibling;
                                if (existingError && existingError.className === 'error-message') {
                                    existingError.parentNode.removeChild(existingError);
                                }
                                
                                levelSelection.parentNode.insertBefore(errorMsg, levelSelection.nextSibling);
                                
                                // Remove error message after animation completes
                                setTimeout(() => {
                                    if (errorMsg.parentNode) {
                                        errorMsg.parentNode.removeChild(errorMsg);
                                    }
                                }, 3000);
                            }
                            
                            setTimeout(() => {
                                levelOptions.forEach(option => {
                                    option.classList.remove('invalid');
                                });
                            }, 500);
                            
                            return; // Don't proceed if validation fails
                        }
                        
                        // Hide language level step with fade out effect
                        languageLevelStep.style.opacity = '0';
                        languageLevelStep.style.transform = 'translateY(-10px)';
                        
                        setTimeout(() => {
                            // Hide language level step
                            languageLevelStep.style.display = 'none';
                            
                            // Show payment step (step 4)
                            currentStep = 3; // Set to payment step index
                            formSteps[currentStep].style.display = 'block';
                            
                            // Trigger reflow for animation
                            void formSteps[currentStep].offsetWidth;
                            
                            // Reset opacity and transform for fade in
                            formSteps[currentStep].style.opacity = '1';
                            formSteps[currentStep].style.transform = 'translateY(0)';
                            
                            // Update progress indicator
                            updateProgress();
                        }, 300);
                        
                        return; // Stop here
                    }
                    
                    // Hide current step with fade out effect
                    formSteps[currentStep].style.opacity = '0';
                    formSteps[currentStep].style.transform = 'translateY(-10px)';
                    
                    setTimeout(() => {
                        // Hide current step
                        formSteps[currentStep].style.display = 'none';
                        
                        // If we're on language level step, go to payment step
                        if (currentStep === 3.5) {
                            currentStep = 3;
                        }
                        
                        // Show next step
                        currentStep++;
                        formSteps[currentStep].style.display = 'block';
                        
                        // Trigger reflow for animation
                        void formSteps[currentStep].offsetWidth;
                        
                        // Reset opacity and transform for fade in
                        formSteps[currentStep].style.opacity = '1';
                        formSteps[currentStep].style.transform = 'translateY(0)';
                        
                        // Update progress indicator
                        updateProgress();
                    }, 300);
                });
            });
            
            // Previous button functionality
            prevButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Special case for language level step
                    if (formSteps[currentStep] === languageLevelStep) {
                        // Hide language level step with fade out effect
                        languageLevelStep.style.opacity = '0';
                        languageLevelStep.style.transform = 'translateY(10px)';
                        
                        setTimeout(() => {
                            // Hide language level step
                            languageLevelStep.style.display = 'none';
                            
                            // Show course selection step (step 3)
                            currentStep = 2; // Set to course selection step index
                            formSteps[currentStep].style.display = 'block';
                            
                            // Trigger reflow for animation
                            void formSteps[currentStep].offsetWidth;
                            
                            // Reset opacity and transform for fade in
                            formSteps[currentStep].style.opacity = '1';
                            formSteps[currentStep].style.transform = 'translateY(0)';
                            
                            // Update progress indicator
                            updateProgress();
                        }, 300);
                        
                        return; // Stop here
                    }
                    
                    // Hide current step with fade out effect
                    formSteps[currentStep].style.opacity = '0';
                    formSteps[currentStep].style.transform = 'translateY(10px)';
                    
                    setTimeout(() => {
                        // Hide current step
                        formSteps[currentStep].style.display = 'none';
                        
                        // Show previous step
                        currentStep--;
                        formSteps[currentStep].style.display = 'block';
                        
                        // Trigger reflow for animation
                        void formSteps[currentStep].offsetWidth;
                        
                        // Reset opacity and transform for fade in
                        formSteps[currentStep].style.opacity = '1';
                        formSteps[currentStep].style.transform = 'translateY(0)';
                        
                        // Update progress indicator
                        updateProgress();
                    }, 300);
                });
            });
            
            // Update progress indicator
            function updateProgress() {
                progressSteps.forEach((step, index) => {
                    // Handle language level step (3.5) specially
                    if (currentStep === 3.5) {
                        if (index <= 2) {
                            step.classList.add('active');
                        } else if (index === 3) {
                            step.classList.add('active');
                            step.classList.add('current');
                        } else {
                            step.classList.remove('active');
                            step.classList.remove('current');
                        }
                    } else {
                        if (index <= currentStep) {
                            step.classList.add('active');
                            if (index === currentStep) {
                                step.classList.add('current');
                            } else {
                                step.classList.remove('current');
                            }
                        } else {
                            step.classList.remove('active');
                            step.classList.remove('current');
                        }
                    }
                });
            }
            
            // Course Selection
            const courseOptions = document.querySelectorAll('.course-option');
            const selectedCourseInput = document.querySelector('input[name="selectedCourse"]');
            const selectedLanguageInput = document.querySelector('input[name="selectedLanguage"]');
            const selectedLevelInput = document.querySelector('input[name="selectedLevel"]');
            const languageLevelStep = document.getElementById('language-level-step');
            const frenchLevels = document.getElementById('french-levels');
            const englishLevels = document.getElementById('english-levels');
            
            courseOptions.forEach(option => {
                // تحسين قابلية النقر على خيارات الدورات
                option.style.cursor = 'pointer';
                
                option.addEventListener('click', function() {
                    // Remove active class from all options
                    courseOptions.forEach(opt => {
                        opt.classList.remove('active');
                    });
                    
                    // Add active class to selected option
                    this.classList.add('active');
                    
                    // Update hidden input with selected course ID
                    const courseId = this.getAttribute('data-course-id');
                    selectedCourseInput.value = courseId;
                    
                    // Check if this is a language course
                    const courseType = this.getAttribute('data-course-type');
                    if (courseType === 'language') {
                        const language = this.getAttribute('data-language');
                        selectedLanguageInput.value = language;
                    } else {
                        selectedLanguageInput.value = '';
                        selectedLevelInput.value = '';
                    }
                });
            });
            
            // Language Level Selection
            const levelOptions = document.querySelectorAll('.level-option');
            
            levelOptions.forEach(option => {
                // تحسين قابلية النقر على خيارات مستويات اللغة
                option.style.cursor = 'pointer';
                
                option.addEventListener('click', function() {
                    // Remove active class and reset styles from all options
                    levelOptions.forEach(opt => {
                        opt.classList.remove('active');
                        // Reset all visual styles
                        opt.style.transform = '';
                        opt.style.border = '';
                        opt.style.boxShadow = '';
                        opt.style.backgroundColor = '';
                        opt.style.position = '';
                        
                        // Remove existing checkmark if any
                        const existingCheckmark = opt.querySelector('div[style*="position: absolute"]');
                        if (existingCheckmark) {
                            opt.removeChild(existingCheckmark);
                        }
                    });
                    
                    // Add active class to selected option
                    this.classList.add('active');
                    
                    // Add visual feedback
                    this.style.transition = 'all 0.3s ease';
                    this.style.transform = 'translateY(-5px)';
                    this.style.border = '3px solid var(--primary-color)';
                    this.style.boxShadow = '0 8px 20px rgba(106, 17, 203, 0.3)';
                    this.style.backgroundColor = 'rgba(106, 17, 203, 0.08)';
                    
                    // Add checkmark
                    const checkmark = document.createElement('div');
                    checkmark.style.position = 'absolute';
                    checkmark.style.top = '10px';
                    checkmark.style.right = '10px';
                    checkmark.style.backgroundColor = 'var(--primary-color)';
                    checkmark.style.color = 'white';
                    checkmark.style.width = '25px';
                    checkmark.style.height = '25px';
                    checkmark.style.borderRadius = '50%';
                    checkmark.style.display = 'flex';
                    checkmark.style.alignItems = 'center';
                    checkmark.style.justifyContent = 'center';
                    checkmark.style.fontWeight = 'bold';
                    checkmark.style.fontSize = '14px';
                    checkmark.textContent = '✓';
                    
                    this.style.position = 'relative';
                    this.appendChild(checkmark);
                    
                    // Reset transform after animation
                    setTimeout(() => {
                        this.style.transform = 'translateY(-3px)';
                    }, 300);
                    
                    // Update hidden input with selected level
                    const level = this.getAttribute('data-level');
                    const price = this.getAttribute('data-price');
                    selectedLevelInput.value = level + '|' + price;
                });
            });
            });
            
            // Payment Method Selection
            const paymentMethodSelect = document.querySelector('select[name="paymentMethod"]');
            const paymentDetails = document.getElementById('payment-details');
            
            if (paymentMethodSelect) {
                paymentMethodSelect.addEventListener('change', function() {
                    if (this.value) {
                        paymentDetails.style.display = 'block';
                    } else {
                        paymentDetails.style.display = 'none';
                    }
                });
            }
            
            // File Upload Interaction
            const fileUploads = document.querySelectorAll('.file-upload');
            
            fileUploads.forEach(upload => {
                const fileInput = upload.querySelector('input[type="file"]');
                
                upload.addEventListener('click', function() {
                    fileInput.click();
                });
                
                fileInput.addEventListener('change', function() {
                    if (this.files.length > 0) {
                        const fileName = this.files[0].name;
                        const fileText = upload.querySelector('.file-upload-text');
                        fileText.textContent = fileName;
                        upload.classList.add('has-file');
                    }
                });
                
                // Drag and drop functionality
                upload.addEventListener('dragover', function(e) {
                    e.preventDefault();
                    this.classList.add('dragover');
                });
                
                upload.addEventListener('dragleave', function() {
                    this.classList.remove('dragover');
                });
                
                upload.addEventListener('drop', function(e) {
                    e.preventDefault();
                    this.classList.remove('dragover');
                    
                    if (e.dataTransfer.files.length > 0) {
                        fileInput.files = e.dataTransfer.files;
                        const fileName = e.dataTransfer.files[0].name;
                        const fileText = this.querySelector('.file-upload-text');
                        fileText.textContent = fileName;
                        this.classList.add('has-file');
                    }
                });
            });
            
            // Form Submission
            const registrationForm = document.getElementById('registration-form');
            
            if (registrationForm) {
                registrationForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    // Here you would typically send the form data to your server
                    // For demonstration, we'll just show a success message
                    alert('تم تسجيلك بنجاح! سيتم التواصل معك قريباً.');
                    
                    // Close the modal
                    modal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                    
                    // Reset the form
                    this.reset();
                    currentStep = 0;
                    formSteps.forEach((step, index) => {
                        step.style.display = index === 0 ? 'block' : 'none';
                    });
                    updateProgress();
                });
            }

            // Chat Bot Functionality
            const chatIcon = document.getElementById('chat-icon');
            const chatWindow = document.getElementById('chat-window');
            const closeChat = document.getElementById('close-chat');
            const chatInput = document.getElementById('chat-input');
            const sendBtn = document.getElementById('send-btn');
            const chatMessages = document.getElementById('chat-messages');
            const quickBtns = document.querySelectorAll('.quick-btn');

            // Check if chat elements exist before initializing
            if (chatIcon && chatWindow && closeChat && chatInput && sendBtn && chatMessages) {
                // Academy information for the AI
                const academyInfo = {
                    name: "أكاديمية طريق الحرير",
                    features: [
                        "تقدم دورات تعليمية عالية الجودة",
                        "لديها مدربين مؤهلين وذوي خبرة",
                        "تستخدم أحدث التقنيات التعليمية",
                        "تقدم شهادات معتمدة",
                        "لديها بيئة تعليمية محفزة ومتطورة",
                        "تهتم بالتطوير المهني والشخصي للطلاب",
                        "تقدم دعماً مستمراً للطلاب",
                        "لديها مرافق حديثة ومجهزة بأفضل الإمكانيات"
                    ]
                };

                // Chat responses database
                const chatResponses = {
                    'مرحبا': 'مرحباً بك! كيف يمكنني مساعدتك اليوم؟',
                    'السلام عليكم': 'وعليكم السلام ورحمة الله وبركاته! أهلاً وسهلاً بك في أكاديمية طريق الحرير.',
                    'الدورات': 'نحن نقدم دورات متنوعة:\n• التسويق الرقمي (20,000 دج)\n• تطوير الويب الشامل (45,000 دج)\n• إدارة الأعمال (25,000 دج)\n• شهادات اللغات المعتمدة\n• برامج البرمجة للأطفال',
                    'ما هي الدورات المتاحة؟': 'نحن نقدم دورات متنوعة:\n• التسويق الرقمي (20,000 دج)\n• تطوير الويب الشامل (45,000 دج)\n• إدارة الأعمال (25,000 دج)\n• شهادات اللغات المعتمدة\n• برامج البرمجة للأطفال',
                    'الأسعار': 'أسعار دوراتنا:\n• التسويق الرقمي: 20,000 دج\n• تطوير الويب: 45,000 دج\n• إدارة الأعمال: 25,000 دج\n• اللغات: حسب المستوى (8,000 - 55,000 دج)',
                    'كم تكلفة الدورات؟': 'أسعار دوراتنا:\n• التسويق الرقمي: 20,000 دج\n• تطوير الويب: 45,000 دج\n• إدارة الأعمال: 25,000 دج\n• اللغات: حسب المستوى (8,000 - 55,000 دج)',
                    'التسجيل': 'يمكنك التسجيل بسهولة:\n1. انقر على زر "التسجيل" في الموقع\n2. املأ المعلومات المطلوبة\n3. اختر الدورة المناسبة\n4. ادفع الرسوم\n\nأو يمكنك الاتصال بنا على: +213673437798',
                    'كيف يمكنني التسجيل؟': 'يمكنك التسجيل بسهولة:\n1. انقر على زر "التسجيل" في الموقع\n2. املأ المعلومات المطلوبة\n3. اختر الدورة المناسبة\n4. ادفع الرسوم\n\nأو يمكنك الاتصال بنا على: +213673437798',
                    'اللغات': 'نقدم شهادات معتمدة في:\n• الفرنسية (DELF, DALF, TEF)\n• الإنجليزية (TOEFL, IELTS, Cambridge)\n• الإسبانية (DELE, SIELE)\n• الألمانية (Goethe, TestDaF)\n• الإيطالية (CELI, CILS)',
                    'شهادات اللغات': 'نقدم شهادات معتمدة في:\n• الفرنسية (DELF, DALF, TEF)\n• الإنجليزية (TOEFL, IELTS, Cambridge)\n• الإسبانية (DELE, SIELE)\n• الألمانية (Goethe, TestDaF)\n• الإيطالية (CELI, CILS)',
                    'الأطفال': 'برنامج البرمجة للأطفال (6-18 سنة):\n• المرحلة الأولى: أساسيات الحاسوب\n• المرحلة الثانية: البرمجة المرئية\n• المرحلة الثالثة: لغات البرمجة الحقيقية\n\nكل مرحلة تمنح شهادة معتمدة!',
                    'برامج الأطفال': 'برنامج البرمجة للأطفال (6-18 سنة):\n• المرحلة الأولى: أساسيات الحاسوب\n• المرحلة الثانية: البرمجة المرئية\n• المرحلة الثالثة: لغات البرمجة الحقيقية\n\nكل مرحلة تمنح شهادة معتمدة!',
                    'الاتصال': 'يمكنك التواصل معنا:\n📞 الهاتف: +213673437798\n📧 البريد: info@silkroadacademy.dz\n📍 العنوان: الطارف, الجزائر',
                    'رقم الهاتف': 'رقم هاتفنا: +213673437798\nنحن متاحون للرد على استفساراتكم!',
                    'العنوان': 'عنوان الأكاديمية: الطارف, الجزائر\nيمكنكم زيارتنا أو الاتصال بنا على: +213673437798',
                    'شكرا': 'العفو! سعداء بخدمتكم. إذا كان لديكم أي استفسارات أخرى، لا تترددوا في السؤال! 😊',
                    'شكراً': 'العفو! سعداء بخدمتكم. إذا كان لديكم أي استفسارات أخرى، لا تترددوا في السؤال! 😊'
                };

                // Open chat window
                chatIcon.addEventListener('click', function() {
                    chatWindow.style.display = 'flex';
                    setTimeout(() => {
                        chatWindow.classList.add('active');
                    }, 10);
                    chatInput.focus();
                });

                // Close chat window
                closeChat.addEventListener('click', function() {
                    chatWindow.classList.remove('active');
                    setTimeout(() => {
                        chatWindow.style.display = 'none';
                    }, 300);
                });

                // Send message function
                function sendMessage() {
                    const message = chatInput.value.trim();
                    if (!message) return;

                    // Add user message
                    addMessage(message, 'user');
                    chatInput.value = '';
                    sendBtn.disabled = true;

                    // Show typing indicator
                    showTypingIndicator();

                    // Simulate AI response (replace with actual API call)
                    setTimeout(() => {
                        hideTypingIndicator();
                        const response = generateAIResponse(message);
                        addMessage(response, 'bot');
                        sendBtn.disabled = false;
                    }, 1500);
                }

                // Send button click
                sendBtn.addEventListener('click', sendMessage);

                // Enter key press
                chatInput.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') {
                        sendMessage();
                    }
                });

                // Add message to chat
                function addMessage(content, sender) {
                    const messageDiv = document.createElement('div');
                    messageDiv.className = `message ${sender}-message`;
                    
                    const messageContent = document.createElement('div');
                    messageContent.className = 'message-content';
                    messageContent.innerHTML = content.replace(/\n/g, '<br>');
                    
                    messageDiv.appendChild(messageContent);
                    chatMessages.appendChild(messageDiv);
                    
                    // Scroll to bottom
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                }

                // Show typing indicator
                function showTypingIndicator() {
                    const typingDiv = document.createElement('div');
                    typingDiv.className = 'message bot-message';
                    typingDiv.id = 'typing-indicator';
                    
                    const typingContent = document.createElement('div');
                    typingContent.className = 'typing-indicator';
                    typingContent.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
                    
                    typingDiv.appendChild(typingContent);
                    chatMessages.appendChild(typingDiv);
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                }

                // Hide typing indicator
                function hideTypingIndicator() {
                    const typingIndicator = document.getElementById('typing-indicator');
                    if (typingIndicator) {
                        typingIndicator.remove();
                    }
                }

                // Generate AI response (replace with actual API integration)
                function generateAIResponse(userMessage) {
                    const message = userMessage.toLowerCase();
                    
                    // Check if asking about the academy
                    if (message.includes('أكاديمية') || message.includes('الأكاديمية') || message.includes('طريق الحرير')) {
                        const features = academyInfo.features;
                        const randomFeatures = features.sort(() => 0.5 - Math.random()).slice(0, 3);
                        
                        return `أشكرك على سؤالك عن ${academyInfo.name}! 🌟\n\n` +
                               `إنها مؤسسة تعليمية رائدة تتميز بالعديد من المزايا:\n\n` +
                               randomFeatures.map(feature => `• ${feature}`).join('\n') +
                               `\n\nنحن فخورون بكوننا جزءاً من رحلتك التعليمية! 🎓`;
                    }
                    
                    // Check for existing responses first
                    const lowerMessage = message.toLowerCase().trim();
                    
                    // Check for exact matches first
                    for (const [key, response] of Object.entries(chatResponses)) {
                        if (lowerMessage === key.toLowerCase()) {
                            return response;
                        }
                    }
                    
                    // Check for partial matches
                    for (const [key, response] of Object.entries(chatResponses)) {
                        if (lowerMessage.includes(key.toLowerCase()) || key.toLowerCase().includes(lowerMessage)) {
                            return response;
                        }
                    }
                    
                    // General responses
                    const responses = [
                        "شكراً لك على تواصلك معنا! كيف يمكنني مساعدتك بشكل أفضل؟",
                        "أهلاً وسهلاً بك! أنا هنا للإجابة على جميع استفساراتك.",
                        "مرحباً! يسعدني أن أساعدك في أي شيء تحتاجه.",
                        "أهلاً بك في أكاديمية طريق الحرير! كيف يمكنني خدمتك؟",
                        "شكراً لاهتمامك! أخبرني كيف يمكنني مساعدتك اليوم."
                    ];
                    
                    return responses[Math.floor(Math.random() * responses.length)];
                }

                // Optional: Integrate with actual AI API (Gemini example)
                async function callGeminiAPI(message) {
                    try {
                        // Replace 'YOUR_API_KEY' with your actual Gemini API key
                        const API_KEY = 'YOUR_GEMINI_API_KEY';
                        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                contents: [{
                                    parts: [{
                                        text: `أنت مساعد ذكي لأكاديمية طريق الحرير. عندما يُسأل عن الأكاديمية، اذكر مميزاتها الإيجابية فقط. الرسالة: ${message}`
                                    }]
                                }]
                            })
                        });
                        
                        const data = await response.json();
                        return data.candidates[0].content.parts[0].text;
                    } catch (error) {
                        console.error('Error calling Gemini API:', error);
                        return generateAIResponse(message); // Fallback to local responses
                    }
                }

                // Quick action buttons
                if (quickBtns.length > 0) {
                    quickBtns.forEach(btn => {
                        btn.addEventListener('click', function() {
                            const message = this.getAttribute('data-message');
                            chatInput.value = message;
                            sendMessage();
                        });
                    });
                }

                // Auto-scroll chat messages
                const observer = new MutationObserver(function() {
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                });
                
                observer.observe(chatMessages, {
                    childList: true,
                    subtree: true
                });
            }

            // Payment Modal Functionality
            class PaymentModal {
                constructor() {
                    this.modal = document.getElementById('payment-modal');
                    this.currentStep = 1;
                    this.selectedMethod = null;
                    this.courseData = null;
                    
                    this.initEventListeners();
                }
                
                initEventListeners() {
                    // Close modal
                    document.getElementById('close-payment-modal').addEventListener('click', () => {
                        this.closeModal();
                    });
                    
                    // Payment method selection
                    document.querySelectorAll('.payment-method').forEach(method => {
                        method.addEventListener('click', () => {
                            this.selectPaymentMethod(method.dataset.method);
                        });
                    });
                    
                    // Step navigation
                    document.getElementById('next-step-1').addEventListener('click', () => {
                        this.goToStep(2);
                    });
                    
                    document.getElementById('prev-step-2').addEventListener('click', () => {
                        this.goToStep(1);
                    });
                    
                    document.getElementById('next-step-2').addEventListener('click', () => {
                        if (this.validateStep2()) {
                            this.goToStep(3);
                        }
                    });
                    
                    document.getElementById('prev-step-3').addEventListener('click', () => {
                        this.goToStep(2);
                    });
                    
                    // File upload
                    this.initFileUpload();
                    
                    // Form submission
                    document.getElementById('payment-form').addEventListener('submit', (e) => {
                        e.preventDefault();
                        this.submitPayment();
                    });
                }
                
                openModal(courseData) {
                    this.courseData = courseData;
                    this.updateCourseSummary();
                    this.modal.style.display = 'block';
                    document.body.style.overflow = 'hidden';
                }
                
                closeModal() {
                    this.modal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                    this.resetModal();
                }
                
                selectPaymentMethod(method) {
                    // Remove previous selection
                    document.querySelectorAll('.payment-method').forEach(m => {
                        m.classList.remove('selected');
                    });
                    
                    // Add selection to clicked method
                    document.querySelector(`[data-method="${method}"]`).classList.add('selected');
                    
                    this.selectedMethod = method;
                    document.getElementById('next-step-1').disabled = false;
                }
                
                goToStep(stepNumber) {
                    // Hide all steps
                    document.querySelectorAll('.payment-step').forEach(step => {
                        step.style.display = 'none';
                    });
                    
                    // Show target step
                    document.getElementById(`step-${stepNumber}`).style.display = 'block';
                    
                    // Update step indicators
                    document.querySelectorAll('.step').forEach(step => {
                        step.classList.remove('active');
                    });
                    document.querySelector(`[data-step="${stepNumber}"]`).classList.add('active');
                    
                    this.currentStep = stepNumber;
                    
                    // Show relevant payment details
                    if (stepNumber === 2) {
                        this.showPaymentDetails();
                    }
                }
                
                showPaymentDetails() {
                    // Hide all method details
                    document.querySelectorAll('.method-details').forEach(detail => {
                        detail.style.display = 'none';
                    });
                    
                    // Show selected method details
                    if (this.selectedMethod) {
                        document.getElementById(`${this.selectedMethod}-details`).style.display = 'block';
                    }
                }
                
                updateCourseSummary() {
                    if (this.courseData) {
                        document.querySelector('.course-name').textContent = this.courseData.title;
                        document.querySelector('.course-price').textContent = `${this.courseData.price} دج`;
                        document.getElementById('total-amount').textContent = this.courseData.price;
                        
                        // Update amount displays
                        document.querySelectorAll('.amount-display').forEach(display => {
                            display.textContent = this.courseData.price;
                        });
                    }
                }
                
                validateStep2() {
                    const requiredFields = document.querySelectorAll(`#${this.selectedMethod}-details input[required]`);
                    let isValid = true;
                    
                    requiredFields.forEach(field => {
                        if (!field.value.trim()) {
                            field.style.borderColor = '#dc3545';
                            isValid = false;
                        } else {
                            field.style.borderColor = '#ddd';
                        }
                    });
                    
                    if (!isValid) {
                        alert('يرجى ملء جميع الحقول المطلوبة');
                    }
                    
                    return isValid;
                }
                
                initFileUpload() {
                    const uploadArea = document.getElementById('receipt-upload-area');
                    const fileInput = document.getElementById('receipt-file');
                    const uploadedFile = document.getElementById('uploaded-file');
                    
                    uploadArea.addEventListener('click', () => {
                        fileInput.click();
                    });
                    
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
                            this.handleFileSelect(files[0]);
                        }
                    });
                    
                    fileInput.addEventListener('change', (e) => {
                        if (e.target.files.length > 0) {
                            this.handleFileSelect(e.target.files[0]);
                        }
                    });
                    
                    document.getElementById('remove-file').addEventListener('click', () => {
                        this.removeFile();
                    });
                }
                
                handleFileSelect(file) {
                    // Validate file type
                    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
                    if (!allowedTypes.includes(file.type)) {
                        alert('نوع الملف غير مدعوم. يرجى اختيار صورة (JPG, PNG) أو ملف PDF');
                        return;
                    }
                    
                    // Validate file size (5MB max)
                    if (file.size > 5 * 1024 * 1024) {
                        alert('حجم الملف كبير جداً. الحد الأقصى 5MB');
                        return;
                    }
                    
                    // Show uploaded file
                    document.getElementById('receipt-upload-area').style.display = 'none';
                    document.getElementById('uploaded-file').style.display = 'block';
                    document.querySelector('.file-name').textContent = file.name;
                    
                    // Store file for upload
                    this.selectedFile = file;
                }
                
                removeFile() {
                    document.getElementById('receipt-upload-area').style.display = 'block';
                    document.getElementById('uploaded-file').style.display = 'none';
                    document.getElementById('receipt-file').value = '';
                    this.selectedFile = null;
                }
                
                async submitPayment() {
                    try {
                        // Create payment record
                        const paymentData = this.collectPaymentData();
                        
                        const response = await fetch(`/api/enrollments/${this.courseData.enrollmentId}/payments`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${localStorage.getItem('token')}`
                            },
                            body: JSON.stringify(paymentData)
                        });
                        
                        const result = await response.json();
                        
                        if (result.success) {
                            // Upload receipt if file selected
                            if (this.selectedFile) {
                                await this.uploadReceipt(result.data._id);
                            }
                            
                            alert('تم إرسال طلب الدفع بنجاح! سيتم مراجعته من قبل الإدارة.');
                            this.closeModal();
                            
                            // Redirect to payment status page
                            window.location.href = `/payment-status/${result.data._id}`;
                        } else {
                            alert('حدث خطأ: ' + result.message);
                        }
                    } catch (error) {
                        console.error('Payment submission error:', error);
                        alert('حدث خطأ في إرسال طلب الدفع. يرجى المحاولة مرة أخرى.');
                    }
                }
                
                collectPaymentData() {
                    const formData = {
                        paymentMethod: this.selectedMethod,
                        notes: document.getElementById('payment-notes').value
                    };
                    
                    // Add method-specific data
                    if (this.selectedMethod === 'baridimob') {
                        formData.baridimobPhoneNumber = document.getElementById('baridimob-phone').value;
                        formData.transactionId = document.getElementById('transaction-id').value;
                    } else if (this.selectedMethod === 'algerie_poste') {
                        formData.receiptNumber = document.getElementById('receipt-number').value;
                        formData.postOfficeLocation = document.getElementById('post-office').value;
                    } else if (this.selectedMethod === 'ccp') {
                        formData.ccpAccountNumber = document.getElementById('ccp-account').value;
                        formData.receiptNumber = document.getElementById('ccp-receipt').value;
                    }
                    
                    return formData;
                }
                
                async uploadReceipt(paymentId) {
                    const formData = new FormData();
                    formData.append('receiptFile', this.selectedFile);
                    
                    const response = await fetch(`/api/payments/${paymentId}/receipt`, {
                        method: 'PUT',
                        headers: {
                            'Authorization': `Bearer ${localStorage.getItem('token')}`
                        },
                        body: formData
                    });
                    
                    return response.json();
                }
                
                resetModal() {
                    this.currentStep = 1;
                    this.selectedMethod = null;
                    this.selectedFile = null;
                    
                    // Reset form
                    document.getElementById('payment-form').reset();
                    
                    // Reset UI
                    document.querySelectorAll('.payment-method').forEach(m => {
                        m.classList.remove('selected');
                    });
                    
                    document.getElementById('next-step-1').disabled = true;
                    
                    // Show first step
                    this.goToStep(1);
                    
                    // Reset file upload
                    this.removeFile();
                }
            }

            // Initialize payment modal
            const paymentModal = new PaymentModal();

            // Add event listeners to course registration buttons
            document.querySelectorAll('.register-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    
                    // Get course data (you'll need to implement this based on your data structure)
                    const courseCard = btn.closest('.course-card');
                    const courseData = {
                        title: courseCard.querySelector('.course-title').textContent,
                        price: courseCard.querySelector('.course-price').textContent.replace(/[^0-9]/g, ''),
                        enrollmentId: 'temp-enrollment-id' // You'll get this from enrollment process
                    };
                    
                    paymentModal.openModal(courseData);
                });
            });
