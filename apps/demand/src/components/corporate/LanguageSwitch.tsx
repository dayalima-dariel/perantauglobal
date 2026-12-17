"use client";
import {useEffect,useId,useRef,useState} from "react";
import { usePathname } from "next/navigation";
import { isLocale, localizedPath, LOCALE_LABELS, type Locale } from "@/lib/locales";
import Image from "next/image";
import { isJapanLocale, isJapanMarketPath, JAPAN_LABELS, JAPAN_LOCALES, type JapanLocale } from "@/lib/japan-locales";
const id:Record<string,string>={"Hiring details":"Detail perekrutan","Fields marked with * are required.":"Kolom bertanda * wajib diisi.","Company information (optional)":"Informasi perusahaan (opsional)","Share a location or website to help us identify your company.":"Cantumkan lokasi atau situs web agar kami dapat mengidentifikasi perusahaan Anda.","About DTG":"Tentang DTG","Workforce solutions":"Solusi tenaga kerja","Employer resources":"Materi employer","Markets":"Pasar","Articles":"Artikel","Contact":"Kontak","For candidates":"Untuk kandidat","Discuss your needs":"Diskusikan kebutuhan Anda","Discuss Your Workforce Needs":"Diskusikan Kebutuhan Tenaga Kerja Anda","Employer inquiry":"Inquiry employer","Partnership inquiry":"Inquiry kemitraan","Why DTG":"Mengapa DTG","Evidence & governance":"Bukti & tata kelola","Europe / Bulgaria":"Eropa / Bulgaria","Licensed Indonesian P3MI":"P3MI Indonesia berlisensi","Part of Dayalima Group":"Bagian dari Dayalima Group","Looking for work abroad?":"Mencari kerja di luar negeri?","Explore the candidate route ":"Jelajahi jalur kandidat ","Explore Perantau Global ":"Kunjungi Perantau Global ","CONTACT DTG":"KONTAK DTG","PARTNERSHIP ENQUIRY":"INQUIRY KEMITRAAN","PRIORITY MARKETS":"PASAR PRIORITAS","FREQUENTLY ASKED QUESTIONS":"PERTANYAAN UMUM","All articles":"Semua artikel","Read more":"Baca selengkapnya","View all articles ":"Lihat semua artikel ","Read article":"Baca artikel","Select Language":"Pilih Bahasa","English":"Inggris","Indonesia":"Indonesia","Grow your business with Indonesian talent you can hire":"Kembangkan bisnis dengan talenta Indonesia yang dapat Anda rekrut","with confidence.":"dengan percaya diri.","When service quality, capacity, or operational continuity is under pressure, DTG helps turn a workforce need into a clearer hiring route—from relevant talent and readiness evidence to documentation, mobility, and aftercare.":"Saat kualitas layanan, kapasitas, atau kesinambungan operasional tertekan, DTG mengubah kebutuhan tenaga kerja menjadi jalur perekrutan yang lebih jelas—dari talenta relevan dan bukti kesiapan hingga dokumentasi, mobilitas, dan aftercare.","See how DTG supports the hiring journey":"Lihat bagaimana DTG mendukung perjalanan perekrutan","Employer-first":"Employer-first","Market-aware":"Berbasis pasar","Evidence-led":"Berbasis bukti","MARKET ROUTE":"JALUR PASAR","Indonesia to Global":"Indonesia to Global","Employer conversation":"Percakapan employer","MANY FACES OF INDONESIAN TALENT":"BERAGAM WAJAH TALENTA INDONESIA","Many faces.":"Beragam wajah.","Diverse potential":"Potensi yang beragam","Across relevant workforce sectors, Indonesian talent can bring different strengths to different business needs. DTG helps employers look beyond the CV by making relevant experience, demonstrated readiness and remaining gaps clearer before commitment.":"Di berbagai sektor relevan, talenta Indonesia membawa kekuatan berbeda untuk kebutuhan bisnis berbeda. DTG membantu employer melihat lebih dari CV dengan memperjelas pengalaman relevan, kesiapan terbukti, dan gap yang masih perlu dipersiapkan.","Relevant experience":"Pengalaman relevan","Demonstrated readiness":"Kesiapan terbukti","Remaining gaps":"Gap yang tersisa","Healthcare & care":"Kesehatan & perawatan","Hospitality & F&B":"Hospitality & F&B","Technical & industrial":"Teknis & industri","THE BUSINESS OUTCOME":"HASIL UNTUK BISNIS","NEED":"KEBUTUHAN","READINESS":"KESIAPAN","CONTINUITY":"KESINAMBUNGAN","Role clarity":"Kejelasan peran","Readiness insight":"Wawasan kesiapan","Controlled route":"Jalur terkendali","Business continuity":"Kesinambungan bisnis","MARKET CONVERSATIONS":"PERCAKAPAN PASAR","Indonesia expertise.":"Keahlian Indonesia.","Market-aware delivery.":"Layanan berbasis pasar.","Saudi Arabia":"Arab Saudi","Europe":"Eropa","Japan":"Jepang","Your global career journey belongs with":"Perjalanan karier global Anda dimulai bersama","Career information":"Informasi karier","Applications":"Lamaran","Preparation":"Persiapan","Stories":"Cerita","Candidate support":"Dukungan kandidat","Perspectives on people":"Perspektif tentang manusia","global work.":"dunia kerja global.","Let's start with the":"Mari mulai dengan","right conversation.":"percakapan yang tepat.","Office location":"Lokasi kantor","Office hours":"Jam kantor","Monday–Friday":"Senin–Jumat","Visits are by appointment.":"Kunjungan berdasarkan janji temu.","DTG OFFICE":"KANTOR DTG","Map preview":"Pratinjau peta","VISIT BY APPOINTMENT":"KUNJUNGAN BERDASARKAN JANJI TEMU","Please contact the team before visiting.":"Hubungi tim sebelum berkunjung.","Open in Google Maps ":"Buka di Google Maps ","For employers":"Untuk employer","Company":"Perusahaan","Candidates: Perantau Global ":"Kandidat: Perantau Global ","PT Daya Talenta Global · Part of Dayalima Group":"PT Daya Talenta Global · Bagian dari Dayalima Group","INFORMATION NEEDED":"INFORMASI YANG DIBUTUHKAN","What we need to make the next update":"Yang kami butuhkan agar pembaruan berikutnya","publishable.":"dapat dipublikasikan.","These questions are placeholders for DTG review. Every item below is marked NEED APPROVAL until the source, scope, and permission are confirmed.":"Pertanyaan ini adalah placeholder untuk ditinjau DTG. Setiap item bertanda NEED APPROVAL sampai sumber, cakupan, dan izin dikonfirmasi.","Case study":"Studi kasus","Partner reference":"Referensi partner","Placement evidence":"Bukti penempatan","Performance metrics":"Metrik kinerja","Readiness assessment":"Assessment kesiapan","Legal and language":"Legal dan bahasa","What project or client may be referenced? Please provide country, sector, role type, workforce volume, timeline, outcome, and publication permission.":"Proyek atau klien apa yang boleh dirujuk? Sertakan negara, sektor, jenis peran, jumlah tenaga kerja, timeline, hasil, dan izin publikasi.","Which partner can be named? Please provide their role, country, cooperation period, and approval to display their name or logo.":"Partner mana yang boleh disebut? Sertakan peran, negara, periode kerja sama, dan persetujuan menampilkan nama atau logo.","Which placement figures may be published? Please provide period, destination, sector, number, and the source of the data.":"Angka penempatan apa yang boleh dipublikasikan? Sertakan periode, tujuan, sektor, jumlah, dan sumber data.","What duration, owner, check-in rhythm, escalation route, and support actions are actually available?":"Berapa durasi, PIC, ritme check-in, jalur eskalasi, dan bentuk dukungan yang benar-benar tersedia?","REGISTERED INDONESIAN TALENT PARTNER · SAUDI ARABIA & GCC":"MITRA TALENTA INDONESIA TERDAFTAR · ARAB SAUDI & GCC","REGISTERED INDONESIAN TALENT PARTNER · EUROPE":"MITRA TALENTA INDONESIA TERDAFTAR · EROPA","REGISTERED INDONESIAN TALENT PARTNER · JAPAN":"MITRA TALENTA INDONESIA TERDAFTAR · JEPANG","Your registered gateway to":"Gerbang terdaftar Anda menuju","screened Indonesian talent":"talenta Indonesia tersaring","in the Gulf.":"di kawasan Teluk.","A considered route to":"Jalur terukur menuju","Indonesian talent":"talenta Indonesia","for Europe.":"untuk Eropa.","for Japan.":"untuk Jepang.","HOW IT WORKS":"CARA KERJA","A clear process, managed for you.":"Proses jelas yang kami kelola untuk Anda.","Five steps from first agreement to arrival. Every detail is handled with your consultant along the way.":"Lima langkah dari kesepakatan awal hingga kedatangan. Setiap detail ditangani bersama konsultan Anda.","Agreement":"Kesepakatan","Sourcing":"Sourcing","Documents & visa":"Dokumen & visa","Deployment":"Penempatan","Support":"Dukungan","Replay journey":"Putar ulang perjalanan","OUR GUARANTEE":"JAMINAN KAMI","Three months.":"Tiga bulan.","In writing.":"Secara tertulis.","SECTORS":"SEKTOR","Three sectors. Deep benches.":"Tiga sektor. Kandidat yang siap.","Focused pools mean faster shortlists and better fits. Tell us the roles, we bring the people.":"Pool yang fokus berarti shortlist lebih cepat dan kecocokan lebih baik. Sampaikan perannya, kami hadirkan talentanya.","Healthcare":"Kesehatan","Hospitality":"Hospitality","Wellness":"Wellness","Legal and compliant":"Legal dan patuh","Screened and ready":"Tersaring dan siap","Backed by Dayalima Group":"Didukung Dayalima Group","Saudi MOFA Approved":"Disetujui Saudi MOFA","Licensed P3MI":"P3MI berlisensi","Dayalima Group":"Dayalima Group"}; const en=Object.fromEntries(Object.entries(id).map(([a,b])=>[b,a]));const ar:Record<string,string>={"Please contact the team before visiting.":"يُرجى التواصل مع الفريق قبل الزيارة.","Hiring details":"تفاصيل التوظيف","Fields marked with * are required.":"يجب تعبئة الحقول المميزة بعلامة *.","Company information (optional)":"معلومات الشركة (اختياري)","Share a location or website to help us identify your company.":"أضف الموقع الجغرافي للشركة أو رابط موقعها الإلكتروني لتسهيل التعرف عليها.",
"About Us":"من نحن","About DTG":"عن DTG","Workforce solutions":"حلول القوى العاملة","Employer resources":"موارد أصحاب العمل","Markets":"الأسواق","Articles":"المقالات","Contact":"تواصل معنا","For candidates":"للمرشحين","Discuss your needs":"ناقش احتياجاتك","Select Language":"اختر اللغة","English":"الإنجليزية","Indonesia":"الإندونيسية",
"Grow Your Business.":"نمِّ أعمالك.","Hire Indonesian Talent With Confidence":"وظّف الكفاءات الإندونيسية بثقة","When service quality, capacity, or operational continuity is under pressure, DTG helps turn a workforce need into a clearer hiring route—from relevant talent and readiness evidence to documentation, mobility, and aftercare.":"عندما تواجه جودة الخدمة أو الطاقة التشغيلية أو استمرارية العمل ضغطاً، تساعد DTG أصحاب العمل على تحديد مسار توظيف أوضح، من الكفاءات المناسبة وأدلة الجاهزية إلى التوثيق والتنقل والدعم بعد بدء العمل.",
"See how DTG supports the hiring journey":"اكتشف كيف تدعم DTG رحلة التوظيف","MANY FACES OF INDONESIAN TALENT":"تنوع الكفاءات الإندونيسية","Many faces.":"كفاءات متنوعة.","Diverse potential":"إمكانات متعددة","THE BUSINESS OUTCOME":"النتائج للأعمال","Clearer decisions that help you":"قرارات أوضح تساعدك على","stay focused on the business.":"التركيز على أعمالك.","MARKET CONVERSATIONS":"محادثات حول الأسواق","One Indonesia talent partner.":"شريك واحد للكفاءات الإندونيسية.","Three market conversations.":"وثلاثة مسارات سوقية.","Saudi Arabia":"السعودية","Europe":"أوروبا","Japan":"اليابان","Learn more":"اعرف المزيد","Perspectives on people":"رؤى حول الأفراد","global work.":"والعمل الدولي.","View all articles":"عرض كل المقالات","Read article":"اقرأ المقال","Read more":"اقرأ المزيد",
"PRIORITY MARKETS":"الأسواق ذات الأولوية","Indonesian talent.":"كفاءات إندونيسية.","Market-aware partnership.":"وشراكة تراعي خصوصية السوق.","Every workforce conversation is assessed against employer demand, the relevant market context, and a responsible recruitment route.":"تُقيَّم احتياجات القوى العاملة وفق طلب صاحب العمل وسياق السوق ومسار توظيف مسؤول.","WORKFORCE SOLUTIONS":"حلول القوى العاملة","From workforce need":"من احتياج القوى العاملة","to accountable support.":"إلى دعم واضح المسؤوليات.","Practical partnership for international employers hiring Indonesian talent across priority markets.":"شراكة عملية لأصحاب العمل الدوليين الذين يوظفون كفاءات إندونيسية في الأسواق ذات الأولوية.",
"Employer Resources":"موارد أصحاب العمل","Contact DTG":"تواصل مع DTG","For Employers":"لأصحاب العمل","Home":"الرئيسية","Beranda":"الرئيسية","Start with the business need.":"ابدأ باحتياج العمل.","Looking for work abroad?":"هل تبحث عن عمل في الخارج؟","Candidate information and applications are managed through Perantau Global.":"تُدار معلومات المرشحين والطلبات عبر Perantau Global.","Explore the candidate route ":"استكشف مسار المرشحين ","Explore Perantau Global ":"انتقل إلى Perantau Global ",
"We help international employers assess fit and readiness in Indonesian talent, then support the journey from workforce need through aftercare.":"نساعد أصحاب العمل الدوليين على تقييم ملاءمة الكفاءات الإندونيسية وجاهزيتها، ثم ندعم المسار من تحديد الاحتياج حتى المتابعة بعد بدء العمل.","For employers":"لأصحاب العمل","Company":"الشركة","Candidates: Perantau Global ":"للمرشحين: Perantau Global ","Why DTG":"لماذا DTG","Employer inquiry":"استفسار توظيف","Partnership inquiry":"استفسار شراكة","Evidence & governance":"الأدلة والحوكمة"
};
const resourceId:Record<string,string>={"Illustrative Aftercare Framework":"Kerangka Pendampingan Pascapenempatan Ilustratif","A draft operating framework for employer check-ins, issue logging, escalation, and close-out. It does not represent a final DTG service commitment.":"Kerangka operasional draf untuk check-in employer, pencatatan isu, eskalasi, dan penutupan. Ini bukan komitmen layanan final DTG.","View framework":"Lihat kerangka","Approval-ready Evidence Pack":"Paket Bukti Siap Persetujuan","A structured placeholder for case studies, partner references, placement evidence, and performance metrics once their source and publication permission are confirmed.":"Placeholder terstruktur untuk studi kasus, referensi partner, bukti penempatan, dan metrik kinerja setelah sumber serta izin publikasinya dikonfirmasi.","Review requirements":"Tinjau kebutuhan","Which metrics are approved—time-to-shortlist, completion, retention, replacement, or aftercare—and what period and definition apply?":"Metrik mana yang disetujui—waktu hingga shortlist, completion, retensi, penggantian, atau aftercare—serta periode dan definisi apa yang berlaku?","Which criteria should the illustrative report show: experience, language, certification, workplace readiness, documents, or training gaps?":"Kriteria apa yang perlu ditampilkan oleh laporan ilustratif: pengalaman, bahasa, sertifikasi, kesiapan kerja, dokumen, atau gap pelatihan?","Aftercare":"Pendampingan pascapenempatan","Which Privacy/Terms wording is approved, and should employer, workforce, and aftercare remain in English or be translated?":"Rumusan Privacy/Terms mana yang disetujui, dan apakah employer, workforce, serta aftercare tetap berbahasa Inggris atau diterjemahkan?","EVIDENCE STATUS":"STATUS BUKTI","Public materials are intentionally limited to information DTG can substantiate. This hub does not publish live vacancies, candidate identities, placement volumes, or unverified market promises.":"Materi publik sengaja dibatasi pada informasi yang dapat didukung DTG. Hub ini tidak mempublikasikan lowongan aktif, identitas kandidat, volume penempatan, atau janji pasar yang belum terverifikasi."};Object.assign(id,resourceId,Object.fromEntries(Object.entries(resourceId).map(([a,b])=>[b,a])));
const visualId:Record<string,string>={"ROLE FIT":"KECOCOKAN PERAN","Illustrative profile":"Profil ilustratif","CHECK-IN":"CHECK-IN","ESCALATE":"ESKALASI","CLOSE-OUT":"PENUTUPAN","CASE STUDY":"STUDI KASUS","REFERENCE":"REFERENSI","METRICS":"METRIK","HEALTHCARE":"KESEHATAN","HOSPITALITY":"HOSPITALITY","TECHNICAL":"TEKNIS"};Object.assign(id,visualId);
const reviewId:Record<string,string>={"TALENT POOL · INTERNAL SNAPSHOT":"TALENT POOL · SNAPSHOT INTERNAL","Talent pool figures awaiting verification.":"Angka talent pool menunggu verifikasi.","Indonesian professionals in the stated talent pool":"Profesional Indonesia dalam talent pool yang dinyatakan","Ready for Saudi & GCC roles":"Siap untuk peran Arab Saudi & GCC","In the Japan pipeline":"Dalam pipeline Jepang","Active placement markets":"Pasar penempatan aktif","These figures are retained only for internal review. Publish them after the source, reporting period, definition, and approval owner are confirmed.":"Angka ini dipertahankan hanya untuk tinjauan internal. Publikasikan setelah sumber, periode pelaporan, definisi, dan pemilik persetujuan dikonfirmasi.","REFERENCED ORGANISATIONS · [NEED APPROVAL]":"ORGANISASI REFERENSI · [NEED APPROVAL]","Organisations referenced for relationship review.":"Organisasi yang dirujuk untuk peninjauan hubungan.","Names, relationship categories, and display permissions require verification before publication.":"Nama, kategori hubungan, dan izin penayangan memerlukan verifikasi sebelum publikasi.","Candidate information and applications are managed through Perantau Global.":"Informasi kandidat dan lamaran dikelola melalui Perantau Global.","Explore Perantau Global":"Kunjungi Perantau Global","GLOBAL CAREERS":"KARIER GLOBAL"};Object.assign(id,reviewId);
const marketId:Record<string,string>={
"EUROPE · EMPLOYER-FIRST MARKET CONVERSATION":"EROPA · PERCAKAPAN PASAR BERBASIS EMPLOYER","JAPAN · EMPLOYER-FIRST MARKET CONVERSATION":"JEPANG · PERCAKAPAN PASAR BERBASIS EMPLOYER","Clarify the need before you commit.":"Perjelas kebutuhan sebelum Anda berkomitmen.","Build operational confidence, role by role.":"Bangun keyakinan operasional, per peran.","A considered conversation starts with the role context, relevant experience, demonstrated readiness, and any gaps that need preparation.":"Percakapan yang terukur dimulai dari konteks peran, pengalaman relevan, kesiapan terbukti, dan gap yang perlu dipersiapkan.","A considered conversation starts with the role, the work environment, practical readiness, and the preparation needed for a sustainable workforce decision.":"Percakapan yang terukur dimulai dari peran, lingkungan kerja, kesiapan praktis, dan persiapan yang diperlukan untuk keputusan tenaga kerja yang berkelanjutan.","Role and context":"Peran dan konteks","We begin with the work to be done, the operating environment, and the capability your team needs.":"Kami memulai dari pekerjaan yang perlu dilakukan, lingkungan operasional, dan kapabilitas yang dibutuhkan tim Anda.","Evidence before commitment":"Bukti sebelum berkomitmen","Relevant experience and demonstrated readiness are made clearer before a hiring decision.":"Pengalaman relevan dan kesiapan terbukti dibuat lebih jelas sebelum keputusan perekrutan.","Market route":"Jalur pasar","Country-specific requirements and the documented route are confirmed with the appropriate parties. [NEED APPROVAL]":"Persyaratan spesifik negara dan jalur terdokumentasi dikonfirmasi dengan pihak yang berwenang. [NEED APPROVAL]","Role-specific brief":"Brief spesifik peran","We begin with the work to be done, shift pattern, operational context, and capability your team needs.":"Kami memulai dari pekerjaan yang perlu dilakukan, pola shift, konteks operasional, dan kapabilitas yang dibutuhkan tim Anda.","Readiness made visible":"Kesiapan dibuat terlihat","Relevant experience, demonstrated readiness, and remaining preparation gaps are clarified before commitment.":"Pengalaman relevan, kesiapan terbukti, dan gap persiapan yang tersisa diperjelas sebelum berkomitmen.","Controlled coordination":"Koordinasi terkendali","Country- and role-specific requirements are confirmed with the appropriate parties before the journey proceeds. [NEED APPROVAL]":"Persyaratan spesifik negara dan peran dikonfirmasi dengan pihak yang berwenang sebelum proses dilanjutkan. [NEED APPROVAL]","AVAILABILITY & READINESS":"KETERSEDIAAN & KESIAPAN","Availability is confirmed against your brief.":"Ketersediaan dikonfirmasi berdasarkan brief Anda.","A role-led conversation, not a pipeline claim.":"Percakapan berbasis peran, bukan klaim pipeline.","DTG does not publish unverified pool numbers for Europe. A role-led conversation determines whether sourcing, readiness review, and the route are relevant to your requirement.":"DTG tidak mempublikasikan angka pool Eropa yang belum terverifikasi. Percakapan berbasis peran menentukan apakah sourcing, peninjauan kesiapan, dan jalurnya relevan dengan kebutuhan Anda.","DTG does not publish unverified Japan pipeline numbers. Sourcing relevance, readiness review, and the appropriate documented route are assessed against your actual requirement.":"DTG tidak mempublikasikan angka pipeline Jepang yang belum terverifikasi. Relevansi sourcing, peninjauan kesiapan, dan jalur terdokumentasi yang tepat dinilai berdasarkan kebutuhan aktual Anda.","HOW THE CONVERSATION MOVES FORWARD":"BAGAIMANA PERCAKAPAN BERLANJUT","A controlled route, with the right decisions first.":"Jalur terkendali, dengan keputusan yang tepat terlebih dahulu.","Requirements review":"Peninjauan kebutuhan","Operational brief":"Brief operasional","Focused sourcing":"Sourcing terarah","Readiness review":"Peninjauan kesiapan","Documented route":"Jalur terdokumentasi","Aftercare plan":"Rencana pendampingan pascapenempatan","Agree the role, operating context, timeline, and the evidence needed to assess fit.":"Sepakati peran, konteks operasional, timeline, dan bukti yang diperlukan untuk menilai kecocokan.","Agree the role, workplace context, timeline, and the evidence required to assess suitability.":"Sepakati peran, konteks tempat kerja, timeline, dan bukti yang diperlukan untuk menilai kesesuaian.","Identify relevant talent against the agreed brief; availability is confirmed before presentation.":"Identifikasi talenta relevan berdasarkan brief yang disepakati; ketersediaan dikonfirmasi sebelum presentasi.","Make experience, practical readiness, and remaining preparation gaps visible.":"Buat pengalaman, kesiapan praktis, dan gap persiapan yang tersisa menjadi jelas.","Review relevant experience, practical readiness, and remaining preparation gaps.":"Tinjau pengalaman relevan, kesiapan praktis, dan gap persiapan yang tersisa.","Confirm the applicable documentation and mobility coordination with the appropriate parties. [NEED APPROVAL]":"Konfirmasi dokumentasi yang berlaku dan koordinasi mobilitas dengan pihak yang berwenang. [NEED APPROVAL]","Agree the support rhythm, owners, and escalation route before deployment. [NEED APPROVAL]":"Sepakati ritme dukungan, penanggung jawab, dan jalur eskalasi sebelum penempatan. [NEED APPROVAL]","DECISION EVIDENCE · [NEED APPROVAL]":"BUKTI KEPUTUSAN · [NEED APPROVAL]","Evidence that supports a more informed decision.":"Bukti yang mendukung keputusan yang lebih terinformasi.","Clarity for the work your team needs done.":"Kejelasan untuk pekerjaan yang perlu dilakukan tim Anda.","Relevant experience":"Pengalaman relevan","Preparation gaps":"Gap persiapan","Role history and context are reviewed against the employer brief.":"Riwayat peran dan konteks ditinjau berdasarkan brief employer.","The assessment format, criteria, and evidence owner are to be confirmed. [NEED APPROVAL]":"Format assessment, kriteria, dan pemilik bukti perlu dikonfirmasi. [NEED APPROVAL]","Documentation, mobility, and aftercare scope are confirmed for the specific requirement. [NEED APPROVAL]":"Cakupan dokumentasi, mobilitas, dan pendampingan pascapenempatan dikonfirmasi untuk kebutuhan spesifik. [NEED APPROVAL]","Language, workplace preparation, documentation, and any training gaps are made explicit where relevant. [NEED APPROVAL]":"Bahasa, persiapan tempat kerja, dokumentasi, dan gap pelatihan diperjelas bila relevan. [NEED APPROVAL]","MARKET QUESTIONS":"PERTANYAAN PASAR","Straight answers before the next conversation.":"Jawaban lugas sebelum percakapan berikutnya.","Specific market commitments are confirmed with the appropriate parties for each requirement.":"Komitmen pasar spesifik dikonfirmasi dengan pihak yang berwenang untuk setiap kebutuhan.","Can DTG support a Europe workforce requirement?":"Apakah DTG dapat mendukung kebutuhan tenaga kerja di Eropa?","Can DTG support a Japan workforce requirement?":"Apakah DTG dapat mendukung kebutuhan tenaga kerja di Jepang?","Do you have talent ready to present?":"Apakah ada talenta yang siap dipresentasikan?","Which documents are managed?":"Dokumen apa yang dikelola?","How are language and workplace readiness assessed?":"Bagaimana bahasa dan kesiapan tempat kerja dinilai?","What does aftercare include?":"Apa saja cakupan pendampingan pascapenempatan?","DTG first reviews the role, business context, and market relevance. Any support scope is agreed only after the applicable route and responsibilities are confirmed.":"DTG terlebih dahulu meninjau peran, konteks bisnis, dan relevansi pasar. Cakupan dukungan disepakati setelah jalur dan tanggung jawab yang berlaku dikonfirmasi.","DTG first reviews the role, operating context, and market relevance. Any support scope is agreed only after the applicable route and responsibilities are confirmed.":"DTG terlebih dahulu meninjau peran, konteks operasional, dan relevansi pasar. Cakupan dukungan disepakati setelah jalur dan tanggung jawab yang berlaku dikonfirmasi.","Availability is not assumed or published as a standing number. DTG verifies relevance and readiness against your brief before presenting a profile.":"Ketersediaan tidak diasumsikan atau dipublikasikan sebagai angka tetap. DTG memverifikasi relevansi dan kesiapan berdasarkan brief Anda sebelum mempresentasikan profil.","Documentation requirements depend on the country, role, and route. The responsible parties and scope need to be confirmed for each engagement. [NEED APPROVAL]":"Persyaratan dokumentasi bergantung pada negara, peran, dan jalur. Pihak yang bertanggung jawab dan cakupannya perlu dikonfirmasi untuk setiap engagement. [NEED APPROVAL]","The criteria, assessment format, and preparation requirements are agreed for the specific role. [NEED APPROVAL]":"Kriteria, format assessment, dan persyaratan persiapan disepakati untuk peran spesifik. [NEED APPROVAL]","Aftercare is agreed with the employer before deployment, including duration, check-in rhythm, owners, and escalation path. [NEED APPROVAL]":"Pendampingan pascapenempatan disepakati dengan employer sebelum penempatan, termasuk durasi, ritme check-in, penanggung jawab, dan jalur eskalasi. [NEED APPROVAL]","Relevant role contexts for Europe.":"Konteks peran relevan untuk Eropa.","Relevant role contexts for Japan.":"Konteks peran relevan untuk Jepang.","These are employer conversation areas, not a claim of live availability. Role fit and market requirements are confirmed against your brief. [NEED APPROVAL]":"Ini adalah area percakapan employer, bukan klaim ketersediaan aktif. Kecocokan peran dan persyaratan pasar dikonfirmasi berdasarkan brief Anda. [NEED APPROVAL]","Employer-first conversation":"Percakapan berbasis employer","ROLE, CONTEXT & CAPABILITY":"PERAN, KONTEKS & KAPABILITAS","Readiness made clearer":"Kesiapan diperjelas","EVIDENCE BEFORE COMMITMENT":"BUKTI SEBELUM KOMITMEN","MARKET REQUIREMENTS · [NEED APPROVAL]":"PERSYARATAN PASAR · [NEED APPROVAL]","Aftercare scope":"Cakupan pendampingan pascapenempatan","TO BE AGREED · [NEED APPROVAL]":"AKAN DISEPAKATI · [NEED APPROVAL]","Role-specific planning":"Perencanaan spesifik peran","OPERATING CONTEXT FIRST":"KONTEKS OPERASIONAL TERLEBIH DAHULU"};Object.assign(id,marketId);
const marketFooterId:Record<string,string>={"We help international employers assess fit and readiness in Indonesian talent, then support a considered route from workforce need through aftercare.":"Kami membantu employer internasional menilai kecocokan dan kesiapan talenta Indonesia, lalu mendukung jalur terukur dari kebutuhan tenaga kerja hingga pendampingan pascapenempatan.","MARKET STATUS":"STATUS PASAR","Employer-first market conversation":"Percakapan pasar berbasis employer","Specific market requirements · [NEED APPROVAL]":"Persyaratan pasar spesifik · [NEED APPROVAL]"};Object.assign(id,marketFooterId);
const homeId:Record<string,string>={
"Grow Your Business.":"Kembangkan Bisnis Anda.",
"Hire Indonesian Talent With Confidence":"Rekrut Talenta Indonesia Dengan Percaya Diri",
"Grow Your Business. Hire Indonesian Talent With Confidence":"Kembangkan Bisnis Anda. Rekrut Talenta Indonesia Dengan Percaya Diri",
"One Indonesia talent partner.":"Satu partner talenta Indonesia.",
"Three market conversations.":"Tiga percakapan pasar.",
"One Indonesia talent partner. Three market conversations.":"Satu partner talenta Indonesia. Tiga percakapan pasar.",
"Ready to build a clearer":"Siap membangun jalur tenaga kerja yang lebih jelas",
"global workforce route?":"untuk tenaga kerja global?",
"Ready to build a clearer global workforce route?":"Siap membangun jalur tenaga kerja global yang lebih jelas?",
"Ready To Build A Clearer":"Siap Membangun Jalur Yang Lebih Jelas",
"Global Workforce Route?":"Untuk Tenaga Kerja Global?",
"Ready To Build A Clearer Global Workforce Route?":"Siap Membangun Jalur Yang Lebih Jelas Untuk Tenaga Kerja Global?",
"Start with the business need. DTG will help shape the right conversation around role fit, readiness, and a managed route forward.":"Mulai dari kebutuhan bisnis. DTG akan membantu membentuk percakapan yang tepat tentang kecocokan peran, kesiapan, dan jalur terkelola ke depan.",
"Contact":"Kontak",
"Business growth":"Pertumbuhan bisnis",
"Strengthen momentum.":"Perkuat momentum.",
"GROWTH":"PERTUMBUHAN",
"Learn more":"Pelajari lebih lanjut",
"DTG turns talent potential into an informed hiring decision.":"DTG mengubah potensi talenta menjadi keputusan perekrutan yang lebih terinformasi.",
"SECTOR CONTEXT":"KONTEKS SEKTOR",
"What employers may explore":"Hal yang dapat dibahas employer",
"Illustrative sector context only—not a live talent pool, placement claim, or guarantee.":"Konteks sektor ini hanya ilustratif—bukan pool talenta aktif, klaim penempatan, atau jaminan.",
"Close sector details":"Tutup detail sektor",
"For organisations managing service quality and continuity in hospitals, clinics, care facilities, and senior-living contexts.":"Untuk organisasi yang mengelola kualitas layanan dan kesinambungan di rumah sakit, klinik, fasilitas perawatan, dan konteks hunian lansia.",
"Role responsibilities and shift context":"Tanggung jawab peran dan konteks shift",
"Relevant care or clinical experience":"Pengalaman perawatan atau klinis yang relevan",
"Readiness evidence and preparation gaps":"Bukti kesiapan dan gap persiapan",
"For operators balancing guest experience, service consistency, and staffing capacity across hospitality and F&B settings.":"Untuk operator yang menyeimbangkan pengalaman tamu, konsistensi layanan, dan kapasitas staffing dalam konteks hospitality dan F&B.",
"Service and guest-experience context":"Konteks layanan dan pengalaman tamu",
"Relevant hospitality or F&B experience":"Pengalaman hospitality atau F&B yang relevan",
"For employers managing safety, output, maintenance, and operational continuity in technical or industrial contexts.":"Untuk employer yang mengelola keselamatan, output, pemeliharaan, dan kesinambungan operasional dalam konteks teknis atau industri.",
"Role, safety, and operating context":"Konteks peran, keselamatan, dan operasional",
"Relevant technical or industrial experience":"Pengalaman teknis atau industri yang relevan"
};Object.assign(id,homeId);
Object.assign(id,{"About Us":"Tentang Kami","View all articles":"Lihat semua artikel","Published":"Dipublikasikan"});
Object.assign(id, {
  "Hire Indonesian talent for your business.": "Rekrut tenaga kerja Indonesia untuk perusahaan Anda.",
  "DTG helps employers assess candidates, coordinate recruitment documents and arrival, and plan support after workers start.": "DTG membantu perusahaan menilai kandidat, mengoordinasikan dokumen dan kedatangan, serta merencanakan dukungan setelah pekerja mulai bekerja.",
  "See how recruitment works": "Lihat proses rekrutmen",
  "What to check before you hire": "Apa yang perlu diperiksa sebelum merekrut",
  "Review the role, relevant experience, and what candidates still need before they start.": "Tinjau tanggung jawab posisi, pengalaman yang relevan, dan persiapan kandidat sebelum mulai bekerja.",
  "Documents and responsibilities": "Dokumen dan tanggung jawab",
  "Where we help employers hire": "Negara tujuan rekrutmen",
  "Hiring guides for employers": "Panduan rekrutmen untuk perusahaan",
  "Tell us who you need to hire.": "Posisi apa yang perlu Anda isi?",
  "Share the country, roles, number of hires, and target start date.": "Sampaikan negara tujuan, posisi, jumlah tenaga kerja, dan target tanggal mulai.",
  "We help employers recruit from Indonesia.": "Kami membantu perusahaan merekrut tenaga kerja dari Indonesia.",
  "Daya Talenta Global supports international employers with recruitment from Indonesia.": "Daya Talenta Global membantu perusahaan di berbagai negara merekrut tenaga kerja dari Indonesia.",
  "What we review before sharing a candidate": "Apa yang kami tinjau sebelum mengirim profil kandidat",
  "How we support recruitment, from job brief to aftercare.": "Dukungan rekrutmen dari penentuan posisi hingga setelah pekerja mulai bekerja.",
  "DTG helps employers define roles, assess candidates, and coordinate the steps before and after they start.": "DTG membantu perusahaan menentukan posisi, menilai kandidat, serta mengoordinasikan persiapan dan dukungan setelah mulai bekerja.",
  "RECRUITMENT PROCESS": "PROSES REKRUTMEN",
  "What happens at each step": "Apa yang dilakukan di setiap tahap",
  "We agree on the roles, responsibilities, and documents required for the destination.": "Kami menyepakati posisi, tanggung jawab, dan dokumen yang dibutuhkan di negara tujuan.",
  "Hiring guides and documents for employers": "Panduan dan dokumen rekrutmen untuk perusahaan",
  "Read the DTG company profile, see how recruitment works, and download the P3MI hiring guide.": "Baca profil DTG, pelajari proses rekrutmen, dan unduh panduan perekrutan melalui P3MI.",
  "See how DTG helps employers define roles, assess candidates, coordinate arrival, and plan support after joining.": "Lihat cara DTG membantu perusahaan menentukan posisi, menilai kandidat, mengoordinasikan kedatangan, dan merencanakan dukungan setelah mulai bekerja.",
  "Need guidance for a specific role?": "Butuh panduan untuk posisi tertentu?",
  "Share the country and role so we can discuss which documents to prepare.": "Sampaikan negara tujuan dan posisi agar kami bisa membahas dokumen yang perlu disiapkan.",
  "Hiring from Indonesia for Saudi Arabia & GCC, Europe, and Japan.": "Rekrutmen dari Indonesia untuk Arab Saudi dan GCC, Eropa, serta Jepang.",
  "Choose a market to see what to prepare before you recruit.": "Pilih negara tujuan untuk melihat persiapan rekrutmen yang dibutuhkan.",
  "Explore the markets we serve": "Lihat pasar yang kami layani",
  "Contact our Business Development team.": "Hubungi tim Business Development kami.",
  "Discuss a partnership with DTG.": "Diskusikan kemitraan dengan DTG.",
  "Tell us about your organisation and the recruitment or training partnership you are proposing.": "Ceritakan tentang organisasi Anda dan usulan kerja sama rekrutmen atau pelatihannya.",
  "How recruitment works": "Cara kerja proses rekrutmen",
  "Questions employers ask": "Pertanyaan dari perusahaan",
  "Contact DTG on WhatsApp": "Hubungi DTG lewat WhatsApp",
  "Tell us who you need to hire for Europe.": "Posisi apa yang Anda butuhkan untuk Eropa?",
  "Tell us who you need to hire for Japan.": "Posisi apa yang Anda butuhkan untuk Jepang?",
  "Share the destination country, roles, number of hires, and target start date.": "Sampaikan negara tujuan, posisi, jumlah tenaga kerja, dan target tanggal mulai.",
  "Share the roles, language requirements, number of hires, and target start date.": "Sampaikan posisi, persyaratan bahasa, jumlah tenaga kerja, dan target tanggal mulai."
});
Object.assign(ar, {
  "Hire Indonesian talent for your business.": "وظّف كفاءات إندونيسية لشركتك.",
  "DTG helps employers assess candidates, coordinate recruitment documents and arrival, and plan support after workers start.": "تساعد DTG أصحاب العمل في تقييم المرشحين وتنسيق المستندات والوصول والتخطيط للدعم بعد بدء العمل.",
  "See how recruitment works": "اطّلع على خطوات التوظيف",
  "What to check before you hire": "ما الذي ينبغي مراجعته قبل التوظيف؟",
  "Review the role, relevant experience, and what candidates still need before they start.": "راجع مهام الوظيفة والخبرة المطلوبة وما يحتاج إليه المرشح قبل بدء العمل.",
  "Documents and responsibilities": "المستندات والمسؤوليات",
  "Where we help employers hire": "الأسواق التي ندعم التوظيف فيها",
  "Hiring guides for employers": "أدلة التوظيف لأصحاب العمل",
  "Tell us who you need to hire.": "ما الوظائف التي تحتاج إلى شغلها؟",
  "Share the country, roles, number of hires, and target start date.": "أرسل بلد العمل والمسميات الوظيفية والعدد المطلوب وموعد بدء العمل المستهدف.",
  "We help employers recruit from Indonesia.": "نساعد أصحاب العمل على التوظيف من إندونيسيا.",
  "Daya Talenta Global supports international employers with recruitment from Indonesia.": "تدعم دايا تالنتا غلوبال أصحاب العمل الدوليين في التوظيف من إندونيسيا.",
  "What we review before sharing a candidate": "ما الذي نراجعه قبل مشاركة ملف المرشح؟",
  "How we support recruitment, from job brief to aftercare.": "دعم التوظيف من تحديد الوظائف إلى المتابعة بعد بدء العمل.",
  "DTG helps employers define roles, assess candidates, and coordinate the steps before and after they start.": "تساعد DTG أصحاب العمل على تحديد الوظائف وتقييم المرشحين وتنسيق الخطوات قبل بدء العمل وبعده.",
  "RECRUITMENT PROCESS": "خطوات التوظيف",
  "What happens at each step": "ماذا يحدث في كل مرحلة؟",
  "We agree on the roles, responsibilities, and documents required for the destination.": "نتفق على الوظائف والمسؤوليات والمستندات المطلوبة في بلد العمل.",
  "Hiring guides and documents for employers": "أدلة التوظيف والمستندات لأصحاب العمل",
  "Read the DTG company profile, see how recruitment works, and download the P3MI hiring guide.": "اطّلع على ملف الشركة وخطوات التوظيف، ونزّل دليل التوظيف عبر شركة P3MI.",
  "See how DTG helps employers define roles, assess candidates, coordinate arrival, and plan support after joining.": "اطّلع على دور DTG في تحديد الوظائف وتقييم المرشحين وتنسيق وصولهم والتخطيط للدعم بعد بدء العمل.",
  "Need guidance for a specific role?": "هل تحتاج إلى إرشادات بشأن وظيفة محددة؟",
  "Share the country and role so we can discuss which documents to prepare.": "أرسل بلد العمل والمسمى الوظيفي لنناقش المستندات المطلوبة.",
  "Hiring from Indonesia for Saudi Arabia & GCC, Europe, and Japan.": "التوظيف من إندونيسيا للسعودية ودول الخليج وأوروبا واليابان.",
  "Choose a market to see what to prepare before you recruit.": "اختر السوق لتعرف ما ينبغي تحضيره قبل التوظيف.",
  "Explore the markets we serve": "تعرّف على الأسواق التي نخدمها",
  "Contact our Business Development team.": "تواصل مع فريق تطوير الأعمال لدينا.",
  "Discuss a partnership with DTG.": "ناقش فرص الشراكة مع DTG.",
  "Tell us about your organisation and the recruitment or training partnership you are proposing.": "أخبرنا عن مؤسستك ومقترح الشراكة في التوظيف أو التدريب.",
  "How recruitment works": "كيف تجري عملية التوظيف؟",
  "Questions employers ask": "أسئلة أصحاب العمل",
  "Contact DTG on WhatsApp": "تواصل مع DTG عبر واتساب",
  "Tell us who you need to hire for Europe.": "ما الوظائف التي تحتاج إلى شغلها في أوروبا؟",
  "Tell us who you need to hire for Japan.": "ما الوظائف التي تحتاج إلى شغلها في اليابان؟",
  "Share the destination country, roles, number of hires, and target start date.": "أرسل بلد العمل والمسميات الوظيفية والعدد المطلوب وموعد بدء العمل المستهدف.",
  "Share the roles, language requirements, number of hires, and target start date.": "أرسل المسميات الوظيفية ومتطلبات اللغة والعدد المطلوب وموعد بدء العمل المستهدف."
});

