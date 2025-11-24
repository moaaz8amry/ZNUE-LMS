// ========== INTERNATIONALIZATION (i18n) ==========
const translations = {
    ar: {
        login: 'تسجيل الدخول',
        logout: 'خروج',
        profile: 'الملف الشخصي',
        welcome: 'مرحباً بك في بوابتك التعليمية',
        welcomeUser: 'أهلاً بك يا {name} في بوابتك التعليمية 🚀',
        schedule: 'جدولك اليوم',
        resources: 'المصادر',
        notifications: 'الإشعارات',
        mySchedule: '📅 جدولي الدراسي',
        addClass: '+ إضافة محاضرة',
        loading: 'جاري التحميل...',
        noClasses: 'لا يوجد محاضرات مضافة. ابدأ بإضافة جدولك!',
        delete: 'حذف',
        confirmDelete: 'هل أنت متأكد من الحذف؟',
        error: 'خطأ',
        saveError: 'خطأ في الحفظ',
        day: 'اليوم (مثال: الأحد)',
        time: 'الوقت (مثال: 10:00 AM)',
        location: 'المكان (القاعة/المعمل)',
        subject: 'اسم المادة',
        noNotifications: 'لا توجد إشعارات حالياً',
        updatesHere: 'سيتم عرض التحديثات هنا',
        viewFile: 'عرض الملف',
        errorLoading: 'خطأ في تحميل الإشعارات',
        tryLater: 'يرجى المحاولة لاحقاً',
        home: 'الرئيسية',
        levels: 'المستويات',
        gpa: 'المعدل',
        allLevels: 'كل المستويات',
        level000: 'المستوى 000',
        level100: 'المستوى 100',
        level200: 'المستوى 200',
        level300: 'المستوى 300',
        level400: 'المستوى 400',
        // Dashboard
        dashboardTitle: 'مرحباً بك في بوابتك التعليمية',
        yourScheduleToday: 'جدولك اليوم',
        // Sections
        chooseLevel: 'اختر المستوى',
        educationalResources: 'مصادر تعليمية',
        moreInformation: 'المزيد من المعلومات',
        aboutUs: 'من نحن؟',
        // GPA Calculator
        gpaCalculator: 'حاسبة المعدل التراكمي',
        courseName: 'اسم المادة',
        grade: 'الدرجة',
        credits: 'الساعات المعتمدة',
        addCourse: 'إضافة مادة',
        calculate: 'احسب',
        reset: 'إعادة تعيين',
        saveCourses: 'حفظ في ملفي',
        gpa: 'المعدل التراكمي',
        // Schedule
        addLecture: 'إضافة محاضرة',
        noSchedule: 'لا يوجد محاضرات مضافة. ابدأ بإضافة جدولك!',
        loadingSchedule: 'جاري تحميل الجدول...',
        // Buttons
        viewFile: 'عرض الملف',
        remove: 'إزالة',
        // Info Cards
        prerequisites: 'مواد تعتمد علي أخري',
        prereqDesc: 'اكتشف المواد اللي بتقفل مواد تانية لفهم التسلسل الدراسي.',
        viewMap: 'عرض العلاقات',
        studyPlan: 'خطة الدراسة الكاملة',
        planDesc: 'تعرّف على كل المواد التي ستدرسها على مدار 5 سنوات.',
        browseCourses: 'تصفح المواد',
        regulations: 'لائحة القسم',
        regulationsDesc: 'تفاصيل مواد ولوائح الدراسة والمقررات الرسمية.',
        viewRegulations: 'مشاهدة اللائحة',
        faq: 'الأسئلة الشائعة',
        faqDesc: 'إجابات على أشهر الأسئلة حول القسم.',
        readQuestions: 'اقرأ الأسئلة',
        terms: 'مصطلحات هندسية',
        termsDesc: 'أهم مصطلحات هندسية حول القسم.',
        // About
        aboutText: 'نحن طلاب قسم هندسة الميكاترونكس، نسعى لتوفير منصة متكاملة لمساعدة الطلاب في مسيرتهم الدراسية.',
        learnMore: 'اعرف المزيد عن القسم',
        // Footer
        footerRights: 'جميع الحقوق محفوظة © 2025 Mechatronics Data',
        // Schedule Table
        actions: 'إجراءات'
    },
    en: {
        login: 'Login',
        logout: 'Logout',
        profile: 'Profile',
        welcome: 'Welcome to Your Student Portal',
        welcomeUser: 'Welcome {name} to your Student Portal 🚀',
        schedule: 'Your Schedule',
        resources: 'Resources',
        notifications: 'Notifications',
        mySchedule: '📅 My Schedule',
        addClass: '+ Add Class',
        loading: 'Loading...',
        noClasses: 'No classes added yet. Start adding your schedule!',
        delete: 'Delete',
        confirmDelete: 'Are you sure you want to delete?',
        error: 'Error',
        saveError: 'Save Error',
        day: 'Day',
        time: 'Time',
        location: 'Location',
        subject: 'Subject',
        noNotifications: 'No notifications at the moment',
        updatesHere: 'Updates will appear here',
        viewFile: 'View File',
        errorLoading: 'Error loading notifications',
        tryLater: 'Please try again later',
        home: 'Home',
        levels: 'Levels',
        gpa: 'GPA',
        allLevels: 'All Levels',
        level000: 'Level 000',
        level100: 'Level 100',
        level200: 'Level 200',
        level300: 'Level 300',
        level400: 'Level 400',
        // Dashboard
        dashboardTitle: 'Welcome to Your Student Portal',
        yourScheduleToday: 'Your Schedule Today',
        // Sections
        chooseLevel: 'Choose Level',
        educationalResources: 'Educational Resources',
        moreInformation: 'More Information',
        aboutUs: 'About Us',
        // GPA Calculator
        gpaCalculator: 'GPA Calculator',
        courseName: 'Course Name',
        grade: 'Grade',
        credits: 'Credits',
        addCourse: 'Add Course',
        calculate: 'Calculate',
        reset: 'Reset',
        saveCourses: 'Save to Profile',
        // Schedule
        addLecture: 'Add Lecture',
        noSchedule: 'No classes added yet. Start adding your schedule!',
        loadingSchedule: 'Loading schedule...',
        // Buttons
        remove: 'Remove',
        menu: 'Menu',
        // Info Cards
        prerequisites: 'Prerequisites',
        prereqDesc: 'Discover prerequisites to understand the course sequence.',
        viewMap: 'View Map',
        studyPlan: 'Full Study Plan',
        planDesc: 'Learn about all courses you will study over 5 years.',
        browseCourses: 'Browse Courses',
        regulations: 'Department Regulations',
        regulationsDesc: 'Details of study regulations and official courses.',
        viewRegulations: 'View Regulations',
        faq: 'FAQ',
        faqDesc: 'Answers to common questions about the department.',
        readQuestions: 'Read Questions',
        terms: 'Engineering Terms',
        termsDesc: 'Important engineering terms related to the department.',
        // About
        aboutText: 'We are Mechatronics students, striving to provide a comprehensive platform to help students in their academic journey.',
        learnMore: 'Learn More About Us',
        // Footer
        footerRights: 'All rights reserved © 2025 Mechatronics Data',
        // Schedule Table
        actions: 'Actions'
    }
};

