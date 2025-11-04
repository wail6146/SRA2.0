const express = require('express');
const app = express();
app.use(express.json());

// دالة الذكاء الاصطناعي الخاصة بك
async function generateAIResponse(userMessage, intent, entities) {
    // هنا تضع منطق الذكاء الاصطناعي الخاص بك
    // يمكن أن يكون OpenAI، أو نموذج محلي، أو أي نظام آخر
    
    let response = "";
    
    switch(intent) {
        case 'ask_courses':
            response = await handleCoursesQuery(userMessage, entities);
            break;
        case 'ask_prices':
            response = await handlePricesQuery(userMessage, entities);
            break;
        case 'greet':
            response = "مرحباً! كيف يمكنني مساعدتك اليوم؟";
            break;
        default:
            response = await handleGeneralQuery(userMessage, entities);
    }
    
    return response;
}

async function handleCoursesQuery(message, entities) {
    // منطق معالجة استفسارات الدورات
    return "لدينا دورات متنوعة في التسويق الرقمي، تطوير الويب، وإدارة الأعمال.";
}

async function handlePricesQuery(message, entities) {
    // منطق معالجة استفسارات الأسعار
    return "أسعار دوراتنا تتراوح بين 100-500 دولار حسب نوع الدورة.";
}

async function handleGeneralQuery(message, entities) {
    // استدعاء نموذج الذكاء الاصطناعي العام
    // مثال باستخدام OpenAI
    const openai = require('openai');
    // ... كود الاستدعاء
    return "إجابة من الذكاء الاصطناعي";
}

app.post('/api/generate-response', async (req, res) => {
    try {
        const { user_message, intent, entities, confidence } = req.body;
        
        console.log('Received from Rasa:', {
            message: user_message,
            intent: intent,
            entities: entities,
            confidence: confidence
        });
        
        const aiResponse = await generateAIResponse(user_message, intent, entities);
        
        res.json({
            message: aiResponse,
            processed_by: 'custom_ai',
            original_intent: intent
        });
        
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({
            message: "عذراً، حدث خطأ في معالجة طلبك.",
            error: error.message
        });
    }
});

app.listen(5001, () => {
    console.log('AI Server running on port 5001');
});