export function LanguageSwitch({ alternatePaths }: { alternatePaths?: Partial<Record<Locale, string>> }) {
  const pathname = usePathname();
  const activeSegment = pathname.split("/")[1];
  const marketJapan = isJapanMarketPath(pathname);
  const siteLocale = isLocale(activeSegment) ? activeSegment : "en";
  const routeLocale = marketJapan && isJapanLocale(activeSegment) ? activeSegment : siteLocale;
  const labels = { ...LOCALE_LABELS, ...JAPAN_LABELS };
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const originals = useRef(new WeakMap<Text, string>());

  useEffect(() => {
    if (marketJapan) return;
    const apply = () => {
      const dictionary = siteLocale === "id" ? id : siteLocale === "en" ? en : ar;
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let current: Node | null;
      while ((current = walker.nextNode())) {
        const node = current as Text;
        if (node.parentElement?.closest("[data-localized-inquiry]")) continue;
        if (!originals.current.has(node)) originals.current.set(node, node.nodeValue || "");
        const base = originals.current.get(node) || "";
        const trimmed = base.trim();
        if (trimmed) node.nodeValue = base.replace(trimmed, dictionary[trimmed] || trimmed);
      }
      document.documentElement.lang = routeLocale;
      document.documentElement.dir = routeLocale === "ar" ? "rtl" : "ltr";
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [marketJapan, routeLocale, siteLocale]);

  useEffect(() => {
    if (!open) return;

    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) setOpen(false);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      if (containerRef.current?.contains(document.activeElement)) triggerRef.current?.focus();
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const locales: readonly (Locale | JapanLocale)[] = marketJapan ? JAPAN_LOCALES : ["en", "id", "ar"];
  const options = locales.map((locale) => ({
    locale,
    target: marketJapan ? `/${locale}/japan` : locale === "ja" ? undefined
      : alternatePaths ? alternatePaths[locale] : localizedPath(locale, pathname),
  }));
  const choose = (target: string | undefined, locale: Locale | JapanLocale) => {
    if (target && locale !== routeLocale) {
      const hash = marketJapan || /\/contact\/?$/.test(pathname) ? window.location.hash : "";
      const search = marketJapan ? window.location.search : "";
      window.location.assign(target + search + hash);
    }
    setOpen(false);
  };
  const active = labels[routeLocale];
  return (
    <div className="corp-language" ref={containerRef}>
      <button ref={triggerRef} type="button" className="corp-language-trigger" aria-label={routeLocale === "ja" ? `言語を選択: ${active.native}` : `Select language: ${active.native}`} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen((value) => !value)}>
        <Image className="language-trigger-flag" src={active.flag} alt="" width={23} height={16} />
        <span className="corp-language-name">{active.native}</span>
        <span className="corp-language-code">{routeLocale.toUpperCase()}</span>
        <svg className="corp-language-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
      </button>
      <div className="corp-language-menu" id={menuId} role="group" aria-label={routeLocale === "ja" ? "言語を選択" : "Select language"} hidden={!open}>
        {options.map(({ locale, target }) => (
          <button key={locale} type="button" aria-current={locale === routeLocale ? "true" : undefined} disabled={!target} className={locale === routeLocale ? "is-selected" : undefined} onClick={() => choose(target, locale)}>
            <Image className="language-option-flag" src={labels[locale].flag} alt="" width={26} height={18} />
            <span lang={locale}>{labels[locale].native}</span>
            {locale === routeLocale && <svg className="corp-language-current" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8 3 3 7-7" /></svg>}
          </button>
        ))}
      </div>
    </div>
  );
}
