// script.js
document.addEventListener('DOMContentLoaded', () => {
    // 1. MOBILE MENU TOGGLE
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // 2. THEME SWITCHER
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const theme = document.documentElement.getAttribute('data-theme');
            const newTheme = theme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // 3. MULTI-LANGUAGE SYSTEM (ID, EN, AR + RTL)
    const translations = {
        id: {
            nav_logo: "Media Integrasi",
            nav_home: "Beranda",
            nav_services: "Layanan",
            nav_portfolio: "Portofolio",
            nav_contact: "Kontak",
            hero_title: "Bikin Brand Kamu <span class='text-primary-light'>Level Up!</span>",
            hero_desc: "Bersama Media Integrasi, ubah ide bisnis jadi visual yang menjual. Simpel, keren, dan pastinya cuanable.",
            btn_gas: "Gas Sekarang",
            btn_lihat: "Lihat Karya",
            stat_client: "PELANGGAN PUAS",
            stat_project: "PROJECT SELESAI",
            stat_dedication: "DEDIKASI",
            stat_support: "SUPPORT",
            about_badge: "Kenalan Yuk",
            about_title: "Siapa Sih <span class='text-primary'>Media Integrasi</span>?",
            about_p1: "Kami <strong>Media Integrasi</strong>, tim desainer yang punya <em>passion</em> buat ngebangun <em>brand</em> yang kuat lewat desain yang orisinal dan relevan. Kami paham gimana visual yang konsisten dan berkualitas bisa ngubah cara audiens kamu ngeliat brand kamu.",
            about_p2: "Dari pengalaman kami selama bertahun-tahun, kami bisa <em>nge-blend</em> aspek kreatif sama strategi <em>branding</em> yang solid, jadi nggak cuma bikin desain yang keren tapi juga <em>meaningful</em> buat bisnis kamu.",
            about_p3: "Layanan kami dirancang buat kamu yang nggak punya tim desain tetap. Nggak perlu ribet rekrut orang atau bolak-balik cari <em>freelancer</em>, kamu punya akses ke desain kreatif kapan aja kamu butuh.",
            why_title: "Kenapa Kamu Perlu Langganan Desain Sama <span class='text-primary'>Media Integrasi</span>?",
            why_desc: "Solusi desain tanpa ribet, biar kamu bisa fokus urus bisnis.",
            f1_title: "Profesional & Berpengalaman",
            f1_desc: "Kami punya desainer yang paham industri dan siap ngejabarin ide besar kamu jadi desain yang <em>impactful</em>.",
            f2_title: "Turnaround Cepat",
            f2_desc: "Nggak perlu nunggu berminggu-minggu. Beberapa hari aja, dan desain siap pakai untuk kebutuhanmu.",
            f3_title: "Tanpa Kontrak, Tanpa Ribet",
            f3_desc: "Bebas keluar-masuk kapan aja tanpa ikatan kontrak jangka panjang yang mengikat.",
            f4_title: "Revisi Unlimited",
            f4_desc: "Kita terus revisi sampai desain kamu benar-benar pas. Fleksibilitas yang bikin kamu tenang.",
            f5_title: "Fleksibel & Skalabel",
            f5_desc: "Mau mulai dari kecil dan berkembang? Gampang. Layanan ini bisa disesuaikan kalau kamu perlu tambahan kapasitas.",
            f6_title: "Biaya Bulanan Tetap",
            f6_desc: "Transparan, tanpa ada biaya tambahan atau kejutan di akhir bulan. Kamu tahu persis berapa yang kamu bayar.",
            faq_badge: "Pertanyaan Umum (FAQ)",
            faq_desc: "Seputar jasa desain, lisensi, dan teknis order.",
            q1: "Jasa desain apa saja yang ada?",
            a1: "Hampir semua kebutuhan visual! Mulai dari Brand Identity (Logo, Kop Surat), Social Media (Feeds, Story), Packaging, hingga desain cetak seperti Brosur dan Banner.",
            q2: "Gimana kalau kurang cocok? (Revisi)",
            a2: "Santai, kita diskusi sampai jadi. Paket standar sudah termasuk 3x Revisi Mayor (ubah konsep) dan Unlimited Revisi Minor (ganti warna, geser elemen, typo).",
            q3: "Apa yang perlu saya siapkan?",
            a3: "Agar hasilnya maksimal, siapkan: Brief Desain (tujuan visual), Referensi gaya yang disukai, Teks/Copywriting, dan Logo (jika sudah ada).",
            q4: "Apakah Hak Cipta milik saya?",
            a4: "100% Milikmu. Setelah lunas, kami menyerahkan Full Commercial Rights. Kami hanya meminta izin portofolio (kecuali ada NDA).",
            q5: "Dapat Master File (Mentahan)?",
            a5: "Pasti! Setelah pelunasan, kamu dapat format High-Res (JPG/PNG) dan format editable/vector (AI, EPS, PSD, atau PDF) untuk keperluan cetak masa depan.",
            q6: "Bisa request Rush Order (Kilat)?",
            a6: "Bisa banget. Jika butuh desain super cepat, kami punya layanan Prioritas/Rush Service dengan biaya tambahan agar didahulukan dalam antrian.",
            cta_title: "Siap Mengintegrasikan Bisnis Anda ke Level Selanjutnya?",
            cta_desc: "Jangan biarkan kompetitor mendahului Anda. Mulai transformasi digital Anda hari ini bersama Media Integrasi.",
            cta_btn: "Hubungi Kami Sekarang",
            footer_desc: "Partner solusi digital terpercaya untuk pertumbuhan bisnis Anda.",
            footer_menu: "Menu",
            footer_contact: "Kontak",
            footer_addr: "Pemalang, Indonesia",
            footer_social: "Sosial",
            footer_copy: "&copy; 2026 Media Integrasi. All Rights Reserved.",

            // TERJEMAHAN HALAMAN LAYANAN & PORTOFOLIO
            services_hero_title: "Semua Solusi <span class='text-primary'>Digital</span>",
            services_hero_desc: "Dari desain logo hingga sistem web kompleks. Kami punya semua <em>tools</em> untuk menaikkan level bisnis Anda.",
            catalog_badge: "Katalog Jasa",
            catalog_title: "Layanan Kami",
            srv_book: "Desain Cover Buku",
            srv_shirt: "Desain Baju",
            srv_logo: "Desain Logo",
            srv_neon: "Desain Neon Box",
            srv_banner: "Desain Banner",
            srv_web: "Pembuatan Website",
            srv_menu: "Desain Menu",
            srv_cert: "Desain Sertifikat",
            srv_sosmed: "Sosial Media Desain",
            srv_pres: "Pembuatan Presentasi",
            srv_brochure: "Desain Brosur",
            srv_company: "Pembuatan Company Profile",
            btn_detail: "Lihat Detail",
            modal_title: "Detail Layanan",
            wf_title: "Gimana Cara Kerjanya?",
            wf_desc: "Proses simpel, hasil maksimal. Tanpa ribet.",
            wf1_title: "Diskusi & Brief",
            wf1_desc: "Ceritakan ide bisnismu. Kami akan bantu gali kebutuhan visual dan teknis yang paling pas.",
            wf2_title: "Eksekusi Kreatif",
            wf2_desc: "Tim kami mulai bekerja. Kamu bisa pantau progress dan memberikan masukan di tengah jalan.",
            wf3_title: "Revisi & Final",
            wf3_desc: "Kami poles sampai sempurna sesuai jatah revisi. File master diserahkan, bisnis siap terbang.",
            qual_title: "Kami Tidak Main-Main soal <span class='text-primary'>Kualitas</span>.",
            qual_desc: "Banyak agensi yang \"asal jadi\". Kami berbeda. Setiap pixel dijaga, setiap baris kode dioptimalkan.",
            qual_1: "Garansi Originalitas Desain",
            qual_2: "Support Teknis 30 Hari",
            qual_3: "File Master Lengkap (AI, PSD, EPS)",
            qual_box_title: "Kepuasan Dijaga",
            qual_box_desc: "Jika hasil tidak sesuai brief awal, kami revisi sampai jadi atau uang kembali (S&K Berlaku).",
            faq_title: "Pertanyaan Umum",
            srv_q1: "Jasa desain apa saja yang ada?",
            srv_a1: "Hampir semua! Branding, Sosmed, Web, UI/UX, hingga Video Editing.",
            srv_q2: "Apakah dapat file mentahan?",
            srv_a2: "Tentu! File master (AI, PSD, Source Code) menjadi hak milik Anda setelah pelunasan.",
            srv_q3: "Berapa lama pengerjaan?",
            srv_a3: "Desain simpel 1-2 hari. Website 5-14 hari tergantung kompleksitas.",
            srv_q4: "Metode pembayaran?",
            srv_a4: "Transfer Bank / E-Wallet. DP 50% di awal, pelunasan saat project selesai.",

            // TERJEMAHAN HALAMAN KONTAK
            contact_hero_title: "Mari Terhubung dengan <span class='text-primary'>Media Integrasi</span>",
            contact_hero_desc: "Punya pertanyaan, ide proyek, atau ingin berkonsultasi? Tim kami siap mendengarkan dan membantu mewujudkan kebutuhan digital Anda.",
            contact_badge: "Hubungi Kami",
            contact_office_title: "Kantor & Lokasi Kami",
            contact_office_desc: "Kunjungi lokasi kami atau hubungi melalui saluran komunikasi resmi di bawah ini.",
            contact_addr_title: "Alamat Kantor",
            contact_addr_text: "Jl. Dorang V No.289 Rt04, RW.12, Cokrah, Sugihwaras, Kec. Pemalang, Kabupaten Pemalang, Jawa Tengah 52311",
            contact_phone_title: "Telepon / WhatsApp",
            contact_email_title: "Email Resmi",
            form_title: "Kirim Pesan",
            form_name: "Nama Lengkap",
            form_email: "Email",
            form_msg: "Pesan / Kebutuhan Proyek",
            form_btn: "Kirim Pesan ke WhatsApp",
            map_badge: "Lokasi Tepat",
            map_title: "Temukan Kami di Peta",
            map_desc: "Titik lokasi operasional Media Integrasi di Pemalang.",
            map_btn: "Buka Google Maps / Street View"
        },
        en: {
            nav_logo: "Media Integrasi",
            nav_home: "Home",
            nav_services: "Services",
            nav_portfolio: "Portfolio",
            nav_contact: "Contact",
            hero_title: "Make Your Brand <span class='text-primary-light'>Level Up!</span>",
            hero_desc: "With Media Integrasi, turn business ideas into high-converting visuals. Simple, cool, and definitely profitable.",
            btn_gas: "Start Now",
            btn_lihat: "View Works",
            stat_client: "SATISFIED CLIENTS",
            stat_project: "PROJECTS COMPLETED",
            stat_dedication: "DEDICATION",
            stat_support: "SUPPORT",
            about_badge: "Get to Know Us",
            about_title: "Who is <span class='text-primary'>Media Integrasi</span>?",
            about_p1: "We are <strong>Media Integrasi</strong>, a passionate team of designers building strong brands through original and relevant design. We understand how consistent, high-quality visuals transform how your audience sees your brand.",
            about_p2: "From years of experience, we blend creative aspects with solid branding strategies—creating designs that are not just visually appealing, but also meaningful for your business.",
            about_p3: "Our services are built for businesses without an in-house design team. Skip the hassle of hiring or hunting for freelancers; get direct access to creative design whenever you need it.",
            why_title: "Why Subscribe to Design with <span class='text-primary'>Media Integrasi</span>?",
            why_desc: "Hassle-free design solutions so you can stay focused on running your business.",
            f1_title: "Professional & Experienced",
            f1_desc: "Our industry-savvy designers are ready to translate your big ideas into impactful visual designs.",
            f2_title: "Fast Turnaround",
            f2_desc: "No need to wait for weeks. Within a few days, your designs are ready to deploy.",
            f3_title: "No Contracts, No Hassle",
            f3_desc: "Freedom to pause or cancel anytime without binding long-term contracts.",
            f4_title: "Unlimited Revisions",
            f4_desc: "We keep refining until your design fits your exact vision. Flexibility for your peace of mind.",
            f5_title: "Flexible & Scalable",
            f5_desc: "Want to start small and scale up? Easy. Adjust your plan whenever you need extra capacity.",
            f6_title: "Fixed Monthly Rate",
            f6_desc: "Transparent pricing with zero hidden fees or end-of-month surprises. You know exactly what you pay.",
            faq_badge: "Frequently Asked Questions (FAQ)",
            faq_desc: "Regarding design services, licensing, and order workflow.",
            q1: "What design services do you offer?",
            a1: "Almost every visual need! From Brand Identity (Logo, Stationery), Social Media (Feeds, Stories), and Packaging, to print materials like Brochures and Banners.",
            q2: "What if it needs changes? (Revisions)",
            a2: "No worries, we iterate until it's right. Standard packages include 3x Major Revisions (concept changes) and Unlimited Minor Revisions (colors, layout tweaks, typos).",
            q3: "What do I need to prepare?",
            a3: "For optimal results, prepare: a Design Brief (visual goals), Style References you like, Copywriting/Text, and your Logo (if available).",
            q4: "Do I own the Copyright?",
            a4: "100% Yours. Upon full payment, we transfer Full Commercial Rights. We only ask permission to showcase it in our portfolio (unless under NDA).",
            q5: "Do I get the Master Files?",
            a5: "Yes! After full payment, you receive High-Res files (JPG/PNG) alongside editable/vector source files (AI, EPS, PSD, or PDF) for future printing.",
            q6: "Can I request a Rush Order?",
            a6: "Definitely. If you need urgent delivery, we offer a Priority/Rush Service for an additional fee to move your request to the front of the queue.",
            cta_title: "Ready to Integrate Your Business to the Next Level?",
            cta_desc: "Don't let competitors get ahead of you. Start your digital transformation today with Media Integrasi.",
            cta_btn: "Contact Us Now",
            footer_desc: "Trusted digital solution partner for your business growth.",
            footer_menu: "Menu",
            footer_contact: "Contact",
            footer_addr: "Pemalang, Indonesia",
            footer_social: "Social",
            footer_copy: "&copy; 2026 Media Integrasi. All Rights Reserved.",

            services_hero_title: "All Digital <span class='text-primary'>Solutions</span>",
            services_hero_desc: "From logo design to complex web systems. We have all the <em>tools</em> to level up your business.",
            catalog_badge: "Service Catalog",
            catalog_title: "Our Services",
            srv_book: "Book Cover Design",
            srv_shirt: "T-Shirt Design",
            srv_logo: "Logo Design",
            srv_neon: "Neon Box Design",
            srv_banner: "Banner Design",
            srv_web: "Website Development",
            srv_menu: "Menu Design",
            srv_cert: "Certificate Design",
            srv_sosmed: "Social Media Design",
            srv_pres: "Presentation Design",
            srv_brochure: "Brochure Design",
            srv_company: "Company Profile",
            btn_detail: "View Detail",
            modal_title: "Service Detail",
            wf_title: "How It Works?",
            wf_desc: "Simple process, maximum results. No hassle.",
            wf1_title: "Discussion & Brief",
            wf1_desc: "Tell us your business idea. We will help explore the best visual and technical needs.",
            wf2_title: "Creative Execution",
            wf2_desc: "Our team starts working. You can monitor progress and give feedback along the way.",
            wf3_title: "Revision & Final",
            wf3_desc: "We polish until perfect according to your revision quota. Master files handed over, business ready to fly.",
            qual_title: "We Don't Play Around with <span class='text-primary'>Quality</span>.",
            qual_desc: "Many agencies rush things. We are different. Every pixel is maintained, every line of code optimized.",
            qual_1: "Design Originality Guarantee",
            qual_2: "30 Days Technical Support",
            qual_3: "Complete Master Files (AI, PSD, EPS)",
            qual_box_title: "Satisfaction Guaranteed",
            qual_box_desc: "If the result doesn't match the initial brief, we revise until fixed or money back (T&C Apply).",
            faq_title: "Frequently Asked Questions",
            srv_q1: "What design services are available?",
            srv_a1: "Almost everything! Branding, Social Media, Web, UI/UX, to Video Editing.",
            srv_q2: "Do I get raw files?",
            srv_a2: "Sure! Master files (AI, PSD, Source Code) belong to you after full payment.",
            srv_q3: "How long is the turnaround?",
            srv_a3: "Simple designs take 1-2 days. Websites take 5-14 days depending on complexity.",
            srv_q4: "Payment methods?",
            srv_a4: "Bank Transfer / E-Wallet. 50% DP upfront, settlement when project completes.",

            // TERJEMAHAN HALAMAN KONTAK (EN)
            contact_hero_title: "Let's Connect with <span class='text-primary'>Media Integrasi</span>",
            contact_hero_desc: "Have questions, project ideas, or want to consult? Our team is ready to listen and help bring your digital needs to life.",
            contact_badge: "Contact Us",
            contact_office_title: "Our Office & Location",
            contact_office_desc: "Visit our location or reach out through our official communication channels below.",
            contact_addr_title: "Office Address",
            contact_addr_text: "Jl. Dorang V No.289 Rt04, RW.12, Cokrah, Sugihwaras, Pemalang Sub-District, Pemalang Regency, Central Java 52311",
            contact_phone_title: "Phone / WhatsApp",
            contact_email_title: "Official Email",
            form_title: "Send a Message",
            form_name: "Full Name",
            form_email: "Email",
            form_msg: "Message / Project Requirements",
            form_btn: "Send Message via WhatsApp",
            map_badge: "Exact Location",
            map_title: "Find Us on Map",
            map_desc: "Media Integrasi operational location point in Pemalang.",
            map_btn: "Open Google Maps / Street View"
        },
        ar: {
            nav_logo: "ميديا إنتيجراسي",
            nav_home: "الرئيسية",
            nav_services: "الخدمات",
            nav_portfolio: "معرض الأعمال",
            nav_contact: "تواصل معنا",
            hero_title: "ارتقِ بعلامتك التجارية إلى <span class='text-primary-light'>مستوى جديد!</span>",
            hero_desc: "مع ميديا إنتيجراسي، حوّل أفكار عملك إلى تصاميم بصرية تحقق المبيعات. بسيطة، احترافية، ومربحة.",
            btn_gas: "ابدأ الآن",
            btn_lihat: "شاهد أعمالنا",
            stat_client: "عميل راضٍ",
            stat_project: "مشروع مكتمل",
            stat_dedication: "التزام وتفانٍ",
            stat_support: "دعم متواصل",
            about_badge: "تعرّف علينا",
            about_title: "من هي <span class='text-primary'>ميديا إنتيجراسي</span>؟",
            about_p1: "نحن <strong>ميديا إنتيجراسي</strong>، فريق من المصممين الشغوفين ببناء علامات تجارية قوية من خلال تصاميم أصلية ومبتكرة. ندرك كيف يمكن للهوية البصرية المتناسقة وعالية الجودة أن تغيّر نظرة الجمهور لعلامتك التجارية.",
            about_p2: "بفضل سنوات خبرتنا، ندمج الإبداع الفني مع استراتيجيات بناء العلامة التجارية، لنقدم تصاميم لا تقتصر على الجمال فحسب، بل تحقق قيمة حقيقية لأعمالك.",
            about_p3: "صُممت خدماتنا خصيصاً للشركات التي لا تمتلك فريق تصميم داخلي. لا حاجة لعناء التوظيف أو البحث المستمر عن مستقلين، فلديك وصول مباشر للتصميم الإبداعي متى احتجت إليه.",
            why_title: "لماذا تشترك في خدمات التصميم مع <span class='text-primary'>ميديا إنتيجراسي</span>؟",
            why_desc: "حلول تصميم سلسة بدون تعقيد، لتتفرغ تماماً لإدارة وتطوير عملك.",
            f1_title: "احترافية وخبرة واسعة",
            f1_desc: "نضم مصممين يفهمون متطلبات السوق وجاهزين لتحويل أفكارك الكبيرة إلى تصاميم مؤثرة.",
            f2_title: "سرعة في التنفيذ",
            f2_desc: "لا داعي للانتظار لأسابيع. خلال أيام قليلة فقط يصبح التصميم جاهزاً للاستخدام.",
            f3_title: "بدون عقود أو التزامات معقدة",
            f3_desc: "حرية الاشتراك أو الإيقاف في أي وقت دون قيود عقود طويلة الأمد.",
            f4_title: "تعديلات غير محدودة",
            f4_desc: "نواصل التعديل حتى يصل التصميم إلى النتيجة المثالية التي ترضيك تماماً.",
            f5_title: "مرونة وقابلية للتوسع",
            f5_desc: "هل تريد البدء بنطاق صغير ثم التوسع؟ بكل سهولة، يمكن تعديل الخدمة حسب حجم احتياجك.",
            f6_title: "تكلفة شهرية ثابتة",
            f6_desc: "شفافية تامة بدون أي رسوم إضافية أو مفاجآت في نهاية الشهر.",
            faq_badge: "الأسئلة الشائعة",
            faq_desc: "كل ما يتعلق بخدمات التصميم، حقوق الملكية، وآلية الطلب.",
            q1: "ما هي خدمات التصميم المتوفرة لديكم؟",
            a1: "نغطي جميع الاحتياجات البصرية تقريباً! بدءاً من الهوية البصرية (الشعارات والمطبوعات الرسمية)، وتصاميم التواصل الاجتماعي، والتغليف، وصولاً إلى البروشورات واللافتات الإعلانية.",
            q2: "ماذا لو لم يكن التصميم مناسباً تماماً؟ (التعديلات)",
            a2: "بكل بساطة نناقش ملاحظاتك حتى يكتمل العمل. تشمل الباقة القياسية 3 تعديلات جذرية وتعديلات فرعية غير محدودة.",
            q3: "ما الذي أحتاج إلى تجهيزه قبل البدء؟",
            a3: "للحصول على أفضل نتيجة، يُرجى تجهيز: ملخص التصميم، أمثلة للأسلوب المفضل، النصوص المطلوبة، والشعار إن وجد.",
            q4: "هل حقوق الملكية الفكرية تعود لي؟",
            a4: "نعم 100%. بعد إتمام الدفع، نمنحك كامل الحقوق التجارية للتصميم، ونكتفي بطلب الإذن لعرضه في معرض أعمالنا ما لم توجد اتفاقية سرية.",
            q5: "هل أحصل على الملفات المصدرية المفتوحة؟",
            a5: "بالتأكيد! بعد السداد تحصل على ملفات عالية الدقة (JPG/PNG) بالإضافة إلى الملفات القابلة للتعديل (AI, EPS, PSD, PDF).",
            q6: "هل يمكن طلب تنفيذ مستعجل؟",
            a6: "نعم بالتأكيد. إذا كنت بحاجة إلى تصميم عاجل، نوفر خدمة الأولوية برسوم إضافية لتقديم طلبك في قائمة التنفيذ.",
            cta_title: "هل أنت مستعد للارتقاء بأعمالك إلى المستوى التالي؟",
            cta_desc: "لا تدع المنافسين يسبقونك. ابدأ رحلة التحول الرقمي اليوم مع ميديا إنتيجراسي.",
            cta_btn: "تواصل معنا الآن",
            footer_desc: "شريكك الموثوق للحلول الرقمية ونمو أعمالك.",
            footer_menu: "القائمة",
            footer_contact: "التواصل",
            footer_addr: "بيمالانج، إندونيسيا",
            footer_social: "التواصل الاجتماعي",
            footer_copy: "&copy; 2026 ميديا إنتيجراسي. جميع الحقوق محفوظة.",

            services_hero_title: "جميع الحلول <span class='text-primary'>الرقمية</span>",
            services_hero_desc: "من تصميم الشعارات إلى أنظمة الويب المعقدة. لدينا جميع الأدوات للارتقاء بعملك.",
            catalog_badge: "كتالوج الخدمات",
            catalog_title: "خدماتنا",
            srv_book: "تصميم غلاف كتاب",
            srv_shirt: "تصميم الملابس",
            srv_logo: "تصميم الشعار",
            srv_neon: "تصميم النيون بوكس",
            srv_banner: "تصميم البانر",
            srv_web: "تطوير المواقع",
            srv_menu: "تصميم القوائم",
            srv_cert: "تصميم الشهادات",
            srv_sosmed: "تصميم وسائل التواصل",
            srv_pres: "تصميم العروض التقديمية",
            srv_brochure: "تصميم البروشور",
            srv_company: "الملف التعريفي للشركات",
            btn_detail: "عرض التفاصيل",
            modal_title: "تفاصيل الخدمة",
            wf_title: "كيف تعمل؟",
            wf_desc: "عملية بسيطة، نتائج قصوى. بدون تعقيد.",
            wf1_title: "النقاش والموجز",
            wf1_desc: "أخبرنا بفكرة عملك. سنساعدك في استكشاف الاحتياجات البصرية والتقنية الأنسب.",
            wf2_title: "التنفيذ الإبداعي",
            wf2_desc: "يبدأ فريقنا بالعمل. يمكنك متابعة التقدم وإبداء الملاحظات طوال الطريق.",
            wf3_title: "المراجعة والنهائي",
            wf3_desc: "نقوم بصقل العمل حتى يكتمل تماماً. يتم تسليم الملفات الرئيسية ويصبح عملك جاهزاً.",
            qual_title: "نحن لا نتهاون في <span class='text-primary'>الجودة</span>.",
            qual_desc: "الكثير من الوكالات تتعجل في العمل. نحن مختلفون. كل بكسل محسوب وكل سطر برمجي محسّن.",
            qual_1: "ضمان أصالة التصميم",
            qual_2: "دعم فني لمدة 30 يوماً",
            qual_3: "الملفات الرئيسية الكاملة (AI, PSD, EPS)",
            qual_box_title: "الرضا مضمون",
            qual_box_desc: "إذا لم تطابق النتيجة الموجز الأولي، نقوم بالتعديل حتى تنال رضاك أو استرداد أموالك.",
            faq_title: "الأسئلة الشائعة",
            srv_q1: "ما هي خدمات التصميم المتاحة؟",
            srv_a1: "تقريباً كل شيء! الهوية البصرية، وسائل التواصل، المواقع، واجهات المستخدم، ومونتاج الفيديو.",
            srv_q2: "هل أحصل على الملفات الخام؟",
            srv_a2: "بالتأكيد! الملفات الرئيسية (AI, PSD, Source Code) تصبح ملكك بعد السداد الكامل.",
            srv_q3: "ما هي مدة التنزيل؟",
            srv_a3: "التصاميم البسيطة تستغرق 1-2 أيام. المواقع 5-14 يوماً حسب التعقيد.",
            srv_q4: "طرق الدفع؟",
            srv_a4: "تحويل بنكي / محفظة إلكترونية. دفعة مقدمة 50% والباقي عند اكتمال المشروع.",

            // TERJEMAHAN HALAMAN KONTAK (AR)
            contact_hero_title: "تواصل مع <span class='text-primary'>ميديا إنتيجراسي</span>",
            contact_hero_desc: "هل لديك أسئلة، أفكار لمشاريع، أو ترغب في استشارة؟ فريقنا مستعد للاستماع ومساعدتك.",
            contact_badge: "اتصل بنا",
            contact_office_title: "مكتبنا وموقعنا",
            contact_office_desc: "تفضل بزيارتنا أو تواصل معنا عبر قنوات الاتصال الرسمية أدناه.",
            contact_addr_title: "عنوان المكتب",
            contact_addr_text: "جالان دورانج V رقم 289، بيملانج، جاوة الوسطى 52311",
            contact_phone_title: "الهاتف / واتساب",
            contact_email_title: "البريد الإلكتروني الرسمي",
            form_title: "إرسال رسالة",
            form_name: "الاسم الكامل",
            form_email: "البريد الإلكتروني",
            form_msg: "الرسالة / تفاصيل المشروع",
            form_btn: "إرسال الرسالة عبر واتساب",
            map_badge: "الموقع الدقيق",
            map_title: "اعثر علينا على الخريطة",
            map_desc: "موقع العمليات الخاص بميديا إنتيجراسي في بيملانج.",
            map_btn: "فتح خرائط جوجل / التجول الافتراضي"
        }
    };

    const langSelect = document.getElementById('langSwitch');
    const currentLang = localStorage.getItem('lang') || 'id';

    if (langSelect) {
        langSelect.value = currentLang;
        setLanguage(currentLang);

        langSelect.addEventListener('change', (e) => {
            const selectedLang = e.target.value;
            localStorage.setItem('lang', selectedLang);
            setLanguage(selectedLang);
        });
    }

    function setLanguage(lang) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });

        if (lang === 'ar') {
            document.documentElement.setAttribute('dir', 'rtl');
            document.documentElement.setAttribute('lang', 'ar');
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
            document.documentElement.setAttribute('lang', lang);
        }
    }

    // 4. WHATSAPP CONTACT FORM SUBMISSION
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('senderName').value;
            const email = document.getElementById('senderEmail').value;
            const message = document.getElementById('senderMessage').value;

            const phone = "6285700222393";
            const text = `Halo Media Integrasi,%0A%0ANama: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0APesan: ${encodeURIComponent(message)}`;
            
            window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
        });
    }

    // 5. MODAL ZOOM FOTO & DETAIL
    window.openModal = function(imgElement) {
        const modal = document.getElementById('imageModal');
        const modalImg = document.getElementById('modalImage');
        const modalTitle = document.getElementById('modalTitle');
        
        if (modal && modalImg && modalTitle) {
            modal.style.display = 'flex';
            modalImg.src = imgElement.src;
            modalTitle.textContent = imgElement.alt || 'Detail Karya';
        }
    };

    window.openModalByImg = function(src, title) {
        const modal = document.getElementById('imageModal');
        const modalImg = document.getElementById('modalImage');
        const modalTitle = document.getElementById('modalTitle');
        
        if (modal && modalImg && modalTitle) {
            modal.style.display = 'flex';
            modalImg.src = src;
            modalTitle.textContent = title;
        }
    };

    window.closeModal = function() {
        const modal = document.getElementById('imageModal');
        if (modal) {
            modal.style.display = 'none';
        }
    };

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    // 6. PORTFOLIO FILTER TABS
    const tabBtns = document.querySelectorAll('.tab-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (tabBtns.length > 0 && portfolioItems.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                portfolioItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // 7. SCROLL REVEAL & ANIMATED COUNTERS
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-zoom');

    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const suffix = counter.getAttribute('data-suffix') || '';
        const duration = 1600;
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            if (target >= 1000) {
                counter.textContent = (current / 1000).toFixed(1) + 'K' + suffix;
            } else {
                counter.textContent = Math.floor(current) + suffix;
            }
        }, stepTime);
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                const innerCounters = entry.target.querySelectorAll('.counter');
                innerCounters.forEach(c => {
                    if (!c.classList.contains('counted')) {
                        c.classList.add('counted');
                        animateCounter(c);
                    }
                });
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(el => observer.observe(el));

    // 8. SCROLL PROGRESS BAR & SCROLL TO TOP
    const scrollProgress = document.getElementById('scrollProgress');
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        if (scrollProgress) {
            scrollProgress.style.width = scrollPercent + '%';
        }

        if (scrollTopBtn) {
            if (scrollTop > 400) {
                scrollTopBtn.classList.add('show');
            } else {
                scrollTopBtn.classList.remove('show');
            }
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});