// بيانات المراحل التعليمية
const levelsData = [
    {
        id: 1,
        title: 'المستوى الأول: الأساسيات',
        description: 'الحروف والأرقام والمفردات الأساسية',
        icon: 'fa-solid fa-a',
        lessons: [
            { id: 1, title: 'الحروف الإنجليزية', description: 'تعلم الحروف ونطقها', type: 'vocabulary', icon: 'fa-solid fa-font', completed: false },
            { id: 2, title: 'الأرقام', description: 'الأرقام من 1 إلى 100', type: 'vocabulary', icon: 'fa-solid fa-calculator', completed: false },
            { id: 3, title: 'الألوان', description: 'أسماء الألوان', type: 'vocabulary', icon: 'fa-solid fa-palette', completed: false },
            { id: 4, title: 'أفراد العائلة', description: 'المفردات المتعلقة بالعائلة', type: 'vocabulary', icon: 'fa-solid fa-people-group', completed: false },
            { id: 5, title: 'الضمائر', description: 'ضمائر الفاعل والمفعول', type: 'grammar', icon: 'fa-solid fa-user', completed: false },
            { id: 6, title: 'تحية وتعريف', description: 'كيفية التحية والتعريف بالنفس', type: 'conversation', icon: 'fa-solid fa-handshake', completed: false }
        ]
    },
    {
        id: 2,
        title: 'المستوى الثاني: بناء الجمل',
        description: 'تكوين الجمل البسيطة والأفعال الأساسية',
        icon: 'fa-solid fa-b',
        lessons: [
            { id: 7, title: 'أفعال الكون', description: 'verb to be - am, is, are', type: 'grammar', icon: 'fa-solid fa-cube', completed: false },
            { id: 8, title: 'أدوات التنكير', description: 'a / an / the', type: 'grammar', icon: 'fa-solid fa-hashtag', completed: false },
            { id: 9, title: 'صفات الملكية', description: 'my, your, his, her', type: 'grammar', icon: 'fa-solid fa-heart', completed: false },
            { id: 10, title: 'أفعال شائعة', description: 'أكثر 50 فعل استخداماً', type: 'vocabulary', icon: 'fa-solid fa-person-running', completed: false },
            { id: 11, title: 'جملة اسمية', description: 'تكوين الجمل الاسمية', type: 'grammar', icon: 'fa-solid fa-pen', completed: false },
            { id: 12, title: 'محادثة: في المدرسة', description: 'مفردات وجمل متعلقة بالمدرسة', type: 'conversation', icon: 'fa-solid fa-school', completed: false }
        ]
    },
    {
        id: 3,
        title: 'المستوى الثالث: الأزمنة البسيطة',
        description: 'المضارع البسيط والماضي البسيط',
        icon: 'fa-solid fa-c',
        lessons: [
            { id: 13, title: 'المضارع البسيط', description: 'Present Simple', type: 'grammar', icon: 'fa-solid fa-clock', completed: false },
            { id: 14, title: 'الماضي البسيط', description: 'Past Simple', type: 'grammar', icon: 'fa-solid fa-calendar', completed: false },
            { id: 15, title: 'الأفعال الشاذة', description: 'Irregular Verbs', type: 'grammar', icon: 'fa-solid fa-list', completed: false },
            { id: 16, title: 'ظروف الزمن', description: 'Adverbs of Time', type: 'grammar', icon: 'fa-solid fa-hourglass', completed: false },
            { id: 17, title: 'محادثة: الروتين اليومي', description: 'Daily Routine', type: 'conversation', icon: 'fa-solid fa-sun', completed: false },
            { id: 18, title: 'نص استماع', description: 'تدريب على الاستماع', type: 'listening', icon: 'fa-solid fa-headphones', completed: false }
        ]
    },
    {
        id: 4,
        title: 'المستوى الرابع: الأزمنة المستمرة',
        description: 'المضارع المستمر والماضي المستمر',
        icon: 'fa-solid fa-d',
        lessons: [
            { id: 19, title: 'المضارع المستمر', description: 'Present Continuous', type: 'grammar', icon: 'fa-solid fa-play', completed: false },
            { id: 20, title: 'الماضي المستمر', description: 'Past Continuous', type: 'grammar', icon: 'fa-solid fa-film', completed: false },
            { id: 21, title: 'الفرق بين البسيط والمستمر', description: 'Simple vs Continuous', type: 'grammar', icon: 'fa-solid fa-scale-balanced', completed: false },
            { id: 22, title: 'أفعال الحركة', description: 'Action Verbs', type: 'vocabulary', icon: 'fa-solid fa-person-walking', completed: false },
            { id: 23, title: 'محادثة: في المطعم', description: 'At the Restaurant', type: 'conversation', icon: 'fa-solid fa-utensils', completed: false },
            { id: 24, title: 'قراءة: قصة قصيرة', description: 'Reading Comprehension', type: 'reading', icon: 'fa-solid fa-book-open', completed: false }
        ]
    },
    {
        id: 5,
        title: 'المستوى الخامس: الأزمنة التامة',
        description: 'المضارع التام والماضي التام',
        icon: 'fa-solid fa-e',
        lessons: [
            { id: 25, title: 'المضارع التام', description: 'Present Perfect', type: 'grammar', icon: 'fa-solid fa-check-double', completed: false },
            { id: 26, title: 'الماضي التام', description: 'Past Perfect', type: 'grammar', icon: 'fa-solid fa-backward-fast', completed: false },
            { id: 27, title: 'since و for', description: 'استخدامات since و for', type: 'grammar', icon: 'fa-solid fa-clock', completed: false },
            { id: 28, title: 'already, yet, just', description: 'ظروف الزمن مع المضارع التام', type: 'grammar', icon: 'fa-solid fa-gem', completed: false },
            { id: 29, title: 'محادثة: السفر', description: 'Travel Conversation', type: 'conversation', icon: 'fa-solid fa-plane', completed: false },
            { id: 30, title: 'كتابة: عن نفسك', description: 'Write About Yourself', type: 'writing', icon: 'fa-solid fa-pencil', completed: false }
        ]
    },
    {
        id: 6,
        title: 'المستوى السادس: الأفعال المساعدة',
        description: 'Modal Verbs: can, could, must, should',
        icon: 'fa-solid fa-f',
        lessons: [
            { id: 31, title: 'can و could', description: 'القدرة والإمكانية', type: 'grammar', icon: 'fa-solid fa-bolt', completed: false },
            { id: 32, title: 'must و have to', description: 'الوجوب والإلزام', type: 'grammar', icon: 'fa-solid fa-exclamation', completed: false },
            { id: 33, title: 'should و ought to', description: 'النصيحة', type: 'grammar', icon: 'fa-solid fa-lightbulb', completed: false },
            { id: 34, title: 'may و might', description: 'الاحتمالية', type: 'grammar', icon: 'fa-solid fa-question', completed: false },
            { id: 35, title: 'محادثة: في العمل', description: 'At Work', type: 'conversation', icon: 'fa-solid fa-briefcase', completed: false },
            { id: 36, title: 'استماع: مقابلة عمل', description: 'Job Interview', type: 'listening', icon: 'fa-solid fa-microphone', completed: false }
        ]
    },
    {
        id: 7,
        title: 'المستوى السابع: المبني للمجهول',
        description: 'Passive Voice',
        icon: 'fa-solid fa-g',
        lessons: [
            { id: 37, title: 'المبني للمجهول في المضارع', description: 'Present Passive', type: 'grammar', icon: 'fa-solid fa-rotate', completed: false },
            { id: 38, title: 'المبني للمجهول في الماضي', description: 'Past Passive', type: 'grammar', icon: 'fa-solid fa-rotate-left', completed: false },
            { id: 39, title: 'المبني للمجهول مع الأزمنة التامة', description: 'Perfect Passive', type: 'grammar', icon: 'fa-solid fa-arrows-rotate', completed: false },
            { id: 40, title: 'المبني للمجهول مع الأفعال المساعدة', description: 'Modal Passive', type: 'grammar', icon: 'fa-solid fa-gears', completed: false },
            { id: 41, title: 'قراءة: اختراعات', description: 'Inventions', type: 'reading', icon: 'fa-solid fa-microchip', completed: false },
            { id: 42, title: 'كتابة: وصف عملية', description: 'Describe a Process', type: 'writing', icon: 'fa-solid fa-list-check', completed: false }
        ]
    },
    {
        id: 8,
        title: 'المستوى الثامن: الجمل الشرطية',
        description: 'Conditional Sentences',
        icon: 'fa-solid fa-h',
        lessons: [
            { id: 43, title: 'الشرط الصفري', description: 'Zero Conditional', type: 'grammar', icon: 'fa-solid fa-circle', completed: false },
            { id: 44, title: 'الشرط الأول', description: 'First Conditional', type: 'grammar', icon: 'fa-solid fa-circle-1', completed: false },
            { id: 45, title: 'الشرط الثاني', description: 'Second Conditional', type: 'grammar', icon: 'fa-solid fa-circle-2', completed: false },
            { id: 46, title: 'الشرط الثالث', description: 'Third Conditional', type: 'grammar', icon: 'fa-solid fa-circle-3', completed: false },
            { id: 47, title: 'محادثة: المواقف الافتراضية', description: 'Hypothetical Situations', type: 'conversation', icon: 'fa-solid fa-cloud', completed: false },
            { id: 48, title: 'استماع: نصائح وحكم', description: 'Advice and Wisdom', type: 'listening', icon: 'fa-solid fa-ear-listen', completed: false }
        ]
    },
    {
        id: 9,
        title: 'المستوى التاسع: الكلام المنقول',
        description: 'Reported Speech',
        icon: 'fa-solid fa-i',
        lessons: [
            { id: 49, title: 'تحويل الجمل الخبرية', description: 'Reported Statements', type: 'grammar', icon: 'fa-solid fa-quote-right', completed: false },
            { id: 50, title: 'تحويل الأسئلة', description: 'Reported Questions', type: 'grammar', icon: 'fa-solid fa-circle-question', completed: false },
            { id: 51, title: 'تحويل الأوامر', description: 'Reported Commands', type: 'grammar', icon: 'fa-solid fa-bullhorn', completed: false },
            { id: 52, title: 'تغير الظروف والزمن', description: 'Time and Place Changes', type: 'grammar', icon: 'fa-solid fa-clock', completed: false },
            { id: 53, title: 'قراءة: مقابلات', description: 'Interviews', type: 'reading', icon: 'fa-solid fa-newspaper', completed: false },
            { id: 54, title: 'كتابة: تقرير', description: 'Writing a Report', type: 'writing', icon: 'fa-solid fa-file-lines', completed: false }
        ]
    },
    {
        id: 10,
        title: 'المستوى العاشر: صيغ المصدر',
        description: 'Gerunds and Infinitives',
        icon: 'fa-solid fa-j',
        lessons: [
            { id: 55, title: 'المصدر مع to', description: 'To + Infinitive', type: 'grammar', icon: 'fa-solid fa-arrow-right-to-bracket', completed: false },
            { id: 56, title: 'الفعل + ing', description: 'Gerunds', type: 'grammar', icon: 'fa-solid fa-i-cursor', completed: false },
            { id: 57, title: 'الأفعال التي تتبعها ing', description: 'Verbs + Gerunds', type: 'grammar', icon: 'fa-solid fa-list', completed: false },
            { id: 58, title: 'الأفعال التي تتبعها to', description: 'Verbs + Infinitives', type: 'grammar', icon: 'fa-solid fa-list', completed: false },
            { id: 59, title: 'محادثة: الهوايات', description: 'Hobbies', type: 'conversation', icon: 'fa-solid fa-futbol', completed: false },
            { id: 60, title: 'كتابة: عن هوايتك', description: 'Write About Your Hobby', type: 'writing', icon: 'fa-solid fa-feather', completed: false }
        ]
    },
    {
        id: 11,
        title: 'المستوى الحادي عشر: صيغ التفضيل',
        description: 'Comparatives and Superlatives',
        icon: 'fa-solid fa-k',
        lessons: [
            { id: 61, title: 'صفات المقارنة', description: 'Comparative Adjectives', type: 'grammar', icon: 'fa-solid fa-arrow-up-wide-short', completed: false },
            { id: 62, title: 'صفات التفضيل', description: 'Superlative Adjectives', type: 'grammar', icon: 'fa-solid fa-arrow-down-wide-short', completed: false },
            { id: 63, title: 'المقارنة مع as...as', description: 'Equality Comparisons', type: 'grammar', icon: 'fa-solid fa-equals', completed: false },
            { id: 64, title: 'المقارنة مع less و the least', description: 'Less and Least', type: 'grammar', icon: 'fa-solid fa-less-than', completed: false },
            { id: 65, title: 'قراءة: مقارنة بين مدن', description: 'Comparing Cities', type: 'reading', icon: 'fa-solid fa-city', completed: false },
            { id: 66, title: 'استماع: أفضل الخيارات', description: 'Best Choices', type: 'listening', icon: 'fa-solid fa-star', completed: false }
        ]
    },
    {
        id: 12,
        title: 'المستوى الثاني عشر: الاحتراف',
        description: 'Advanced Topics and Review',
        icon: 'fa-solid fa-l',
        lessons: [
            { id: 67, title: 'جمل الوصل', description: 'Relative Clauses', type: 'grammar', icon: 'fa-solid fa-link', completed: false },
            { id: 68, title: 'صيغ الربط', description: 'Connectives', type: 'grammar', icon: 'fa-solid fa-chain', completed: false },
            { id: 69, title: 'التعبيرات الاصطلاحية', description: 'Idioms', type: 'vocabulary', icon: 'fa-solid fa-comment', completed: false },
            { id: 70, title: 'الأفعال المركبة', description: 'Phrasal Verbs', type: 'vocabulary', icon: 'fa-solid fa-truck-fast', completed: false },
            { id: 71, title: 'مراجعة شاملة', description: 'Comprehensive Review', type: 'grammar', icon: 'fa-solid fa-repeat', completed: false },
            { id: 72, title: 'اختبار المستوى', description: 'Level Test', type: 'test', icon: 'fa-solid fa-clipboard-list', completed: false }
        ]
    }
];

