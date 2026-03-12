// استيراد بيانات المراحل (نفس البيانات من script.js)
const levelsData = [
    // ... (نفس بيانات المراحل من ملف script.js)
];

// تحميل التقدم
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

// عرض محتوى الدرس
function showLessonContent(level, lesson) {
    const modal = document.getElementById('lesson-modal');
    const lessonBody = document.getElementById('lesson-body');
    
    let content = '';
    
    switch(lesson.type) {
        case 'vocabulary':
            content = `
                <h2><i class="fas ${lesson.icon}"></i> ${lesson.title}</h2>
                <div class="vocabulary-lesson">
                    <h3>المفردات</h3>
                    <div class="words-grid">
                        ${generateVocabularyWords(level.id, lesson.id)}
                    </div>
                    <div class="exercise">
                        <h4>تمرين سريع</h4>
                        <p>اكتب معنى الكلمة:</p>
                        <input type="text" placeholder="اكتب الإجابة...">
                        <button onclick="checkAnswer(this)">تحقق</button>
                    </div>
                </div>
            `;
            break;
            
        case 'grammar':
            content = `
                <h2><i class="fas ${lesson.icon}"></i> ${lesson.title}</h2>
                <div class="grammar-lesson">
                    <div class="explanation">
                        <h3>الشرح</h3>
                        <p>${generateGrammarExplanation(level.id, lesson.id)}</p>
                    </div>
                    <div class="examples">
                        <h3>أمثلة</h3>
                        <ul>
                            ${generateGrammarExamples(level.id, lesson.id)}
                        </ul>
                    </div>
                    <div class="exercise">
                        <h4>تمرين</h4>
                        <p>أكمل الجمل التالية:</p>
                        <div class="exercise-questions">
                            ${generateGrammarExercise(level.id, lesson.id)}
                        </div>
                    </div>
                </div>
            `;
            break;
            
        case 'conversation':
            content = `
                <h2><i class="fas ${lesson.icon}"></i> ${lesson.title}</h2>
                <div class="conversation-lesson">
                    <div class="dialogue">
                        <h3>محادثة</h3>
                        ${generateConversation(level.id, lesson.id)}
                    </div>
                    <div class="phrases">
                        <h3>عبارات مهمة</h3>
                        <ul>
                            ${generatePhrases(level.id, lesson.id)}
                        </ul>
                    </div>
                    <div class="practice">
                        <h4>تطبيق عملي</h4>
                        <p>${generatePractice(level.id, lesson.id)}</p>
                    </div>
                </div>
            `;
            break;
            
        case 'listening':
            content = `
                <h2><i class="fas ${lesson.icon}"></i> ${lesson.title}</h2>
                <div class="listening-lesson">
                    <div class="audio-player">
                        <button onclick="playAudio(${level.id}, ${lesson.id})">
                            <i class="fas fa-play"></i> استمع
                        </button>
                    </div>
                    <div class="transcript">
                        <h3>النص المسموع</h3>
                        <p>${generateListeningTranscript(level.id, lesson.id)}</p>
                    </div>
                    <div class="comprehension">
                        <h4>أسئلة الفهم</h4>
                        ${generateComprehensionQuestions(level.id, lesson.id)}
                    </div>
                </div>
            `;
            break;
            
        case 'reading':
            content = `
                <h2><i class="fas ${lesson.icon}"></i> ${lesson.title}</h2>
                <div class="reading-lesson">
                    <div class="reading-text">
                        <h3>نص القراءة</h3>
                        <p>${generateReadingText(level.id, lesson.id)}</p>
                    </div>
                    <div class="vocabulary-box">
                        <h4>مفردات النص</h4>
                        <ul>
                            ${generateReadingVocabulary(level.id, lesson.id)}
                        </ul>
                    </div>
                    <div class="questions">
                        <h4>أسئلة على النص</h4>
                        ${generateReadingQuestions(level.id, lesson.id)}
                    </div>
                </div>
            `;
            break;
            
        case 'writing':
            content = `
                <h2><i class="fas ${lesson.icon}"></i> ${lesson.title}</h2>
                <div class="writing-lesson">
                    <div class="instructions">
                        <h3>التعليمات</h3>
                        <p>${generateWritingInstructions(level.id, lesson.id)}</p>
                    </div>
                    <div class="tips">
                        <h4>نصائح للكتابة</h4>
                        <ul>
                            ${generateWritingTips(level.id, lesson.id)}
                        </ul>
                    </div>
                    <div class="writing-area">
                        <textarea placeholder="اكتب إجابتك هنا..." rows="10"></textarea>
                        <button onclick="submitWriting(${level.id}, ${lesson.id})">إرسال</button>
                    </div>
                </div>
            `;
            break;
            
        case 'test':
            content = `
                <h2><i class="fas ${lesson.icon}"></i> ${lesson.title}</h2>
                <div class="test-lesson">
                    <div class="test-info">
                        <p>عدد الأسئلة: 20</p>
                        <p>الوقت المتوقع: 30 دقيقة</p>
                        <p>درجة النجاح: 70%</p>
                    </div>
                    <div class="test-questions">
                        ${generateTestQuestions(level.id, lesson.id)}
                    </div>
                    <button onclick="submitTest(${level.id}, ${lesson.id})" class="submit-test">إنهاء الاختبار</button>
                </div>
            `;
            break;
    }
    
    content += `
        <div class="lesson-complete">
            <button onclick="markLessonComplete(${level.id}, ${lesson.id})" class="complete-btn">
                <i class="fas fa-check"></i> تم إكمال الدرس
            </button>
        </div>
    `;
    
    lessonBody.innerHTML = content;
    modal.style.display = 'flex';
}

