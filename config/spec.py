from fields import *
use_repo("tw-mirah")
KEYS = {"mirah-lookbook": "3a82006b-728f-5cec-bf4a-3d858b4aabe5", "mirah-before-after": "a75515e3-5b14-5104-a512-e19ad1e3a2d1", "mirah-video-hero": "3986cfe6-4d00-5aea-b9f7-f16fabf84dc7",
        "mirah-gallery": "ee591e00-a6b9-5ec4-8558-456a6b1fa890", "mirah-shop-look": "c8c04cf5-f9ed-541f-930c-b94bb35071c4"}
SPOTS = [{"x": 30, "y": 30, "label": ""}, {"x": 50, "y": 52, "label": ""}, {"x": 83, "y": 36, "label": ""}, {"x": 82, "y": 74, "label": ""}]
lookbook = dict(title="مِرآة · صورة تسوّق", icon="sicon-mouse-buttons", name="mirah-lookbook", fields=HEAD("تسوّق الإطلالة", "اضغط على النقاط وتسوّق القطع", "كل نقطة في الصورة مربوطة بمنتج من متجرنا، أضفه للسلة بدون ما تطلع من الصفحة") + [
    IMG("image", "الصورة (يفضّل 1600×1100)", media("lookbook.jpg")), IMG("image_m", "صورة الجوال (اختياري)"),
    COLL("spots", "النقاط على الصورة", [NUM("x", "الموضع الأفقي (%)", 50, 0, 100), NUM("y", "الموضع العمودي (%)", 50, 0, 100), PROD("product", "المنتج (فارغ = منتج تلقائي من متجرك)", mx=1), T("label", "اسم بديل للنقطة (اختياري)", "", mx=40)],
         SPOTS, mx=10, item="نقطة"), RADIO("auto_source", "🤖 مصدر المنتجات للنقاط بدون منتج", SOURCES),
    RADIO("layout", "التخطيط", [("side", "الصورة + قائمة القطع بجانبها"), ("full", "الصورة بعرض كامل")]), RADIO("dot", "شكل النقطة", [("pulse", "نبض"), ("number", "رقم"), ("plus", "علامة +")]),
    SW("list", "قائمة القطع مع السعر وزر الإضافة", True), SW("add_all", "زر «أضف الإطلالة كاملة»", True), SW("total", "إظهار مجموع الإطلالة", True), NUM("ratio", "نسبة ارتفاع الصورة (%)", 70, 40, 140)] + DESIGN())
ba = dict(title="مِرآة · قبل وبعد", icon="sicon-swap-stroke", name="mirah-before-after", fields=HEAD("النتيجة تتكلم", "الفرق واضح", "اسحب الخط وشوف الفرق بنفسك") + [
    IMG("before", "صورة «قبل»", media("before.jpg")), IMG("after", "صورة «بعد»", media("after.jpg")), T("before_label", "عنوان «قبل»", "قبل", mx=20), T("after_label", "عنوان «بعد»", "بعد", mx=20),
    NUM("start", "موضع الخط عند البداية (%)", 50, 5, 95), RADIO("direction", "اتجاه السحب", [("h", "أفقي"), ("v", "عمودي")]), SW("hint_anim", "حركة تلميح عند الظهور", True),
    COLL("points", "نقاط الفرق (تظهر بجانب الصورة)", [ICON("icon", "الأيقونة", "check"), T("text", "النقطة", "نقطة جديدة", mx=60)],
         [{"icon": ICONV("sparkle"), "text": "مثال: الفرق الأول هنا"}, {"icon": ICONV("shield"), "text": "مثال: الفرق الثاني هنا"}, {"icon": ICONV("clock"), "text": "مثال: الفرق الثالث هنا"}], mx=6, item="نقطة"),
    T("button", "نص الزر", "اطلبه الآن", mx=30), URL("link", "رابط الزر"), PROD("product", "منتج مرتبط (اختياري: يظهر سعره مع الزر)", mx=1), NUM("ratio", "نسبة ارتفاع الصورة (%)", 75, 40, 140)] + DESIGN())