// تحميل البيانات من localStorage
function loadProgress() {
    const savedProgress = localStorage.getItem('englishHeroProgress');
    if (savedProgress) {
        const progress = JSON.parse(savedProgress);
        levelsData.forEach((level, levelIndex) => {
            level.lessons.forEach((lesson, lessonIndex) => {
                if (progress[`level_${level.id}_lesson_${lesson.id}`]) {
                    lesson.completed = true;
                }
            });
        });
    }
}

// حفظ التقدم
function saveProgress() {
    const progress = {};
    levelsData.forEach(level => {
        level.lessons.forEach(lesson => {
            progress[`level_${level.id}_lesson_${lesson.id}`] = lesson.completed;
        });
    });
    localStorage.setItem('englishHeroProgress', JSON.stringify(progress));
}

// عرض المراحل في الصفحة الرئيسية
function displayLevels() {
    const levelsGrid = document.getElementById('levels-grid');
    if (!levelsGrid) return;

    levelsGrid.innerHTML = '';
    
    levelsData.forEach(level => {
        const completedLessons = level.lessons.filter(lesson => lesson.completed).length;
        const progress = (completedLessons / level.lessons.length) * 100;
        
        const levelCard = document.createElement('div');
        levelCard.className = 'level-card';
        if (progress === 100) levelCard.classList.add('completed');
        
        levelCard.innerHTML = `
            <div class="level-icon"><i class="fas ${level.icon}"></i></div>
            <div class="level-number">المرحلة ${level.id}</div>
            <h3 class="level-title">${level.title}</h3>
            <p class="level-description">${level.description}</p>
            <div class="level-progress">
                <div class="level-progress-bar" style="width: ${progress}%"></div>
            </div>
            <div class="level-status">
                <span>${completedLessons}/${level.lessons.length} دروس</span>
                ${progress === 100 ? '<span class="completed-badge"><i class="fas fa-check-circle"></i> مكتملة</span>' : ''}
            </div>
        `;
        
        levelCard.addEventListener('click', () => {
            window.location.href = `level.html?id=${level.id}`;
        });
        
        levelsGrid.appendChild(levelCard);
    });
}