// دوال مساعدة لتوليد المحتوى التعليمي
function generateVocabularyWords(levelId, lessonId) {
    const vocabularies = {
        // المستوى الأول
        1_1: `
            <div class="word-item">A - a <span>Apple (تفاحة)</span></div>
            <div class="word-item">B - b <span>Ball (كرة)</span></div>
            <div class="word-item">C - c <span>Cat (قطة)</span></div>
            <div class="word-item">D - d <span>Dog (كلب)</span></div>
        `,
        1_2: `
            <div class="word-item">1 - One <span>واحد</span></div>
            <div class="word-item">2 - Two <span>اثنان</span></div>
            <div class="word-item">3 - Three <span>ثلاثة</span></div>
            <div class="word-item">4 - Four <span>أربعة</span></div>
        `,
        1_3: `
            <div class="word-item">Red <span>أحمر</span></div>
            <div class="word-item">Blue <span>أزرق</span></div>
            <div class="word-item">Yellow <span>أصفر</span></div>
            <div class="word-item">Green <span>أخضر</span></div>
        `
    };
    
    return vocabularies[`${levelId}_${lessonId}`] || 'محتوى غير متوفر حالياً';
}

function generateGrammarExplanation(levelId, lessonId) {
    const explanations = {
        // المستوى الأول - الضمائر
        1_5: 'الضمائر في اللغة الإنجليزية هي كلمات تحل محل الأسماء. تنقسم إلى ضمائر فاعل (I, You, He, She, It, We, They) وضمائر مفعول (Me, You, Him, Her, It, Us, Them).',
        
        // المستوى الثاني - verb to be
        2_7: 'أفعال الكون (be verbs) هي: am, is, are. نستخدم I مع am، و he/she/it مع is، و you/we/they مع are.',
        
        // المستوى الثالث - المضارع البسيط
        3_13: 'المضارع البسيط (Present Simple) نستخدمه للتعبير عن الحقائق والعادات والروتين اليومي. يتكون من الفعل في المصدر مع إضافة s للغائب المفرد.'
    };
    
    return explanations[`${levelId}_${lessonId}`] || 'شرح مفصل للقاعدة مع أمثلة تطبيقية';
}

