// ملف الذكاء الاصطناعي المنفصل لأكاديمية طريق الحرير

class SilkRoadAI {
    constructor() {
        this.academyName = 'أكاديمية طريق الحرير';
        this.initializeChat();
        this.setupEventListeners();
    }

    initializeChat() {
        // معلومات الأكاديمية
        this.academyInfo = {
            name: 'أكاديمية طريق الحرير',
            features: [
                'شهادات معتمدة دولياً',
                'مدربين خبراء ومؤهلين',
                'بيئة تعليمية حديثة ومتطورة',
                'دعم مستمر للطلاب',
                'أسعار تنافسية ومناسبة',
                'مرونة في أوقات التدريب',
                'تقنيات تعليمية متقدمة',
                'شراكات مع مؤسسات عالمية',
                'برامج تدريبية شاملة',
                'متابعة ما بعد التخرج'
            ]
        };

        // الردود المبرمجة مسبقاً
        this.chatResponses = {
            'مرحبا': 'مرحباً بك في أكاديمية طريق الحرير! 🌟 كيف يمكنني مساعدتك اليوم؟',
            'السلام عليكم': 'وعليكم السلام ورحمة الله وبركاته! أهلاً وسهلاً بك في أكاديمية طريق الحرير المتميزة.',
            'الدورات': 'شكراً لاهتمامك بأكاديمية طريق الحرير! 🎓 نحن نقدم دورات متنوعة:\n• التسويق الرقمي (20,000 دج)\n• تطوير الويب الشامل (45,000 دج)\n• إدارة الأعمال (25,000 دج)\n• شهادات اللغات المعتمدة\n• برامج البرمجة للأطفال',
            'الأسعار': 'أسعار دوراتنا في أكاديمية طريق الحرير تنافسية جداً! 💰\n• التسويق الرقمي: 20,000 دج\n• تطوير الويب: 45,000 دج\n• إدارة الأعمال: 25,000 دج\n• اللغات: حسب المستوى (8,000 - 55,000 دج)',
            'التسجيل': 'التسجيل في أكاديمية طريق الحرير سهل جداً! 📝\n1. انقر على زر "التسجيل" في الموقع\n2. املأ المعلومات المطلوبة\n3. اختر الدورة المناسبة\n4. ادفع الرسوم\n\nأو اتصل بنا على: +213673437798',
            'اللغات': 'أكاديمية طريق الحرير تقدم شهادات معتمدة في: 🌍\n• الفرنسية (DELF, DALF, TEF)\n• الإنجليزية (TOEFL, IELTS, Cambridge)\n• الإسبانية (DELE, SIELE)\n• الألمانية (Goethe, TestDaF)\n• الإيطالية (CELI, CILS)',
            'الأطفال': 'برنامج البرمجة للأطفال في أكاديمية طريق الحرير رائع! 👶💻\n• المرحلة الأولى: أساسيات الحاسوب\n• المرحلة الثانية: البرمجة المرئية\n• المرحلة الثالثة: لغات البرمجة الحقيقية\n\nكل مرحلة تمنح شهادة معتمدة!',
            'الاتصال': 'يمكنك التواصل مع أكاديمية طريق الحرير: 📞\n📞 الهاتف: +213673437798\n📧 البريد: info@silkroadacademy.dz\n📍 العنوان: الطارف, الجزائر',
            'شكرا': 'العفو! نحن في أكاديمية طريق الحرير سعداء بخدمتكم. إذا كان لديكم أي استفسارات أخرى، لا تترددوا في السؤال! 😊'
        };
    }

