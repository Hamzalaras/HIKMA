import { HELP_SELECTOR_IDS } from '../components.js';
import { BASIC_OPTIONS, POET_OPTIONS, POEM_OPTIONS, LINE_OPTIONS, POET_COMMAND, POEM_COMMAND, POEMS_COMMAND, LINE_COMMAND, LINES_COMMAND, POEM_AUDIO_COMMAND, POEM_EXPLANATION_COMMAND } from './poetry.commands.js';

const { OPTIONS } = HELP_SELECTOR_IDS;

export const HELP_COMMAND = {
    TG_NAME: 'help',
    NAME: 'مساعدة',
    DESCRIPTION: 'عرض دليل استخدام بوت حكمة وشرح الأوامر والفلاتر التفاعلية 💁',
};

export const HELP_SECTIONS = {
    [OPTIONS.OVERVIEW.VALUE]: {
        title: '📜 دليل استخدام بوت حكمة',
        description: [
            'مرحباً بك في **بوت حكمة** لاستكشاف روائع الشعر العربي! يوفّر البوت 7 أوامر مترابطة تتيح لك البحث الدقيق أو الاستكشاف العشوائي.',
            '',
            '### 🔍 كيف تعمل الفلاتر الذكية؟',
            `• **لا يلزم ملء جميع الخيارات:** اختر فلترًا واحدًا فقط (مثل \`${BASIC_OPTIONS.ERA.NAME}\` أو \`${POEM_OPTIONS.SEA.NAME}\`) وسيجلب البوت نتيجة مطابقة.`,
            '• **الإكمال التلقائي (`Autocomplete`):** بمجرد البدء بالكتابة في أي خيار ستظهر لك اقتراحات فورية.',
            `• **البحث بالمعرّف:** عند اختيار معرّف محدد (\`${POET_OPTIONS.POET_ID.NAME}\`، \`${POEM_OPTIONS.POEM_ID.NAME}\`، أو \`${LINE_OPTIONS.LINE_ID.NAME}\`)، يتم تعطيل باقي الفلاتر تلقائيًا لمنع التعارض.`,
            '',
            '### 🧭 الأزرار والقوائم التفاعلية',
            '• تحتوي معظم النتائج على **أزرار سريعة** للانتقال مباشرة بين الشاعر، القصيدة، الأبيات، الإلقاء الصوتي، الشرح، أو جلب نتيجة عشوائية أخرى.',
            '',
            '*اختر أي أمر من القائمة أدناه لمعرفة خياراته بالتفصيل 👇*',
        ].join('\n'),
    },
    [OPTIONS.POET.VALUE]: {
        title: `🎭 أمر /${POET_COMMAND.NAME}`,
        description: [
            'البحث عن شاعر محدد أو استكشاف شاعر عشوائي وعرض بطاقته التعريفية.',
            '',
            '**⚙️ الخيارات المتاحة:**',
            `• \`${POET_OPTIONS.POET_ID.NAME}\`: اسم الشاعر (مثال: *المتنبي*) أو رقمه التعريفي.`,
            `• \`${BASIC_OPTIONS.GENDER.NAME}\`: اختيار (ذكر أو أنثى).`,
            `• \`${BASIC_OPTIONS.ERA.NAME}\`: العصر الأدبي (مثال: *العباسي، الجاهلي*).`,
            `• \`${BASIC_OPTIONS.COUNTRY.NAME}\`: بلد الشاعر (مثال: *العراق، الأندلس*).`,
            '',
            '**🔘 الأزرار التفاعلية:**',
            '• الانتقال لـ **قصائد الشاعر**، أو **أبياته**، أو جلب **شاعر آخر** عشوائي.',
        ].join('\n'),
    },
    [OPTIONS.POEM.VALUE]: {
        title: `📖 أمر /${POEM_COMMAND.NAME}`,
        description: [
            'استخراج قصيدة كاملة مع بياناتها العروضية ومطلعها.',
            '',
            '**⚙️ الخيارات المتاحة:**',
            `• \`${POEM_OPTIONS.POEM_ID.NAME}\`: اسم القصيدة أو مطلعها.`,
            `• \`${POEM_OPTIONS.TOPIC.NAME}\`: الغرض الشعري (مثال: *غزل، رثاء، حكمة*).`,
            `• \`${POEM_OPTIONS.POEM_TYPE.NAME}\`: اختيار (عمودية، نثرية، تفعيلة، مترجمة).`,
            `• \`${POEM_OPTIONS.SEA.NAME}\` / \`${POEM_OPTIONS.QUAFIA.NAME}\`: البحر العروضي (مثال: *الطويل*) أو حرف القافية.`,
            `• \`${POEM_OPTIONS.AUDIO.NAME}\` / \`${POEM_OPTIONS.EXPLANATION.NAME}\`: تصفية القصائد بناءً على توفر الإلقاء الصوتي أو الشرح.`,
            `• **فلاتر الشاعر:** \`${POET_OPTIONS.POET_ID.NAME}\`، \`${BASIC_OPTIONS.GENDER.NAME}\`، \`${BASIC_OPTIONS.ERA.NAME}\`، \`${BASIC_OPTIONS.COUNTRY.NAME}\`.`,
            '',
            '**🔘 الأزرار التفاعلية:**',
            '• عرض **الأبيات**، **الشاعر**، **الاستماع**، **الشرح**، أو **قصيدة أخرى**.',
        ].join('\n'),
    },
    [OPTIONS.POEMS.VALUE]: {
        title: `📚 أمر /${POEMS_COMMAND.NAME}`,
        description: [
            'تصفح مجموعة من القصائد المطابقة لشروطك مع إمكانية اختيار أي قصيدة لقراءتها مباشرة.',
            '',
            '**⚙️ الخيارات المتاحة:**',
            `• يدعم جميع فلاتر القصيدة والشاعر (\`${POET_OPTIONS.POET_ID.NAME}\`، \`${BASIC_OPTIONS.GENDER.NAME}\`، \`${BASIC_OPTIONS.ERA.NAME}\`، \`${BASIC_OPTIONS.COUNTRY.NAME}\`، \`${POEM_OPTIONS.TOPIC.NAME}\`، \`${POEM_OPTIONS.POEM_TYPE.NAME}\`، \`${POEM_OPTIONS.SEA.NAME}\`، \`${POEM_OPTIONS.QUAFIA.NAME}\`، \`${POEM_OPTIONS.AUDIO.NAME}\`، \`${POEM_OPTIONS.EXPLANATION.NAME}\`).`,
            '',
            '**🧭 أدوات التصفح:**',
            '• **قائمة اختيار (`Select Menu`):** اختر أي قصيدة من الصفحة الحالية لفتحها فورًا.',
            '• **أزرار الصفحات:** التنقل بين الصفحات عبر `السابق` و`التالي`.',
        ].join('\n'),
    },
    [OPTIONS.LINES.VALUE]: {
        title: `📜 أمر /${LINES_COMMAND.NAME}`,
        description: [
            'استعراض أبيات شعرية متعددة مقسمة إلى صفحات (10 أبيات في كل صفحة).',
            '',
            '**⚙️ الخيارات المتاحة:**',
            `• \`${POEM_OPTIONS.POEM_ID.NAME}\`: جلب أبيات قصيدة محددة.`,
            `• \`${POET_OPTIONS.POET_ID.NAME}\`: جلب أبيات لشاعر معين.`,
            `• **فلاتر التخصيص:** \`${BASIC_OPTIONS.GENDER.NAME}\`، \`${BASIC_OPTIONS.ERA.NAME}\`، \`${BASIC_OPTIONS.COUNTRY.NAME}\`، \`${POEM_OPTIONS.TOPIC.NAME}\`، \`${POEM_OPTIONS.POEM_TYPE.NAME}\`، \`${POEM_OPTIONS.SEA.NAME}\`، \`${POEM_OPTIONS.QUAFIA.NAME}\`، \`${POEM_OPTIONS.AUDIO.NAME}\`، \`${POEM_OPTIONS.EXPLANATION.NAME}\`.`,
            '',
            '**🧭 أدوات التصفح:**',
            '• أزرار `السابق` و`التالي` للتنقل السلس بين صفحات الأبيات.',
        ].join('\n'),
    },
    [OPTIONS.LINE.VALUE]: {
        title: `🖋️ أمر /${LINE_COMMAND.NAME}`,
        description: [
            'الحصول على بيت شعري واحد فقط بتنسيق أنيق ومستقل.',
            '',
            '**⚙️ الخيارات المتاحة:**',
            `• \`${LINE_OPTIONS.LINE_ID.NAME}\`: اسم أو المعرف الرقمي للبيت الشعري.`,
            `• **فلاتر التخصيص:** \`${POET_OPTIONS.POET_ID.NAME}\`، \`${POEM_OPTIONS.POEM_ID.NAME}\`، \`${BASIC_OPTIONS.GENDER.NAME}\`، \`${BASIC_OPTIONS.ERA.NAME}\`، \`${BASIC_OPTIONS.COUNTRY.NAME}\`، \`${POEM_OPTIONS.TOPIC.NAME}\`، \`${POEM_OPTIONS.POEM_TYPE.NAME}\`، \`${POEM_OPTIONS.SEA.NAME}\`، \`${POEM_OPTIONS.QUAFIA.NAME}\`، \`${POEM_OPTIONS.AUDIO.NAME}\`، \`${POEM_OPTIONS.EXPLANATION.NAME}\`.`,
            '',
            '**🔘 الأزرار التفاعلية:**',
            '• الانتقال إلى **الشاعر**، أو قراءة **القصيدة كاملة**، أو جلب **بيت آخر**.',
        ].join('\n'),
    },
    [OPTIONS.AUDIO.VALUE]: {
        title: `🎧 أمر /${POEM_AUDIO_COMMAND.NAME}`,
        description: [
            'البحث عن القصائد التي تحتوي على تسجيل صوتي وإرفاق ملف الإلقاء مباشرة.',
            '',
            '**⚙️ الخيارات المتاحة:**',
            `• \`${POEM_OPTIONS.POEM_ID.NAME}\`: اختيار قصيدة مسجّلة بالاسم أو المعرّف.`,
            `• \`${POEM_OPTIONS.EXPLANATION.NAME}\`: لتحديد ما إذا كنت تريد قصيدة مسجّلة يتوفر لها شرح أيضًا.`,
            `• **فلاتر القصيدة والشاعر:** \`${POET_OPTIONS.POET_ID.NAME}\`، \`${BASIC_OPTIONS.GENDER.NAME}\`، \`${BASIC_OPTIONS.ERA.NAME}\`، \`${BASIC_OPTIONS.COUNTRY.NAME}\`، \`${POEM_OPTIONS.TOPIC.NAME}\`، \`${POEM_OPTIONS.POEM_TYPE.NAME}\`، \`${POEM_OPTIONS.SEA.NAME}\`، \`${POEM_OPTIONS.QUAFIA.NAME}\`.`,
            '',
            '**🔘 الأزرار التفاعلية:**',
            '• الانتقال إلى **الشاعر**، **القصيدة**، **الأبيات**، **الشرح**، أو **إلقاء آخر**.',
        ].join('\n'),
    },
    [OPTIONS.EXPLANATION.VALUE]: {
        title: `💡 أمر /${POEM_EXPLANATION_COMMAND.NAME}`,
        description: [
            'عرض الشرح الأدبي للقصائد مقسمًا إلى 4 محاور تفاعلية واضحة.',
            '',
            '**⚙️ الخيارات المتاحة:**',
            `• \`${POEM_OPTIONS.POEM_ID.NAME}\`: اختيار قصيدة مشروحة بالاسم أو المعرّف.`,
            `• \`${POEM_OPTIONS.AUDIO.NAME}\`: لتحديد ما إذا كنت تريد قصيدة مشروحة يتوفر لها إلقاء صوتي أيضًا.`,
            `• **فلاتر القصيدة والشاعر:** \`${POET_OPTIONS.POET_ID.NAME}\`، \`${BASIC_OPTIONS.GENDER.NAME}\`، \`${BASIC_OPTIONS.ERA.NAME}\`، \`${BASIC_OPTIONS.COUNTRY.NAME}\`، \`${POEM_OPTIONS.TOPIC.NAME}\`، \`${POEM_OPTIONS.POEM_TYPE.NAME}\`، \`${POEM_OPTIONS.SEA.NAME}\`، \`${POEM_OPTIONS.QUAFIA.NAME}\`.`,
            '',
            '**🧭 أدوات التصفح:**',
            '• **قائمة اختيار أقسام الشرح:** للتبديل بين (`الفكرة العامة`، `الموضوعات`، `الصور والأساليب`، `الخلاصة`).',
            '• **أزرار التنقل:** الانتقال إلى `الأبيات`، `الشاعر`، `القصيدة`، `استماع`، أو `شرح آخر`.',
        ].join('\n'),
    },
};