let currentLang = localStorage.getItem('language') || 'ar';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    const langText = document.getElementById('lang-text');
    if (langText) langText.textContent = lang === 'ar' ? 'EN' : 'AR';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    updateDynamicTranslations();
}

function updateDynamicTranslations() {
    const username = localStorage.getItem('username');
    const welcomeMsg = document.getElementById('dashboard-welcome-msg');
    if (welcomeMsg && username) {
        welcomeMsg.textContent = translations[currentLang].welcomeUser.replace('{name}', username);
    }

    if (typeof loadSchedule === 'function') {
        loadSchedule();
    }

    if (typeof loadNotificationsFromDB === 'function') {
        loadNotificationsFromDB(currentNotificationLevel);
    }

    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        const level = btn.dataset.level;
        btn.textContent = translations[currentLang][level === 'all' ? 'allLevels' : `level${level}`];
    });
}

// Initialize language on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setLanguage(currentLang);
        document.getElementById('lang-toggle')?.addEventListener('click', () => {
            setLanguage(currentLang === 'ar' ? 'en' : 'ar');
        });
    });
} else {
    setLanguage(currentLang);
    document.getElementById('lang-toggle')?.addEventListener('click', () => {
        setLanguage(currentLang === 'ar' ? 'en' : 'ar');
    });
}

// ========== NOTIFICATION SYSTEM - USE LOCAL DATABASE ==========
let currentNotificationLevel = 'all';