function generateGrammarExamples(levelId, lessonId) {
    const examples = {
        1_5: `
            <li>I am a student. (أنا طالب)</li>
            <li>She is a teacher. (هي معلمة)</li>
            <li>We are friends. (نحن أصدقاء)</li>
        `,
        2_7: `
            <li>I am happy. (أنا سعيد)</li>
            <li>He is a doctor. (هو طبيب)</li>
            <li>They are at home. (هم في المنزل)</li>
        `,
        3_13: `
            <li>I wake up at 6 am. (أستيقظ في السادسة صباحاً)</li>
            <li>She works in a hospital. (هي تعمل في مستشفى)</li>
            <li>The sun rises in the east. (الشمس تشرق من الشرق)</li>
        `
    };
    
    return examples[`${levelId}_${lessonId}`] || '<li>مثال توضيحي ١</li><li>مثال توضيحي ٢</li>';
}

function generateGrammarExercise(levelId, lessonId) {
    const exercises = {
        1_5: `
            <div class="question">I ___ a student. (am/is/are)</div>
            <div class="question">She ___ my sister. (am/is/are)</div>
            <div class="question">They ___ playing football. (am/is/are)</div>
        `,
        2_7: `
            <div class="question">My name ___ Ahmed. (am/is/are)</div>
            <div class="question">We ___ from Egypt. (am/is/are)</div>
            <div class="question">The book ___ on the table. (am/is/are)</div>
        `
    };
    
    return exercises[`${levelId}_${lessonId}`] || '<div class="question">سؤال تدريبي ١</div><div class="question">سؤال تدريبي ٢</div>';
}

function generateConversation(levelId, lessonId) {
    const conversations = {
        1_6: `
            <div class="dialogue-line"><strong>Ahmed:</strong> Hello! I'm Ahmed. What's your name?</div>
            <div class="dialogue-line"><strong>Sarah:</strong> Hi Ahmed! I'm Sarah. Nice to meet you.</div>
            <div class="dialogue-line"><strong>Ahmed:</strong> Nice to meet you too. How are you?</div>
            <div class="dialogue-line"><strong>Sarah:</strong> I'm fine, thank you. And you?</div>
            <div class="dialogue-line"><strong>Ahmed:</strong> I'm good, thanks!</div>
        `,
        2_12: `
            <div class="dialogue-line"><strong>Student:</strong> Good morning, teacher!</div>
            <div class="dialogue-line"><strong>Teacher:</strong> Good morning! How are you today?</div>
            <div class="dialogue-line"><strong>Student:</strong> I'm great! I did my homework.</div>
            <div class="dialogue-line"><strong>Teacher:</strong> Excellent! Let me see it.</div>
        `
    };
    
    return conversations[`${levelId}_${lessonId}`] || '<div class="dialogue-line">نموذج محادثة تفاعلية</div>';
}

function generatePhrases(levelId, lessonId) {
    const phrases = {
        1_6: `
            <li>Hello! - مرحباً!</li>
            <li>Good morning! - صباح الخير!</li>
            <li>Nice to meet you! - سعدت بلقائك!</li>
            <li>How are you? - كيف حالك؟</li>
            <li>I'm fine - أنا بخير</li>
        `
    };
    
    return phrases[`${levelId}_${lessonId}`] || '<li>عبارة مهمة ١</li><li>عبارة مهمة ٢</li>';
}

function generatePractice(levelId, lessonId) {
    const practices = {
        1_6: 'قم بتقديم نفسك لزميلك باللغة الإنجليزية. استخدم التحيات المناسبة وأسأل عن حاله.',
        2_12: 'تخيل أنك في المدرسة. قم بتحية معلمك واسأله عن الدرس.'
    };
    
    return practices[`${levelId}_${lessonId}`] || 'تطبيق عملي على الدرس';
}

function generateListeningTranscript(levelId, lessonId) {
    const transcripts = {
        3_18: 'My name is John. I wake up at 7 o\'clock every morning. I eat breakfast and go to school. I like English class very much.',
        6_36: 'Interviewer: Tell me about yourself.\nCandidate: I have 5 years of experience in marketing.\nInterviewer: Why do you want this job?'
    };
    
    return transcripts[`${levelId}_${lessonId}`] || 'نص الاستماع للتدريب';
}

