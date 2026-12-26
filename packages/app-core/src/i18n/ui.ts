// Navigation, buttons and field names of the portal. Columns: vi|en|id|th|tl|my|km|ne.
// shortcut: written without native review, and longer body text is not covered (it stays Vietnamese);
// have a translator check these before release.
export const UI_TABLE = `
Người lao động|Worker|Pekerja|แรงงาน|Manggagawa|အလုပ်သမား|កម្មករ|कामदार
Chuyên viên|Specialist|Spesialis|เจ้าหน้าที่|Espesyalista|ကျွမ်းကျင်သူ|អ្នកឯកទេស|विशेषज्ञ
Vận hành|Operations|Operasional|ฝ่ายปฏิบัติการ|Operasyon|လုပ်ငန်းလည်ပတ်မှု|ប្រតិបត្តិការ|सञ्चालन
Tổng quan|Overview|Ringkasan|ภาพรวม|Buod|ခြုံငုံကြည့်ရန်|ទិដ្ឋភាពទូទៅ|सारांश
Tổng quan hành trình|Journey overview|Ringkasan perjalanan|ภาพรวมเส้นทาง|Buod ng paglalakbay|ခရီးစဉ်အကျဉ်း|ទិដ្ឋភាពដំណើរ|यात्रा सारांश
Trạng thái hệ thống và dữ liệu|System and data status|Status sistem dan data|สถานะระบบและข้อมูล|Lagay ng sistema at datos|စနစ်နှင့်ဒေတာအခြေအနေ|ស្ថានភាពប្រព័ន្ធ និងទិន្នន័យ|प्रणाली र डाटा स्थिति
Tổng quan người lao động|Worker overview|Ringkasan pekerja|ภาพรวมแรงงาน|Buod ng manggagawa|အလုပ်သမားအကျဉ်း|ទិដ្ឋភាពកម្មករ|कामदार सारांश
Điều hướng ứng dụng người lao động|App navigation|Navigasi aplikasi|เมนูแอป|Nabigasyon ng app|အက်ပ်လမ်းညွှန်|ការរុករកកម្មវិធី|एप नेभिगेसन
Hành trình|Journey|Perjalanan|เส้นทาง|Paglalakbay|ခရီးစဉ်|ដំណើរ|यात्रा
Hồ sơ hợp đồng|Contract records|Berkas kontrak|เอกสารสัญญา|Mga kontrata|စာချုပ်မှတ်တမ်း|ឯកសារកិច្ចសន្យា|करार अभिलेख
Hồ sơ hợp đồng · So sánh|Contracts · Compare|Kontrak · Bandingkan|สัญญา · เปรียบเทียบ|Kontrata · Paghahambing|စာချုပ် · နှိုင်းယှဉ်|កិច្ចសន្យា · ប្រៀបធៀប|करार · तुलना
Nhật ký giờ làm|Work log|Catatan jam kerja|บันทึกเวลาทำงาน|Talaan ng oras|အလုပ်ချိန်မှတ်တမ်း|កំណត់ត្រាម៉ោងការងារ|कार्य समय लग
Hiệu chỉnh giờ làm sau khi khóa kỳ|Corrections after period lock|Koreksi setelah periode dikunci|แก้ไขหลังปิดรอบ|Pagwawasto matapos isara|ကာလပိတ်ပြီးနောက်ပြင်ဆင်ချက်|ការកែតម្រូវក្រោយបិទវគ្គ|अवधि बन्द पछिको सच्याइ
Kiểm tra lương|Pay check|Cek gaji|ตรวจเงินเดือน|Suri ng sahod|လစာစစ်ဆေးရန်|ពិនិត្យប្រាក់ខែ|तलब जाँच
Bối cảnh việc làm|Employment context|Konteks pekerjaan|ข้อมูลการจ้างงาน|Konteksto ng trabaho|အလုပ်အကိုင်အချက်အလက်|បរិបទការងារ|रोजगार सन्दर्भ
Quyền lợi và pháp lý|Rights and law|Hak dan hukum|สิทธิและกฎหมาย|Karapatan at batas|အခွင့်အရေးနှင့်ဥပဒေ|សិទ្ធិ និងច្បាប់|अधिकार र कानून
La bàn pháp lý|Legal compass|Kompas hukum|เข็มทิศกฎหมาย|Gabay sa batas|ဥပဒေလမ်းညွှန်|ត្រីវិស័យច្បាប់|कानूनी कम्पास
Luật đổi, quyền của tôi đổi thế nào|How law changes affect me|Dampak perubahan hukum|กฎหมายเปลี่ยนมีผลอย่างไร|Epekto ng pagbabago ng batas|ဥပဒေပြောင်းလဲမှု၏သက်ရောက်ပုံ|ការផ្លាស់ប្តូរច្បាប់ប៉ះពាល់យ៉ាងណា|कानून परिवर्तनको असर
Trợ lý quyền lợi|Rights assistant|Asisten hak|ผู้ช่วยด้านสิทธิ|Katuwang sa karapatan|အခွင့်အရေးလက်ထောက်|ជំនួយការសិទ្ធិ|अधिकार सहायक
Dựng lại quyền lợi|Rebuild entitlements|Susun ulang hak|ประเมินสิทธิย้อนหลัง|Buuin muli ang benepisyo|ခံစားခွင့်ပြန်တည်ဆောက်|សង់សិទ្ធិឡើងវិញ|हक पुनर्निर्माण
Bằng chứng chủ động|Proactive evidence|Bukti proaktif|เก็บหลักฐานล่วงหน้า|Maagap na ebidensya|ကြိုတင်သက်သေ|ភស្តុតាងសកម្ម|सक्रिय प्रमाण
Hoa tiêu quyền lợi|Rights navigator|Pemandu hak|ตัวนำทางสิทธิ|Gabay sa benepisyo|အခွင့်အရေးလမ်းပြ|អ្នកនាំផ្លូវសិទ្ធិ|अधिकार मार्गदर्शक
Tài chính|Finance|Keuangan|การเงิน|Pananalapi|ငွေကြေး|ហិរញ្ញវត្ថុ|वित्त
Mô phỏng thu nhập|Income simulator|Simulasi pendapatan|จำลองรายได้|Simulasyon ng kita|ဝင်ငွေခန့်မှန်း|ក្លែងធ្វើប្រាក់ចំណូល|आय अनुमान
So sánh lời đề nghị việc làm|Compare job offers|Bandingkan tawaran kerja|เปรียบเทียบข้อเสนองาน|Paghambingin ang alok|အလုပ်ကမ်းလှမ်းချက်နှိုင်းယှဉ်|ប្រៀបធៀបការផ្តល់ការងារ|जागिर प्रस्ताव तुलना
Sổ chi phí|Expense ledger|Buku biaya|บัญชีค่าใช้จ่าย|Talaan ng gastos|ကုန်ကျစရိတ်စာရင်း|បញ្ជីចំណាយ|खर्च खाता
Nợ và gia đình|Debt and family|Utang dan keluarga|หนี้และครอบครัว|Utang at pamilya|အကြွေးနှင့်မိသားစု|បំណុល និងគ្រួសារ|ऋण र परिवार
Bằng chứng và riêng tư|Evidence and privacy|Bukti dan privasi|หลักฐานและความเป็นส่วนตัว|Ebidensya at privacy|သက်သေနှင့်ကိုယ်ရေးလုံခြုံမှု|ភស្តុតាង និងឯកជនភាព|प्रमाण र गोपनीयता
Kho bằng chứng|Evidence vault|Brankas bukti|คลังหลักฐาน|Imbakan ng ebidensya|သက်သေသိုလှောင်ရာ|ឃ្លាំងភស្តុតាង|प्रमाण भण्डार
Đính chính bằng chứng|Evidence corrections|Koreksi bukti|แก้ไขหลักฐาน|Pagwawasto ng ebidensya|သက်သေပြင်ဆင်ချက်|ការកែភស្តុតាង|प्रमाण सच्याइ
Chia sẻ gia đình|Family sharing|Berbagi keluarga|แชร์กับครอบครัว|Pagbabahagi sa pamilya|မိသားစုနှင့်မျှဝေ|ចែករំលែកជាមួយគ្រួសារ|परिवारसँग साझेदारी
Mục được chia sẻ với tôi|Shared with me|Dibagikan kepada saya|ที่แชร์กับฉัน|Ibinahagi sa akin|ကျွန်ုပ်ထံမျှဝေထားသည်|បានចែកមកខ្ញុំ|मसँग साझा गरिएको
Ra-đa lương: quyền tham gia|Wage radar: participation|Radar upah: partisipasi|เรดาร์ค่าจ้าง: การเข้าร่วม|Wage radar: paglahok|လုပ်ခရေဒါ: ပါဝင်မှု|រ៉ាដាប្រាក់ឈ្នួល៖ ការចូលរួម|ज्याला राडार: सहभागिता
Ra-đa lương: tín hiệu tập thể|Wage radar: signals|Radar upah: sinyal|เรดาร์ค่าจ้าง: สัญญาณรวม|Wage radar: mga hudyat|လုပ်ခရေဒါ: အချက်ပြ|រ៉ាដាប្រាក់ឈ្នួល៖ សញ្ញា|ज्याला राडार: सङ्केत
Bảo mật và chia sẻ|Security and sharing|Keamanan dan berbagi|ความปลอดภัยและการแชร์|Seguridad at pagbabahagi|လုံခြုံရေးနှင့်မျှဝေမှု|សុវត្ថិភាព និងការចែករំលែក|सुरक्षा र साझेदारी
Hỗ trợ|Support|Bantuan|ความช่วยเหลือ|Suporta|အကူအညီ|ជំនួយ|सहयोग
Ca hỗ trợ của tôi|My cases|Kasus saya|เคสของฉัน|Aking mga kaso|ကျွန်ုပ်၏အမှုများ|ករណីរបស់ខ្ញុំ|मेरा केसहरू
Bạn có đang an toàn không?|Are you safe?|Apakah Anda aman?|คุณปลอดภัยไหม|Ligtas ka ba?|သင်လုံခြုံပါသလား|តើអ្នកមានសុវត្ថិភាពទេ?|के तपाईं सुरक्षित हुनुहुन्छ?
Tìm kênh hỗ trợ|Find help|Cari bantuan|หาช่องทางช่วยเหลือ|Humanap ng tulong|အကူအညီရှာရန်|រកជំនួយ|सहायता खोज्नुहोस्
Thông báo|Notifications|Notifikasi|การแจ้งเตือน|Mga abiso|အသိပေးချက်|ការជូនដំណឹង|सूचनाहरू
Cài đặt tài khoản|Account settings|Pengaturan akun|ตั้งค่าบัญชี|Mga setting ng account|အကောင့်ဆက်တင်|ការកំណត់គណនី|खाता सेटिङ
Bắt đầu với MigrantGuard|Get started|Mulai|เริ่มต้นใช้งาน|Magsimula|စတင်ရန်|ចាប់ផ្តើម|सुरु गर्नुहोस्
Xử lý ca|Case handling|Penanganan kasus|จัดการเคส|Paghawak ng kaso|အမှုကိုင်တွယ်|ការដោះស្រាយករណី|केस व्यवस्थापन
Không gian hỗ trợ|Support workspace|Ruang bantuan|พื้นที่ช่วยเหลือ|Lugar ng suporta|အကူအညီလုပ်ငန်းခွင်|កន្លែងជំនួយ|सहयोग कार्यस्थल
Phân công, ưu tiên và chuyển ca|Assign and prioritise|Penugasan dan prioritas|มอบหมายและจัดลำดับ|Pagtatalaga at prayoridad|တာဝန်ခွဲဝေနှင့်ဦးစားပေး|ការចាត់តាំង និងអាទិភាព|जिम्मेवारी र प्राथमिकता
Hồ sơ kiểm chứng|Case file|Berkas bukti|แฟ้มตรวจสอบ|Talaksan ng patunay|စိစစ်ရေးဖိုင်|សំណុំរឿងផ្ទៀងផ្ទាត់|प्रमाणीकरण फाइल
Trả lời người dùng|Reply to user|Balas pengguna|ตอบผู้ใช้|Sumagot sa gumagamit|အသုံးပြုသူကိုပြန်ကြား|ឆ្លើយអ្នកប្រើ|प्रयोगकर्तालाई जवाफ
Tổ chức|Organisation|Organisasi|องค์กร|Organisasyon|အဖွဲ့အစည်း|អង្គការ|संस्था
Quản lý nhóm|Team management|Manajemen tim|จัดการทีม|Pamamahala ng grupo|အဖွဲ့စီမံ|ការគ្រប់គ្រងក្រុម|टोली व्यवस्थापन
Tổng quan quản trị|Admin overview|Ringkasan admin|ภาพรวมผู้ดูแล|Buod ng admin|စီမံခန့်ခွဲမှုအကျဉ်း|ទិដ្ឋភាពអ្នកគ្រប់គ្រង|प्रशासन सारांश
Người dùng|Users|Pengguna|ผู้ใช้|Mga gumagamit|အသုံးပြုသူများ|អ្នកប្រើ|प्रयोगकर्ता
Tri thức|Knowledge|Pengetahuan|ฐานความรู้|Kaalaman|အသိပညာ|ចំណេះដឹង|ज्ञान
Nguồn luật, quốc gia và hành lang di cư|Law sources and countries|Sumber hukum dan negara|แหล่งกฎหมายและประเทศ|Pinagmulan ng batas at bansa|ဥပဒေရင်းမြစ်နှင့်နိုင်ငံ|ប្រភពច្បាប់ និងប្រទេស|कानून स्रोत र देश
Chính sách|Policy|Kebijakan|นโยบาย|Patakaran|မူဝါဒ|គោលនយោបាយ|नीति
Bảo mật|Security|Keamanan|ความปลอดภัย|Seguridad|လုံခြုံရေး|សន្តិសុខ|सुरक्षा
Bằng chứng|Evidence|Bukti|หลักฐาน|Ebidensya|သက်သေ|ភស្តុតាង|प्रमाण
Tiện ích|Tools|Alat|เครื่องมือ|Mga kagamitan|ကိရိယာများ|ឧបករណ៍|उपकरण
Khác|Other|Lainnya|อื่น ๆ|Iba pa|အခြား|ផ្សេងៗ|अन्य
Lưu|Save|Simpan|บันทึก|I-save|သိမ်းရန်|រក្សាទុក|सुरक्षित गर्नुहोस्
Lưu thay đổi|Save changes|Simpan perubahan|บันทึกการเปลี่ยนแปลง|I-save ang pagbabago|ပြောင်းလဲမှုသိမ်းရန်|រក្សាទុកការផ្លាស់ប្តូរ|परिवर्तन सुरक्षित गर्नुहोस्
Hủy|Cancel|Batal|ยกเลิก|Kanselahin|ပယ်ဖျက်|បោះបង់|रद्द
Xác nhận|Confirm|Konfirmasi|ยืนยัน|Kumpirmahin|အတည်ပြု|បញ្ជាក់|पुष्टि
Đóng|Close|Tutup|ปิด|Isara|ပိတ်ရန်|បិទ|बन्द
Sửa|Edit|Ubah|แก้ไข|I-edit|ပြင်ရန်|កែ|सम्पादन
Xóa|Delete|Hapus|ลบ|Burahin|ဖျက်ရန်|លុប|मेटाउनुहोस्
Gỡ|Remove|Keluarkan|นำออก|Alisin|ဖယ်ရှား|ដកចេញ|हटाउनुहोस्
Duyệt|Approve|Setujui|อนุมัติ|Aprubahan|အတည်ပြုခွင့်ပြု|អនុម័ត|स्वीकृत
Gửi|Send|Kirim|ส่ง|Ipadala|ပို့ရန်|ផ្ញើ|पठाउनुहोस्
Gọi|Call|Telepon|โทร|Tumawag|ခေါ်ဆို|ហៅ|फोन
Mở|Open|Buka|เปิด|Buksan|ဖွင့်ရန်|បើក|खोल्नुहोस्
Tiếp theo|Next|Berikutnya|ถัดไป|Susunod|ရှေ့သို့|បន្ទាប់|अर्को
Thử lại|Retry|Coba lagi|ลองอีกครั้ง|Subukan muli|ထပ်ကြိုးစား|ព្យាយាមម្តងទៀត|पुन: प्रयास
Tải về|Download|Unduh|ดาวน์โหลด|I-download|ဒေါင်းလုဒ်|ទាញយក|डाउनलोड
Sao chép|Copy|Salin|คัดลอก|Kopyahin|ကူးယူ|ចម្លង|प्रतिलिपि
Thu hồi|Revoke|Cabut|เพิกถอน|Bawiin|ရုပ်သိမ်း|ដកហូត|फिर्ता
Đăng xuất|Sign out|Keluar|ออกจากระบบ|Mag-sign out|ထွက်ရန်|ចាកចេញ|साइन आउट
Thêm giờ làm|Add hours|Tambah jam kerja|เพิ่มเวลาทำงาน|Magdagdag ng oras|အလုပ်ချိန်ထည့်|បន្ថែមម៉ោង|समय थप्नुहोस्
Ghi giờ làm|Log hours|Catat jam|บันทึกเวลา|Itala ang oras|အချိန်မှတ်|កត់ម៉ោង|समय दर्ता
Thêm chi phí|Add expense|Tambah biaya|เพิ่มค่าใช้จ่าย|Magdagdag ng gastos|စရိတ်ထည့်|បន្ថែមចំណាយ|खर्च थप्नुहोस्
Thêm bằng chứng|Add evidence|Tambah bukti|เพิ่มหลักฐาน|Magdagdag ng ebidensya|သက်သေထည့်|បន្ថែមភស្តុតាង|प्रमाण थप्नुहोस्
Thêm phiếu lương|Add payslip|Tambah slip gaji|เพิ่มสลิปเงินเดือน|Magdagdag ng payslip|လစာစာရွက်ထည့်|បន្ថែមប័ណ្ណប្រាក់ខែ|तलब पर्ची थप्नुहोस्
Thêm tài liệu|Add document|Tambah dokumen|เพิ่มเอกสาร|Magdagdag ng dokumento|စာရွက်ထည့်|បន្ថែមឯកសារ|कागजात थप्नुहोस्
Ngày|Date|Tanggal|วันที่|Petsa|ရက်စွဲ|កាលបរិច្ឆេទ|मिति
Giờ vào|Start|Masuk|เวลาเข้า|Pasok|ဝင်ချိန်|ម៉ោងចូល|सुरु
Giờ ra|End|Keluar|เวลาออก|Labas|ထွက်ချိန်|ម៉ោងចេញ|अन्त्य
Tổng giờ|Total hours|Total jam|ชั่วโมงรวม|Kabuuang oras|စုစုပေါင်းနာရီ|ម៉ោងសរុប|जम्मा घण्टा
Ghi chú|Note|Catatan|หมายเหตุ|Tala|မှတ်ချက်|កំណត់ចំណាំ|टिप्पणी
Tên|Name|Nama|ชื่อ|Pangalan|အမည်|ឈ្មោះ|नाम
Loại|Type|Jenis|ประเภท|Uri|အမျိုးအစား|ប្រភេទ|प्रकार
Khoản|Item|Pos|รายการ|Aytem|အကြောင်းအရာ|មុខ|शीर्षक
Số tiền|Amount|Jumlah|จำนวนเงิน|Halaga|ပမာဏ|ចំនួនទឹកប្រាក់|रकम
Trạng thái|Status|Status|สถานะ|Katayuan|အခြေအနေ|ស្ថានភាព|स्थिति
Chủ đề|Topic|Topik|หัวข้อ|Paksa|ခေါင်းစဉ်|ប្រធានបទ|विषय
Nội dung|Content|Isi|เนื้อหา|Nilalaman|အကြောင်းအရာ|ខ្លឹមសារ|सामग्री
Thao tác|Actions|Tindakan|การทำงาน|Aksyon|လုပ်ဆောင်ချက်|សកម្មភាព|कार्य
Chưa đủ dữ liệu|Not enough data|Data belum cukup|ข้อมูลไม่พอ|Kulang ang datos|ဒေတာမလုံလောက်|ទិន្នន័យមិនគ្រប់|डाटा पुगेन
Chưa có dữ liệu.|No data yet.|Belum ada data.|ยังไม่มีข้อมูล|Wala pang datos.|ဒေတာမရှိသေး|មិនទាន់មានទិន្នន័យ|अझै डाटा छैन
Giai đoạn hiện tại|Current stage|Tahap saat ini|ระยะปัจจุบัน|Kasalukuyang yugto|လက်ရှိအဆင့်|ដំណាក់កាលបច្ចុប្បន្ន|हालको चरण
Giờ làm tháng này|Hours this month|Jam bulan ini|ชั่วโมงเดือนนี้|Oras ngayong buwan|ယခုလအလုပ်ချိန်|ម៉ោងខែនេះ|यस महिनाको घण्टा
Bằng chứng đã lưu|Saved evidence|Bukti tersimpan|หลักฐานที่บันทึก|Naka-save na ebidensya|သိမ်းထားသောသက်သေ|ភស្តុតាងបានរក្សាទុក|सुरक्षित प्रमाण
Đã ghi trong sổ|Recorded total|Total tercatat|ยอดที่บันทึก|Kabuuang naitala|မှတ်တမ်းတင်ပြီး|សរុបបានកត់|दर्ता जम्मा
Gửi về nhà|Sent home|Kirim ke rumah|ส่งกลับบ้าน|Ipinadala sa pamilya|အိမ်သို့ပို့ငွေ|ផ្ញើទៅផ្ទះ|घर पठाएको
Ngôn ngữ|Language|Bahasa|ภาษา|Wika|ဘာသာစကား|ភាសា|भाषा
Tiền tệ|Currency|Mata uang|สกุลเงิน|Pera|ငွေကြေးအမျိုးအစား|រូបិយប័ណ្ណ|मुद्रा
`;