// التحقق من اكتمال جميع المراحل
function checkAllLevelsCompleted() {
    const allCompleted = levelsData.every(level => 
        level.lessons.every(lesson => lesson.completed)
    );
    
    if (allCompleted) {
        const modal = document.getElementById('certificate-modal');
        if (modal) {
            // التحقق من عدم وجود طلب سابق
            const requests = JSON.parse(localStorage.getItem('certificateRequests') || '[]');
            const nationalId = document.getElementById('national-id')?.value;
            
            if (!requests.some(r => r.nationalId === nationalId)) {
                modal.style.display = 'flex';
            }
        }
    }
}

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    displayLevels();
    
    // إغلاق المودال
    document.querySelectorAll('.close').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });
    
    // إرسال نموذج الشهادة
    const certificateForm = document.getElementById('certificate-form');
    if (certificateForm) {
        certificateForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const fullname = document.getElementById('fullname').value;
            const nationalId = document.getElementById('national-id').value;
            const contactType = document.getElementById('contact-type').value;
            const contactValue = document.getElementById('contact-value').value;
            
            // حفظ الطلب
            const requests = JSON.parse(localStorage.getItem('certificateRequests') || '[]');
            
            // التحقق من عدم تكرار الطلب
            const existingRequest = requests.find(r => r.nationalId === nationalId);
            if (existingRequest) {
                alert('لديك طلب سابق قيد المراجعة');
                return;
            }
            
            const request = {
                id: Date.now(),
                fullname,
                nationalId,
                contact: `${contactType}: ${contactValue}`,
                date: new Date().toLocaleString('ar-EG'),
                status: 'pending'
            };
            
            requests.push(request);
            localStorage.setItem('certificateRequests', JSON.stringify(requests));
            
            alert('تم إرسال طلبك بنجاح! الشهادة قيد المراجعة. سيتم التواصل معك قريباً.');
            certificateForm.reset();
            document.getElementById('certificate-modal').style.display = 'none';
        });
    }
    
    // النقر خارج المودال لإغلاقه
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
});