function generateComprehensionQuestions(levelId, lessonId) {
    const questions = {
        3_18: `
            <div class="question">What time does John wake up?</div>
            <div class="question">Does John like English class?</div>
        `
    };
    
    return questions[`${levelId}_${lessonId}`] || '<div class="question">سؤال ١</div><div class="question">سؤال ٢</div>';
}

function generateReadingText(levelId, lessonId) {
    const texts = {
        4_24: 'Once upon a time, there was a small cat named Mimi. She lived in a big house with a kind family. Every day, she played in the garden and chased butterflies.',
        7_41: 'The telephone was invented by Alexander Graham Bell in 1876. It changed the way people communicate forever.'
    };
    
    return texts[`${levelId}_${lessonId}`] || 'نص للقراءة والفهم';
}

function generateReadingVocabulary(levelId, lessonId) {
    const vocab = {
        4_24: `
            <li><strong>Once upon a time</strong> - كان يا ما كان</li>
            <li><strong>Small</strong> - صغير</li>
            <li><strong>Kind</strong> - لطيف</li>
            <li><strong>Chased</strong> - طارد</li>
        `
    };
    
    return vocab[`${levelId}_${lessonId}`] || '<li>كلمة - معناها</li>';
}

function generateReadingQuestions(levelId, lessonId) {
    const questions = {
        4_24: `
            <div class="question">What was the cat's name?</div>
            <div class="question">Where did she live?</div>
            <div class="question">What did she do every day?</div>
        `
    };
    
    return questions[`${levelId}_${lessonId}`] || '<div class="question">سؤال ١</div>';
}

function generateWritingInstructions(levelId, lessonId) {
    const instructions = {
        5_30: 'اكتب فقرة قصيرة عن نفسك. تحدث عن اسمك وعمرك وهواياتك وعائلتك. استخدم جمل بسيطة.',
        9_54: 'اكتب تقريراً عن موضوع تفضله. استخدم الكلام المنقول والجمل الشرطية.'
    };
    
    return instructions[`${levelId}_${lessonId}`] || 'اتبع التعليمات لكتابة موضوعك';
}

function generateWritingTips(levelId, lessonId) {
    const tips = {
        5_30: `
            <li>استخدم جمل قصيرة وبسيطة</li>
            <li>رتب أفكارك قبل البدء</li>
            <li>استخدم كلمات الربط المناسبة</li>
            <li>راجع كتابتك بعد الانتهاء</li>
        `
    };
    
    return tips[`${levelId}_${lessonId}`] || '<li>نصيحة ١</li>';
}

function generateTestQuestions(levelId, lessonId) {
    const tests = {
        12_72: `
            <div class="test-question">
                <p>1. Choose the correct form: She ___ to school every day.</p>
                <label><input type="radio" name="q1" value="go"> go</label>
                <label><input type="radio" name="q1" value="goes"> goes</label>
                <label><input type="radio" name="q1" value="going"> going</label>
            </div>
            <div class="test-question">
                <p>2. What is the past tense of "eat"?</p>
                <label><input type="radio" name="q2" value="eated"> eated</label>
                <label><input type="radio" name="q2" value="ate"> ate</label>
                <label><input type="radio" name="q2" value="eaten"> eaten</label>
            </div>
        `
    };
    
    return tests[`${levelId}_${lessonId}`] || '<div class="test-question">سؤال اختبار</div>';
}

// وظائف تفاعلية
window.playAudio = function(levelId, lessonId) {
    alert('سيتم تشغيل التسجيل الصوتي قريباً');
};

window.checkAnswer = function(button) {
    const input = button.previousElementSibling;
    if (input.value.trim() !== '') {
        alert('إجابة جيدة! استمر في التعلم');
    } else {
        alert('الرجاء كتابة إجابة');
    }
};