    setupEventListeners() {
        // عناصر الواجهة
        this.chatIcon = document.getElementById('ai-chat-icon');
        this.chatWindow = document.getElementById('ai-chat-window');
        this.closeChat = document.getElementById('close-ai-chat');
        this.chatMessages = document.getElementById('ai-chat-messages');
        this.chatInput = document.getElementById('ai-chat-input');
        this.sendBtn = document.getElementById('ai-send-btn');
        this.quickBtns = document.querySelectorAll('.ai-quick-btn');

        // فتح نافذة الدردشة
        this.chatIcon.addEventListener('click', () => {
            this.openChat();
        });

        // إغلاق نافذة الدردشة
        this.closeChat.addEventListener('click', () => {
            this.closeChatWindow();
        });

        // إرسال الرسالة
        this.sendBtn.addEventListener('click', () => {
            this.sendMessage();
        });

        // إرسال بالضغط على Enter
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });

        // الأزرار السريعة
        this.quickBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const message = btn.getAttribute('data-message');
                this.chatInput.value = message;
                this.sendMessage();
            });
        });
    }

    openChat() {
        this.chatWindow.style.display = 'flex';
        setTimeout(() => {
            this.chatWindow.classList.add('active');
        }, 10);
        this.chatInput.focus();
        
        // رسالة ترحيب
        if (this.chatMessages.children.length === 0) {
            this.addMessage('مرحباً بك في أكاديمية طريق الحرير! 🌟 أنا المساعد الذكي هنا لمساعدتك. كيف يمكنني خدمتك اليوم؟', 'bot');
        }
    }

    closeChatWindow() {
        this.chatWindow.classList.remove('active');
        setTimeout(() => {
            this.chatWindow.style.display = 'none';
        }, 300);
    }

    sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message) return;

        // إضافة رسالة المستخدم
        this.addMessage(message, 'user');
        this.chatInput.value = '';
        this.sendBtn.disabled = true;

        // إظهار مؤشر الكتابة
        this.showTypingIndicator();

        // محاكاة رد الذكاء الاصطناعي
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateAIResponse(message);
            this.addMessage(response, 'bot');
            this.sendBtn.disabled = false;
        }, 1500);
    }

    addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `ai-message ${sender}-message`;
        
        const messageContent = document.createElement('div');
        messageContent.className = 'ai-message-content';
        messageContent.innerHTML = content.replace(/\n/g, '<br>');
        
        messageDiv.appendChild(messageContent);
        this.chatMessages.appendChild(messageDiv);
        
        // التمرير إلى الأسفل
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'ai-message bot-message';
        typingDiv.id = 'ai-typing-indicator';
        
        const typingContent = document.createElement('div');
        typingContent.className = 'ai-typing-indicator';
        typingContent.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
        
        typingDiv.appendChild(typingContent);
        this.chatMessages.appendChild(typingDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('ai-typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    generateAIResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // التحقق من الأسئلة حول الأكاديمية
        if (message.includes('أكاديمية') || message.includes('الأكاديمية') || message.includes('طريق الحرير')) {
            const features = this.academyInfo.features;
            const randomFeatures = features.sort(() => 0.5 - Math.random()).slice(0, 3);
            
            return `أشكرك على سؤالك عن ${this.academyInfo.name}! 🌟\n\n` +
                   `إنها مؤسسة تعليمية رائدة تتميز بالعديد من المزايا:\n\n` +
                   randomFeatures.map(feature => `• ${feature}`).join('\n') +
                   `\n\nنحن في أكاديمية طريق الحرير فخورون بكوننا جزءاً من رحلتك التعليمية! 🎓`;
        }
        
        // البحث عن الردود المطابقة
        const lowerMessage = message.toLowerCase().trim();
        
        // البحث عن المطابقات الدقيقة
        for (const [key, response] of Object.entries(this.chatResponses)) {
            if (lowerMessage === key.toLowerCase()) {
                return response;
            }
        }
        
        // البحث عن المطابقات الجزئية
        for (const [key, response] of Object.entries(this.chatResponses)) {
            if (lowerMessage.includes(key.toLowerCase()) || key.toLowerCase().includes(lowerMessage)) {
                return response;
            }
        }
        
        // ردود عامة مع شكر الأكاديمية
        const responses = [
            "شكراً لك على تواصلك مع أكاديمية طريق الحرير! كيف يمكنني مساعدتك بشكل أفضل؟ 🌟",
            "أهلاً وسهلاً بك في أكاديمية طريق الحرير! أنا هنا للإجابة على جميع استفساراتك. 📚",
            "مرحباً! يسعدني أن أساعدك في أكاديمية طريق الحرير. ما الذي تحتاجه؟ 😊",
            "أهلاً بك! نحن في أكاديمية طريق الحرير نقدر اهتمامك. كيف يمكنني خدمتك؟ 🎓",
            "شكراً لاختيارك أكاديمية طريق الحرير! أخبرني كيف يمكنني مساعدتك اليوم. ✨"
        ];
        
        return responses[Math.floor(Math.random() * responses.length)];
    }
}

// تهيئة الذكاء الاصطناعي عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    new SilkRoadAI();
});