async function loadNotificationsFromDB(level = 'all') {
    currentNotificationLevel = level;
    const container = document.getElementById('notifications-list');
    if (!container) return;

    try {
        const response = await fetch(`/api/resources?level=${level}`, {
            headers: { 'Authorization': localStorage.getItem('token') }
        });

        if (!response.ok) throw new Error('Failed to fetch notifications');

        const files = await response.json();

        // Level priority for sorting (000 first, then 100, 200, 300, 400)
        const levelPriority = { '000': 0, '100': 1, '200': 2, '300': 3, '400': 4 };

        const notifications = files
            .filter(f => f.mime_type && f.mime_type.includes('pdf'))
            .sort((a, b) => {
                // First sort by level priority
                const levelA = levelPriority[a.level] !== undefined ? levelPriority[a.level] : 999;
                const levelB = levelPriority[b.level] !== undefined ? levelPriority[b.level] : 999;
                if (levelA !== levelB) return levelA - levelB;

                // Then by date (newest first within same level)
                return new Date(b.updated_time) - new Date(a.updated_time);
            })
            .slice(0, 10);

        if (notifications.length === 0) {
            container.innerHTML = `
                <div class="info-card notification-card">
                    <h3>${translations[currentLang].noNotifications}</h3>
                    <p>${translations[currentLang].updatesHere}</p>
                </div>
            `;
        } else {
            const isMobile = window.innerWidth <= 767;
            container.innerHTML = notifications.map(notif => `
                <div class="info-card notification-card" style="text-align: ${currentLang === 'ar' ? 'right' : 'left'}; padding: ${isMobile ? '0.8rem' : '1.2rem'};">
                    <div class="notification-card-header" style="gap: ${isMobile ? '0.5rem' : '0.8rem'};">
                        <div style="flex: 1;">
                            <h3 style="font-size: ${isMobile ? '0.9rem' : '1.1rem'}; margin-bottom: 0.5rem;">${notif.name}</h3>
                            <p style="font-size: ${isMobile ? '0.75rem' : '0.85rem'}; color: #666; margin: 0;">
                                📅 ${new Date(notif.updated_time).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            })}
                                ${notif.level ? ` | 📚 ${translations[currentLang]['level' + notif.level] || notif.level}` : ''}
                            </p>
                        </div>
                    </div>
                    <a href="${notif.url}" target="_blank" class="general-button" style="display: inline-block; margin-top: ${isMobile ? '0.6rem' : '1rem'}; padding: ${isMobile ? '0.5rem 1rem' : '0.6rem 1.2rem'}; font-size: ${isMobile ? '0.8rem' : '0.9rem'}; text-decoration: none;">
                        ${translations[currentLang].viewFile} 📄
                    </a>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading notifications:', error);
        container.innerHTML = `
            <div class="info-card notification-card">
                <h3>${translations[currentLang].errorLoading}</h3>
                <p>${translations[currentLang].tryLater}</p>
            </div>
        `;
    }
}

// Add level filter buttons to notifications section
function addNotificationFilters() {
    const notifSection = document.getElementById('notifications-section');
    if (!notifSection || document.getElementById('notification-filters')) return;

    const filterContainer = document.createElement('div');
    filterContainer.id = 'notification-filters';
    filterContainer.style.cssText = 'display: flex; justify-content: center; gap: 0.5rem; margin-bottom: 1.5rem; flex-wrap: wrap;';

    const levels = ['all', '000', '100', '200', '300', '400'];
    const isMobile = window.innerWidth <= 767;

    levels.forEach(level => {
        const btn = document.createElement('button');
        btn.className = 'filter-btn';
        btn.dataset.level = level;
        btn.textContent = translations[currentLang][level === 'all' ? 'allLevels' : `level${level}`];
        btn.style.cssText = `
            padding: ${isMobile ? '0.4rem 0.8rem' : '0.5rem 1rem'};
            border: 2px solid var(--primary-color);
            background: ${level === 'all' ? 'var(--primary-color)' : 'white'};
            color: ${level === 'all' ? 'white' : 'var(--primary-color)'};
            border-radius: ${isMobile ? '8px' : '12px'};
            cursor: pointer;
            font-weight: 600;
            font-size: ${isMobile ? '0.75rem' : '0.9rem'};
            transition: all 0.3s;
            white-space: nowrap;
        `;
        btn.onclick = () => {
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.style.background = 'white';
                b.style.color = 'var(--primary-color)';
            });
            btn.style.background = 'var(--primary-color)';
            btn.style.color = 'white';
            loadNotificationsFromDB(level);
        };
        filterContainer.appendChild(btn);
    });

    const title = notifSection.querySelector('.section-header');
    if (title) {
        title.appendChild(filterContainer);
    } else {
        const firstChild = notifSection.firstChild;
        if (firstChild) {
            notifSection.insertBefore(filterContainer, firstChild);
        }
    }
}

// Load notifications on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        loadNotificationsFromDB();
        addNotificationFilters();
    });
} else {
    loadNotificationsFromDB();
    addNotificationFilters();
}