window.submitWriting = function(levelId, lessonId) {
    alert('تم إرسال كتابتك! سيتم مراجعتها قريباً');
};

window.submitTest = function(levelId, lessonId) {
    alert('تم إرسال الاختبار! جاري التصحيح...');
    setTimeout(() => {
        alert('تهانينا! لقد اجتزت الاختبار بنجاح');
        markLessonComplete(levelId, lessonId);
    }, 2000);
};

window.markLessonComplete = function(levelId, lessonId) {
    const level = levelsData.find(l => l.id === levelId);
    const lesson = level?.lessons.find(l => l.id === lessonId);
    
    if (lesson && !lesson.completed) {
        lesson.completed = true;
        saveProgress();
        
        // تحديث عرض الدرس في القائمة
        const lessonCard = document.querySelector(`[data-lesson-id="${lessonId}"]`);
        if (lessonCard) {
            lessonCard.classList.add('completed');
        }
        
        // تحديث التقدم
        updateLevelProgress(levelId);
        
        // إغلاق المودال
        document.getElementById('lesson-modal').style.display = 'none';
        
        // التحقق من اكتمال المستوى
        const completedLessons = level.lessons.filter(l => l.completed).length;
        if (completedLessons === level.lessons.length) {
            alert(`تهانينا! أكملت المستوى ${levelId} بنجاح!`);
        }
        
        // التحقق من اكتمال جميع المراحل
        const allCompleted = levelsData.every(l => 
            l.lessons.every(ls => ls.completed)
        );
        
        if (allCompleted) {
            window.location.href = 'index.html#certificate-modal';
        }
    }
};

// تحديث تقدم المستوى
function updateLevelProgress(levelId) {
    const level = levelsData.find(l => l.id === levelId);
    if (!level) return;
    
    const completedLessons = level.lessons.filter(l => l.completed).length;
    const progress = (completedLessons / level.lessons.length) * 100;
    
    const progressBar = document.getElementById('level-progress');
    const progressText = document.getElementById('progress-text');
    
    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }
    if (progressText) {
        progressText.textContent = `${completedLessons}/${level.lessons.length} دروس مكتملة`;
    }
}

// عرض دروس المستوى
function displayLevelLessons(levelId) {
    const level = levelsData.find(l => l.id === levelId);
    if (!level) {
        window.location.href = 'index.html';
        return;
    }
    
    // تحديث عنوان المستوى
    document.getElementById('level-title').textContent = `المستوى ${level.id}: ${level.title}`;
    
    // عرض الدروس
    const container = document.getElementById('lessons-container');
    container.innerHTML = '';
    
    level.lessons.forEach(lesson => {
        const lessonCard = document.createElement('div');
        lessonCard.className = `lesson-card ${lesson.completed ? 'completed' : ''}`;
        lessonCard.setAttribute('data-lesson-id', lesson.id);
        
        lessonCard.innerHTML = `
            <div class="lesson-icon"><i class="fas ${lesson.icon}"></i></div>
            <h3 class="lesson-title">${lesson.title}</h3>
            <p class="lesson-description">${lesson.description}</p>
            <div class="lesson-status">
                <span>${lesson.completed ? 'مكتمل ✓' : 'لم يبدأ'}</span>
                <i class="fas ${lesson.completed ? 'fa-check-circle' : 'fa-circle'}"></i>
            </div>
        `;
        
        lessonCard.addEventListener('click', () => {
            showLessonContent(level.id, lesson);
        });
        
        container.appendChild(lessonCard);
    });
    
    // تحديث شريط التقدم
    updateLevelProgress(levelId);
}

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // الحصول على معرف المستوى من الرابط
    const urlParams = new URLSearchParams(window.location.search);
    const levelId = parseInt(urlParams.get('id'));
    
    if (!levelId) {
        window.location.href = 'index.html';
        return;
    }
    
    loadProgress();
    displayLevelLessons(levelId);
    
    // رابط العودة
    document.getElementById('back-link').addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'index.html';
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
});