video = dict(title="مِرآة · فيديو سينمائي", icon="sicon-camera-movie", name="mirah-video-hero", fields=[
    URL("video", "رابط فيديو MP4 أو يوتيوب (اختياري — بدونه تعرض الصور بحركة سينمائية)"), IMG("poster", "صورة الغلاف / الصورة الأولى", media("hero-fashion.jpg")),
    COLL("slides", "صور إضافية للعرض السينمائي (عند عدم وجود فيديو)", [IMG("image", "الصورة")], [{"image": media("life-1.jpg")}, {"image": media("life-2.jpg")}], mx=6, item="صورة"),
    T("eyebrow", "السطر العلوي", "مجموعة جديدة", mx=40), T("title", "العنوان", "أناقة تتحرك معك", mx=80), TA("subtitle", "الوصف", "تفاصيل مختارة بعناية لكل يوم ولكل مناسبة", mx=200),
    T("button", "نص الزر", "اكتشف الآن", mx=30), URL("link", "رابط الزر"), T("button2", "زر ثانٍ (اختياري)", "شاهد التشكيلة", mx=30), URL("link2", "رابط الزر الثاني"),
    RADIO("align", "مكان النص", [("start", "بداية الشاشة"), ("center", "في المنتصف"), ("end", "نهاية الشاشة")]), NUM("height", "الارتفاع (% من الشاشة)", 85, 40, 100), NUM("overlay", "تعتيم الخلفية (%)", 45, 0, 90),
    NUM("slide_seconds", "مدة كل صورة (ثانية)", 6, 3, 15), SW("sound_toggle", "زر تشغيل الصوت للفيديو", True), SW("scroll_cue", "مؤشر «انزل للأسفل»", True)] + DESIGN(anim="fade"))
IMGS = [("lookbook.jpg", "إطلالة الموسم"), ("life-1.jpg", "لحظات يومية"), ("cat-perfume.jpg", "عطور فاخرة"), ("life-2.jpg", "تفاصيل تهمك"), ("cat-accessories.jpg", "إكسسوارات"), ("gifts.jpg", "هدايا مختارة")]
gallery = dict(title="مِرآة · معرض الصور", icon="sicon-image", name="mirah-gallery", fields=HEAD("من عالمنا", "لقطات تحكي قصتنا", "صور من منتجاتنا وعملائنا، اضغط على أي صورة لعرضها بالحجم الكامل") + [
    COLL("images", "الصور", [IMG("image", "الصورة"), T("caption", "تعليق (اختياري)", "", mx=60), URL("link", "رابط (اختياري)")], [{"image": media(f), "caption": cap} for f, cap in IMGS], mx=24, item="صورة"),
    RADIO("layout", "التخطيط", [("masonry", "شبكة متدرجة"), ("grid", "شبكة متساوية"), ("slider", "شريط بالسحب")]), NUM("columns", "أعمدة الكمبيوتر", 3, 2, 5), NUM("mcolumns", "أعمدة الجوال", 2, 1, 3),
    SW("lightbox", "عرض الصورة بالحجم الكامل عند الضغط", True), SW("captions", "إظهار التعليقات", True), SW("hover_zoom", "تكبير خفيف عند المرور", True),
    T("handle", "حسابك في إنستقرام (اختياري، بدون @)", ml=False, mx=40, ph="yourstore"), T("follow_text", "نص زر المتابعة", "تابعنا على إنستقرام", mx=40)] + DESIGN())
shop = dict(title="مِرآة · أكمل الإطلالة", icon="sicon-shopping-bag", name="mirah-shop-look", fields=HEAD("أكمل الإطلالة", "الإطلالة كاملة بضغطة", "اختر القطع اللي تبيها وأضفها للسلة مرة وحدة") + [
    IMG("image", "صورة الإطلالة", media("hero-fashion.jpg"))] + SRC("best_selling", 4, 8)[:3] + [
    SW("preselect", "تحديد كل القطع مسبقاً", True), T("note", "ملاحظة صغيرة (اختياري)", "القطع متوفرة بالمقاسات كلها", mx=80), T("button", "نص زر الإضافة", "أضف المختار للسلة", mx=30),
    RADIO("layout", "التخطيط", [("side", "الصورة بجانب القطع"), ("top", "الصورة فوق القطع")]), SW("sticky_image", "تثبيت الصورة أثناء التمرير", True)] + DESIGN(theme="ivory"))
build("tw-mirah", {"ar": "مِرآة — عناصر البيع بالصورة", "en": "Mirah — Visual Commerce Components"},
      {"ar": "5 عناصر تخلّي صورك تبيع: صورة تسوّق بنقاط مربوطة بمنتجاتك وزر «أضف الإطلالة كاملة»، مقارنة قبل وبعد بالسحب مع نقاط الفرق، فيديو سينمائي أو عرض صور بحركة سينمائية، معرض صور بعرض كامل، وأكمل الإطلالة بإضافة القطع المختارة بضغطة. تعمل فوراً بصور ومنتجات افتراضية من متجرك.",
       "en": "5 components that make your visuals sell: a shoppable hotspot image with add-the-look, a drag before/after with key differences, a cinematic video or Ken Burns image hero, a full-screen gallery, and complete-the-look with one-tap add-all. Works out of the box with sample images and your store's products."},
      [lookbook, ba, video, gallery, shop], repo="tw-mirah", keys=KEYS, tpl="3509926b-a6c9-5b5a-bd1c-373128319f15")
