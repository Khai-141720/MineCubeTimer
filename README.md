# MineCube Timer — đồng hồ bấm giờ + trình giải Rubik kiểu Minecraft

**Một file HTML duy nhất, chạy trên iPhone 14 không cần Mac, không cần Xcode, không cần tài khoản Apple, không hết hạn sau 7 ngày.**

`MineCubeTimer.html` (~105 KB, mọi thứ nằm trong một file) gồm:

| Nhóm | Tính năng |
|---|---|
| ⏱️ Đồng hồ | Giữ 0,3s → đỏ → lục bảo → thả tay chạy → chạm dừng. Chế độ 2 ngón chống bấm nhầm. **Kéo để xoay hướng nhìn** |
| 🎲 Scramble | 20 nước đúng luật WCA, khối 3D xoay theo từng nước |
| 🧊 **Trình giải** | **Nhập 54 nhãn màu của khối thật → chọn CFOP / Roux / Petrus / ZZ / FMC**, xem từng bước, phát tự động |
| 📖 **Hướng dẫn giải** | Giải thích từng bước và từng thuật toán (Sune, T-perm, A-perm, M2 U2 M2…), bảng 7 cách giải khác, giải thử chính scramble đang có |
| 📊 Thống kê | PB, Ao5, Ao12, best-Ao, mean chuẩn WCA (DNF/+2 tính đúng), lưu bằng localStorage |
| 🏆 Gamification | Gỗ → Đá → Sắt → Vàng → Kim Cương → Netherite + 5 huy hiệu thời gian |
| 📁 Dữ liệu | **Phiên giải** (đặt tên, lưu, mở lại) + xuất/nhập **JSON và CSV** — nhập được cả file của **CubeTime** |
| 📴 Offline | Service worker: mất mạng, máy bay vẫn bấm giờ và lưu được |

---

# 1. Cài lên iPhone 14 (3 phút, không cần máy tính)

Safari chỉ cho "Thêm vào màn hình chính" với trang `https://`, nên cần đưa file lên chỗ host miễn phí — làm được ngay trên iPhone.

### Cách A — GitHub Pages (miễn phí, vĩnh viễn, khuyên dùng)

1. Đưa `MineCubeTimer.html` + `icon-180.png` sang iPhone (AirDrop / email / Zalo / Google Drive).
2. Safari → `github.com` → đăng nhập → **+** → **New repository** → tên `minecube` → **Public** → **Create**.
3. **Add file** → **Upload files** → chọn 2 file → **Commit changes**.
4. **Settings** → **Pages** → *Source*: **Deploy from a branch** → Branch **main**, thư mục **/ (root)** → **Save**.
5. Đợi ~1 phút, mở: `https://<tên-tài-khoản>.github.io/minecube/MineCubeTimer.html`
6. Safari → **Chia sẻ** → kéo xuống → **Thêm vào MH chính**.

### Cách B — Netlify Drop
`app.netlify.com/drop` trong Safari → chọn file → nhận link `https://….netlify.app/MineCubeTimer.html` → Thêm vào MH chính.

### Cách C — thử nhanh, không host
Mở file bằng app **Tệp** → chọn **Safari**. Chạy được ngay nhưng **không thêm được ra màn hình chính** và Safari có thể chặn lưu lịch sử (app sẽ tự hiện cảnh báo).

---

# 2. Cách dùng

| Thao tác | Tác dụng |
|---|---|
| **Kéo trên khối** | Xoay hướng nhìn (trục ngang + trục dọc). Kéo thì **không** bấm giờ — giữ yên mới bấm |
| Giữ 0,3 giây ở bất kỳ đâu | Đồng hồ **đỏ** (đang giữ) → **xanh lục bảo** (sẵn sàng) |
| Thả tay khi đang xanh | Bắt đầu đếm, đồng hồ **vàng**, màn hình gọn chỉ còn đồng hồ |
| Chạm khi đang đếm | Dừng, lưu lần giải, tự sinh scramble mới |
| XÁO TRỘN | Scramble 20 nước mới |
| **GIẢI KHỐI** | Mở lưới nhập màu khối thật (xem mục 3) |
| LỊCH SỬ | Xem/sửa/xoá từng lần giải, đặt tên phiên, xuất–nhập **JSON / CSV** |
| TÚI ĐỒ | Cấp bậc, huy hiệu, cài đặt âm thanh & chế độ 2 ngón |

Giữ dưới 0,3 giây rồi thả = huỷ. Lần giải ngắn hơn 0,3 giây không được lưu.

---

# 2b. Đóng app có mất dữ liệu không?

**Không mất** — trừ đúng một thứ: lần giải đang chạy dở.

| Thứ | Khi đóng app rồi mở lại | Lưu ở đâu |
|---|---|---|
| Toàn bộ lần giải, +2/DNF | ✅ còn nguyên | `localStorage` (ghi ngay sau mỗi lần giải) |
| PB, Ao5, Ao12, bộ đếm | ✅ còn nguyên | tính lại từ danh sách lần giải |
| Cấp bậc, huy hiệu đã mở | ✅ còn nguyên | `localStorage` |
| Cài đặt âm thanh, chế độ 2 ngón | ✅ còn nguyên | `localStorage` |
| **Chuỗi scramble đang hiện** | ✅ còn nguyên (không bị đổi scramble mới) | `localStorage` |
| Tên phiên, các phiên đã lưu | ✅ còn nguyên | `localStorage` |
| **Lần giải đang đếm dở** | ❌ mất — app báo *"LẦN GIẢI DỞ ĐÃ MẤT KHI THOÁT APP"* | không lưu |
| Lịch sử nếu xoá dữ liệu Safari / dùng tab riêng tư | ❌ mất | — |
| **Mất mạng / chế độ máy bay** | ✅ vẫn mở và bấm giờ bình thường (service worker) | cache của trình duyệt |

App ghi `localStorage` ngay sau mỗi thay đổi **và** mỗi lần bạn chuyển app / khoá máy (`visibilitychange`, `pagehide`), nên không có chuyện "quên lưu".

Vì sao lần giải dở không lưu được: web không được chạy nền trên iOS. Khi bạn vuốt về home, Safari bị treo; đồng hồ thực ra không còn đếm. App ghi lại mốc thời gian bằng cả `performance.now()` **và** giờ hệ thống, nên nếu chỉ chuyển app vài giây rồi quay lại, lần giải vẫn được tính đúng; còn nếu đóng hẳn thì app chủ động báo là lần giải đó bị bỏ, chứ không lưu một con số sai.

> Chỉ bản native (`MineCubeTimer/` Swift) mới giữ được đồng hồ khi app ở nền — đó là lý do duy nhất đáng kể để dùng bản native.

---

# 2c. Phiên giải, xuất và nhập dữ liệu (JSON + CSV)

Trong **LỊCH SỬ** có 4 nút ở hàng giữa:

| Nút | Việc |
|---|---|
| **JSON ↓** | Tải **toàn bộ** dữ liệu: phiên đang mở, các phiên đã lưu, cài đặt, thành tựu, scramble hiện tại |
| **JSON ↑** | Nhập lại file JSON (hỏi *thay thế* hay *gộp*) |
| **CSV ↓** | Tải bảng phẳng mọi lần giải (kể cả các phiên đã lưu) để mở bằng Excel/Sheets |
| **CSV ↑** | Nhập file CSV, gộp vào phiên đang mở |

**Phiên (session):** mỗi phiên có tên, thời điểm bắt đầu và danh sách lần giải.
- **✎ TÊN** — đặt tên phiên (ví dụ "Tối thứ Bảy", "Trước khi đổi khối").
- **LƯU PHIÊN** — cất phiên hiện tại vào kho và bắt đầu phiên trống mới.
- Trong **PHIÊN ĐÃ LƯU**: **MỞ** để nạp lại vào màn hình chính, **↓** để xuất riêng phiên đó, **✕** để xoá.

**Định dạng file**

`JSON` (bản 2): `app`, `version`, `exportedAt`, `session{name,startedAt,solves[]}`, `archive[]`, `settings`, `unlocks`, `currentScramble`. Mỗi lần giải là `{id, raw, penalty:"none"|"plusTwo"|"dnf", scramble, date}` — `raw` luôn là giây gốc, penalty để riêng, nên nhập lại không bị cộng +2 hai lần.

`CSV`:
```
date,seconds,penalty,scramble,session
2026-12-20T10:00:00.000Z,18.420,none,"R U R' U'","Tối thứ Bảy"
```
Khi nhập, app bỏ qua dòng header, dòng hỏng, và thời gian vô lý (≤0 hoặc >3600 s) thay vì làm sập app. File CSV cũ (4 cột, không có `session`) vẫn nhập được.

### Nhập từ app khác — **CubeTime** (đã thử với file thật)

Bạn không cần đổi cột hay sửa file tay: bấm **CSV ↑** hoặc **JSON ↑** rồi chọn thẳng file CubeTime xuất ra.

| File CubeTime | App tự hiểu |
|---|---|
| CSV có header `Time,Comment,Scramble,Date` | cột `Time` là **số giây** (vd `52.018287`), `Comment` có thể là `+2`, `DNF(61.20)`, `3 s left`, chứa dấu phẩy hay ngoặc kép |
| JSON có `properties.sessionData` + `sessionN: [[[penalty, ms], scramble, comment, unixTime], …]` | `ms` → giây, `unix` → ngày, mã hình phạt `0/1/2` → không phạt / +2 / DNF; nhiều `sessionN` → phiên đầu vào phiên đang mở, các phiên còn lại vào **PHIÊN ĐÃ LƯU** |

- Nhập **CSV** thì **gộp** vào phiên đang mở; nếu phiên chưa có tên, app lấy **tên file** làm tên phiên.
- Nhập **JSON** thì app hỏi *thay thế* hay *gộp* — chọn thay thế vẫn **không mất dữ liệu cũ**: phiên cũ được đẩy vào **PHIÊN ĐÃ LƯU**.
- Sau khi nhập, app sắp lại theo ngày, giữ nguyên số giây lẻ, scramble, hình phạt; PB/Ao5/Ao12 tính lại ngay. Dòng hỏng bị bỏ và có thông báo số dòng bị bỏ, không làm sập app.
- **Nhập lại cùng một file (gộp) không bị nhân đôi**: app nhận ra lần giải đã có (trùng đến từng mili-giây, hình phạt và scramble) và báo *"BỎ n LẦN ĐÃ CÓ"*.

Lưu ý iOS: file tải về nằm trong **Tệp › Downloads**. Bấm **CSV ↑ / JSON ↑** rồi chọn đúng file đó.

---

# 2d. Dùng khi KHÔNG có mạng (service worker)

App cài một **service worker** (`sw.js`) nên sau lần mở đầu tiên là dùng được offline:

| Tình huống | Kết quả |
|---|---|
| Mất 4G/wifi, chế độ máy bay | ✅ Mở app bình thường, bấm giờ, lưu lần giải, xuất JSON/CSV đều chạy |
| Lần đầu tiên mở app | Cần mạng **một lần** để tải về và lưu vào cache |
| Bạn sửa app trên GitHub | Mở app lúc có mạng là nhận bản mới ngay (trang HTML luôn ưu tiên tải từ mạng, chỉ lấy cache khi offline) |

Cơ chế: `index.html` dùng **network-first** (có mạng thì luôn là bản mới nhất), icon/manifest dùng **cache-first** (mở nhanh, cập nhật ngầm).

**Điều kiện:** phải chạy trên **https** (hoặc `localhost`) — mở bằng `file://` thì service worker bị chặn, app vẫn chạy nhưng không offline được.

Khi bạn thay icon hoặc manifest: mở `sw.js`, đổi `const VERSION = "minecube-v1"` → `"minecube-v2"` để trình duyệt xoá cache cũ. (Chỉ thay `index.html` thì **không cần** đổi.)

Test tự động: `python3 tests/offline_test.py` — dựng máy chủ thật, tắt mạng bằng tay, kiểm tra app vẫn mở + vẫn bấm giờ + dữ liệu còn nguyên.

---

# 3. Trình giải: nhập khối thật của bạn

1. Bấm **GIẢI KHỐI**.
2. Chọn màu ở hàng ô phía dưới (Trắng / Đỏ / Xanh lá / Vàng / Cam / Xanh dương).
3. Chạm vào từng ô trên lưới để tô cho giống khối bạn đang cầm.
   Lưới là hình khai triển chuẩn: **U ở trên — L F R B ở giữa — D ở dưới**.
4. Chọn **cách giải** ở hàng nút ngay trên nút giải: **CFOP** (mặc định) · **ROUX** · **PETRUS** · **ZZ** · **FMC**.
5. Bấm **GIẢI KHỐI NÀY**.
   - **CFOP**: chữ thập trắng → F2L (4 cặp) → OLL (2 bước) → PLL.
   - **Roux**: khối trái → khối phải → CMLL (4 góc) → LSE (6 cạnh, chỉ dùng M và U).
   - **Petrus**: khối 2×2×2 → 2×2×3 → định hướng cạnh (EO) → hai tầng còn lại chỉ bằng R, U → tầng cuối.
   - **ZZ**: EOLine (định hướng 12 cạnh + đường thẳng DF–DB) → cột phải (R,U) → cột trái (L,U) → tầng cuối.
   - **FMC**: chạy cả ba cách trên, lấy lời giải ngắn hơn rồi huỷ nước thừa ở chỗ nối.
   - Mỗi bước có dải nước đi; nước đang tới được tô vàng. Số bước thay đổi (4–10) tuỳ khối.
   - **▶** tiến một nước, **◀** lùi một nước, **TỰ ĐỘNG** phát liên tục, **✕** thoát.
   - Khối 3D xoay đúng từng nước để bạn làm theo trên khối thật.
5. Nút **TỪ SCRAMBLE** điền sẵn lưới theo scramble hiện tại (để thử nhanh).

**Không cần nhập đúng hướng khối.** Màu ở ô giữa mỗi mặt quyết định mặt đó là mặt nào, nên khối cầm kiểu gì cũng nhập được.

**Luôn giải từ mặt trắng, trắng úp xuống.** Nếu khối bạn nhập có tâm trắng ở mặt trên (hoặc mặt bên), app tự xoay cả khối về hướng trắng-úp-xuống rồi mới giải — nên mọi lời giải đều bắt đầu bằng chữ thập trắng ở mặt dưới và khối 3D vẽ ra đúng màu bạn đã nhập (trắng vẫn là trắng, không bị đổi sang màu khác).

**Kéo để xoay khối 360°** — kéo ngang và kéo dọc đều xoay được trọn vòng, không bị chặn ở 77° như bản trước.

Nếu lưới không thể là khối thật, app báo rõ: *"Cạnh bị lật"*, *"Góc bị xoắn"*, *"Hoán vị lẻ"*, *"Mỗi màu phải có đúng 9 ô"*…

### Thuật toán — **CFOP** (không còn kiểu từng tầng)

| Bước | Nội dung | Trung bình |
|---|---|---|
| **Chữ thập trắng** | Bảng BFS 190 080 trạng thái → tối ưu tuyệt đối | 5,7 nước |
| **F2L** (4 cặp) | Ghép **viên góc + viên cạnh** của một ô cùng lúc rồi mới chèn | ~48 nước |
| **OLL 2 look** | Làm chữ thập vàng (2 thuật toán) → xoay 4 góc vàng lên (Sune/Antisune/H/Pi…) | ~17 nước |
| **PLL 2 look** | Hoán vị góc rồi hoán vị cạnh (Aa/Ab, Ua/Ub, T, F…) | ~18 nước |
| **Tổng** | | **~90 nước** (bản từng tầng cũ: 119) |

Cách tìm F2L: hai bảng tra dựng sẵn bằng BFS ngay trong máy (36 ms + 24 ms, chỉ dựng một lần):

- **Bảng `<R,U>`** — 56 700 trạng thái. Chỉ dùng U và R nên **không bao giờ phá ô đã giải** (bảo toàn luôn cả cạnh chữ thập trong lớp R và ô BR). Đây là đường đi chính.
- **Bảng `<U,R,F>`** — 331 776 trạng thái, thêm F để xử lý **cạnh bị lật** (U và R không bao giờ lật cạnh, nên thiếu F là bó tay). Vì F có thể chạm ô FL/BR, thuật toán lấy từ bảng này được **kiểm tra lại trên khối thật** trước khi dùng; nếu nó phá ô khác thì vòng lặp tự làm lại ô đó — nên đôi khi bạn sẽ thấy bước "F2L ô 3" xuất hiện hai lần. Đó là làm lại cho đúng, không phải lỗi.

Khối 3D trong lời giải vẫn bám đúng từng nước: ▶/◀/TỰ ĐỘNG và nút áp toàn bộ đều chạy trên máy trạng thái thật.

### Thuật toán — **Roux**

Roux không làm theo tầng. Nó dựng **hai khối 1×2×3** ở hai bên, rồi giải phần còn lại — và phần còn lại rất gọn vì chỉ dùng **M** (lát giữa) và **U**.

| Bước | Nội dung | Trung bình |
|---|---|---|
| **FB — khối trái** | Cạnh DL + 2 góc dưới-trái + cạnh FL, BL. Tìm bằng BFS trên **từng mảnh một** (quỹ đạo nhỏ: 24 → 576 trạng thái) | ~9 nước |
| **SB — khối phải** | Khối đối xứng, chỉ dùng **R, U, M** nên khối trái không bao giờ bị phá. Cặp cuối tìm **hai chiều** (4+5 → 7+8 nước) | ~15 nước |
| **CMLL — 4 góc cuối** | Sune / Anti-sune để định hướng + A-perm để hoán vị (cả hai đều giữ nguyên hai khối) | ~15 nước |
| **LSE — 6 cạnh cuối** | Chỉ **M** và **U**, tra bảng 184 320 trạng thái dựng một lần | ~16 nước |
| **Tổng** | | **~57 nước** (CFOP cùng app: ~90) |

Vì sao ít nước hơn: **M** xoay 4 cạnh cùng lúc, còn CFOP chỉ xoay được 2 mảnh mỗi lần. Roux đổi lại khó hơn ở chỗ phải tự dựng khối, không có công thức cố định.

Một chi tiết dễ sai: **số nước M trong cả lời giải phải là bội của 4**, nếu không thì 4 viên tâm bị xoay chỗ khác và khối vẽ ra trông "đã giải mà vẫn sai". App theo dõi số này suốt quá trình giải và test kiểm tra 100% lời giải.

### Thuật toán — **Petrus**

Dựng khối thay vì làm theo tầng, rồi **định hướng cạnh trước** để phần còn lại chỉ cần R và U.

| Bước | Nội dung | Trung bình |
|---|---|---|
| **Khối 2×2×2** | Quanh góc DBL: 1 góc + 3 cạnh (DB, DL, BL). Tìm 2 chiều, mọi mặt | ~6 nước |
| **Khối 2×2×3** | Thêm góc DLF + cạnh DF, FL — vẫn dựng tự do | ~6 nước |
| **Định hướng cạnh (EO)** | Lật các cạnh còn lại cho đúng hướng **mà khối vẫn nguyên**. Khóa tìm kiếm = vị trí khối + véc-tơ hướng 12 cạnh | ~5 nước |
| **Hai tầng đầu** | Cột 1×2×3 còn lại, **chỉ R và U** (cạnh đã đúng hướng nên R, U không lật lại) | ~15 nước |
| **Tầng cuối** | Cạnh đã đúng hướng → chỉ cần OLL góc + PLL | ~26 nước |
| **Tổng** | | **~61 nước** (CFOP cùng app: ~90) |

### Thuật toán — **ZZ**

Bước đặc trưng: **lật cả 12 cạnh ngay từ đầu**, nên toàn bộ phần sau không bao giờ cần F, B hay xoay khối.

| Bước | Nội dung | Trung bình |
|---|---|---|
| **EOLine — EO** | BFS trên **4096 trạng thái hướng** (thực tế chỉ 2048 vì số cạnh lật luôn chẵn) → đường ngắn nhất, ≤ 8 nước | ~4,5 nước |
| **EOLine — đường thẳng** | Đưa DF và DB về chỗ, chỉ dùng U, D, R, L và F2, B2 (những nước không phá định hướng) | ~4 nước |
| **Cột phải 1×2×3** | **R, U** (hiếm khi phải mượn thêm L khi mảnh kẹt trong lát trái — app ghi rõ trong tên bước) | ~14 nước |
| **Cột trái 1×2×3** | **L, U** — cột phải vừa xong không bị chạm tới | ~14 nước |
| **Tầng cuối** | Cạnh đã đúng hướng → không cần "chữ thập vàng", chỉ OLL góc + PLL | ~26 nước |
| **Tổng** | | **~66 nước** (CFOP cùng app: ~90) |

### So sánh 4 cách giải (số nước thật, app tự đo trên 120 khối ngẫu nhiên)

| Cách | Trung bình | Dài nhất | Thời gian tính |
|---|---|---|---|
| **FMC** (chạy 3 cách, lấy ngắn nhất) | **54,1** | 70 | ~0,3 s |
| **Roux** | **57,0** | 82 | ~36 ms |
| **Petrus** | **60,8** | 76 | ~0,22 s |
| **ZZ** | **66,1** | 81 | ~58 ms |
| **CFOP** | **89,4** | 147 | ~33 ms |

### Thuật toán — **FMC**

FMC = *Fewest Moves Challenge*: ít nước nhất có thể. App chạy **CFOP, Roux và Petrus** trên cùng khối, giữ lời giải ngắn hơn, rồi quét lại các **chỗ nối giữa hai bước** để huỷ nước triệt tiêu (ví dụ bước trước kết thúc bằng `R`, bước sau mở đầu bằng `R'` → cả hai biến mất). Trung bình **~54 nước**, và không bao giờ dài hơn cách tốt nhất trong ba cách.

# 4. Những gì đã kiểm chứng thật (không phải "chắc là được")

## Bộ test logic — `node tests/run_tests.js`
Test chạy trên **đúng đoạn mã nằm trong app** (tự tách `<script>` ra), 17 nhóm (146 mục):

```
— 1. Sinh scramble 3×3 theo luật WCA          ✓ 20.000 scramble hợp lệ, 6 mặt phân bố đều
— 2. Định dạng thời gian kiểu WCA             ✓ 12.349 → 12.34, 125.4 → 2:05.40
— 3. Hình phạt +2 / DNF                       ✓ 7 mục
— 4. Ao3 / Ao5 / Ao12 chuẩn WCA               ✓ 10 mục, kể cả 1 DNF bị bỏ và 2 DNF → DNF
— 5. Kỷ lục và trung bình cả phiên            ✓ 7 mục
— 6. Mốc mở khoá                              ✓ 7 mục
— 7. Hình học khối 3D                         ✓ (R U R' U')⁶ = khối giải, mỗi màu luôn 9 nhãn
— 8. Bộ vẽ 3D khớp tuyệt đối với solver       ✓ 300 chuỗi × 40 nước, 0 sai; chiều 6 mặt đúng chuẩn
— 9. Nhập 54 nhãn màu → khối                  ✓ 300 lần round-trip khớp tuyệt đối; bắt được khối không thật
— 10. Bố cục lưới nhập khối (12×9)            ✓ 54 ô, không lặp, đúng vị trí U/L-F-R-B/D
— 11. Trình giải trên khối bất kỳ              ✓ 3000/3000 giải thành công, TB 89,7 nước (CFOP)
                                            ✓ 100% bắt đầu bằng chữ thập; ≥99% có bước F2L, ≥98% có PLL
                                              (bước rỗng bị bỏ khi khối vốn đã xong phần đó — vẫn đúng CFOP)
— 12. Nước M (lát giữa)                       ✓ M⁴ = không đổi, lật đúng 4 cạnh, khớp mô hình hình học
— 13. Roux                                    ✓ 150/150 giải thành công, TB 57,0 nước (dài nhất 75)
                                            ✓ đủ FB + SB + CMLL + LSE; số nước M luôn ⋮ 4
— 14. FMC                                     ✓ 40/40, không bao giờ dài hơn cách tốt nhất, có huỷ nước
— 15. Trắng úp xuống                          ✓ 24 hướng xoay; 120 scramble: giải xong mặt trắng ở dưới
— 16. Nhập dữ liệu từ app khác (CubeTime)      ✓ 24 mục: CSV CubeTime (giây lẻ, +2, DNF(61.20), comment
                                              có dấu phẩy, ngày +0000), JSON CubeTime (ms→giây, unix→ngày,
                                              mã hình phạt 0/1/2, nhiều phiên), file của chính app vẫn
                                              đọc được, nhập lại cùng file không nhân đôi dữ liệu
— 17. Petrus và ZZ                            ✓ 150/150 Petrus (TB 60,2 nước) và 150/150 ZZ (TB 66,1):
                                              đúng thứ tự bước, xong EO thì khối nguyên vẹn và 12 cạnh
                                              đúng hướng, bước F2L chỉ dùng R,U (Petrus) / L,U (ZZ),
                                              sau EOLine không có F hay B; FMC 40/40 và luôn ≤ cách tốt nhất
```

## Bộ test offline — `python3 tests/offline_test.py`
Dựng máy chủ HTTP thật trong tiến trình, đăng ký service worker, **tắt mạng bằng `context.set_offline(True)`** rồi tải lại trang: app vẫn mở từ cache, scramble còn, bấm giờ được, lưu lần giải được, bật mạng lại thì dữ liệu nguyên vẹn — 13 mục, không lỗi JS.

## Bộ test giao diện — `python3 tests/ui_test.py`
Chạy trong **Chromium thật**, khung 390×844 DPR 3 (đúng iPhone 14), cảm ứng + chụp màn hình, 17 nhóm ~180 mục: giữ/thả/chạm, màu đồng hồ, ẩn hiện đúng, nhập khối, tô màu, giải, ▶ ◀ TỰ ĐỘNG, khối 3D khớp máy trạng thái sau mỗi nước, **xuất–nhập JSON và CSV (cả nhánh gộp và thay thế), lưu/mở/xoá phiên, scramble khôi phục y nguyên sau khi tải lại, cảnh báo lần giải dở bị mất, file JSON hỏng không làm sập app**, và **xoay khối 360° không bị chặn**, **bảng HƯỚNG DẪN (7 cách giải, từ điển thuật toán, giải thử scramble)**, **chọn cách giải và giải đúng cách đã chọn (kể cả nước M trong lời giải)**, **5 tab cách giải vẫn vừa màn hình 390px không bị cắt chữ**, **Petrus và ZZ: giải ra lời giải đúng bước, ghi nhớ cách giải, xem từng nước**, **FMC so sánh cả 3 cách**, **nhập thẳng file CSV và JSON của CubeTime qua chọn tệp thật** (6 lần giải vào đủ, PB đúng, phiên cũ không mất, nhập lại cùng file không bị nhân đôi), và **không có lỗi JS nào**.

### Bốn lỗi thật đã tìm ra và sửa trong bản này

1. **Mảng nhãn dán lơ lửng dưới khối** (đúng như ảnh bạn gửi): canvas có kích thước bitmap lệch với khung CSS sau khi text scramble xuống 2 dòng, nên `clearRect` không xoá hết vùng đệm → phần đáy cũ bị kéo giãn thành mảng lạ. Sửa: đồng bộ kích thước **mỗi frame** + `ResizeObserver`, và xoá theo đúng kích thước bitmap với transform gốc.
2. **Khối 3D xoay sai chiều ở ba mặt D, L, B.** Bộ vẽ dùng cùng một chiều quay cho cả 6 mặt, nhưng D/L/B nằm ở phía âm của trục nên chiều kim đồng hồ phải ngược lại. Hậu quả: khối vẽ ra **không khớp chuỗi scramble** (bạn làm theo scramble trên khối thật sẽ ra khác). Đã sửa và thêm test đối chiếu từng mặt với bảng nước đi chuẩn — giờ khối vẽ khớp 100% (test số 8).
3. **Rò rỉ promise** khi thoát chế độ giải lúc một nước đang quay. Đã thêm `cancelPendingTurn()`.
4. **Không xoay được hướng nhìn, và kéo là bị bấm giờ** (bạn báo: "không thể xoay hướng nhìn"). Thật ra bản trước **chưa hề có** thao tác xoay — khối chỉ tự xoay chậm, còn mọi cú chạm đều vào đồng hồ, nên kéo tay là vô tình kích hoạt. Đã thêm: kéo > 10 px = xoay khối (và **huỷ** giữ đồng hồ), giữ yên = bấm giờ; xoay được cả khi bật "giữ 2 ngón" lẫn khi đang xem lời giải.

5. **Không nhập được file của CubeTime** (bạn báo: "nhập 2 file này đều không được"). Bộ nhập cũ chỉ hiểu đúng định dạng app tự xuất (`date,seconds,penalty,scramble`), nên với file CubeTime — CSV có cột `Time` là giây, JSON có `properties`/`sessionN` — nó đọc cột sai và loại **toàn bộ** dòng, rồi báo "FILE CSV KHÔNG HỢP LỆ". Đã viết lại bộ nhập: tự nhận diện định dạng theo header và theo khoá `sessionN`, tách CSV có ngoặc kép đúng chuẩn, hiểu `+2`/`DNF(...)`/comment tiếng Anh, đổi mili-giây và unix-time. File thật của bạn (57 lần giải, 42.06–99.12 s, ngày 2026-11-30…2026-12-14) nhập vào đủ 57/57 ở **cả hai** file — đã thử bằng trình duyệt thật, chọn file qua hộp thoại chọn tệp, không lỗi JS nào. Kèm theo: mỗi lần giải nhập vào có mã riêng (không đụng với lần nhập trước) và nhập lại cùng file thì không nhân đôi dữ liệu.

---

# 5. Giới hạn thật trên iPhone (nói trước cho rõ)

| Giới hạn | Vì sao | Lách được? |
|---|---|---|
| **Không rung** | iOS Safari không cho web gọi API rung | Không — đây là lý do duy nhất đáng kể để dùng bản native |
| Phải host qua https | Safari chặn localStorage + "Add to Home Screen" với `file://` | Dùng cách A/B ở mục 1 |
| Đồng hồ không chạy khi thoát app (lần giải dở bị bỏ, có cảnh báo) | Giới hạn của web, iOS không cho chạy nền | Chỉ bản native làm được |
| Lời giải CFOP ~90 nước | Bản 2-look; đôi khi phải làm lại một ô F2L nên dài hơn CFOP chuẩn (~60) | Chọn **Roux** (~57) hoặc **FMC** (~56) — nhanh hơn hẳn |
| Lần đầu giải bằng Roux/FMC chậm hơn | Bảng LSE 184 320 trạng thái dựng một lần (~0,2 s trên máy tính, lâu hơn trên điện thoại) | App dựng sẵn lúc rảnh sau khi mở, nên bình thường bạn không thấy chờ |
| FMC của app không phải FMC thi đấu | FMC thật cho 60 phút và cho phép tìm chèn commutator bằng tay; app chỉ so hai cách rồi huỷ nước | Muốn ít hơn nữa phải làm bằng tay — phần hướng dẫn có giải thích |

---

# 6. Bản native Swift (`MineCubeTimer/`)

Giữ lại cho khi bạn có Mac. Hiện trạng **thật**:

| Phần | Trạng thái |
|---|---|
| `Models/Solve.swift`, `Stats.swift`, `CubeScrambler.swift`, `SolveStore.swift`, `Achievement.swift` | ✅ Xong, test 8 nhóm pass |
| `ViewModels/TimerViewModel.swift` | ✅ Xong, biên dịch sạch |
| `Views/*`, `Assets.xcassets`, `.xcodeproj` | ❌ Chưa viết |

Cài bằng: mượn máy Mac 10 phút (Apple ID miễn phí → hết hạn 7 ngày), hoặc build trên GitHub Actions rồi ký bằng Sideloadly/AltStore trên Windows.

Những lỗi trong bản nháp Swift bạn đưa và cách mình sửa: luật chống lặp trục sai, Ao5 không xử lý DNF, không giữ thời gian sau khi dừng, cử chỉ chạm nuốt cú bấm nút, +2/DNF chỉ là String, bấm nhầm 0,05s vẫn lưu, `Timer` 10 ms gây sai số tích luỹ.

---

# 7. Thư mục

```
MineCubeTimer/
├── MineCubeTimer.html          ← APP CHÍNH (mở bằng Safari, hoặc host lên https)
├── manifest.webmanifest        ← khai báo PWA (tên, màu, icon) — để cùng thư mục
├── sw.js                       ← service worker: cache để dùng offline (để cùng thư mục)
├── icon-1024.png               ← icon gốc (App Store / màn hình lớn)
├── icon-512.png                ← PWA / Android
├── icon-192.png                ← PWA
├── icon-180.png                ← icon màn hình chính iPhone (apple-touch-icon)
├── icon-master.png             ← file gốc 2048×2048 (đã lấp 4 góc bo tròn thành vuông)
├── README.md                   ← file này (chỉ có bản .md, không tạo thêm bản .html)
├── screenshot-iphone.png       ← màn hình chính
├── screenshot-running.png      ← lúc đang đếm
├── screenshot-nhap-khoi.png    ← nhập 54 nhãn màu
├── screenshot-solve.png        ← chế độ giải
├── screenshot-solve-2.png      ← đang ở bước 2/6
├── screenshot-history.png      ← lịch sử sau khi nhập 6 lần giải từ file CSV của CubeTime
├── screenshot-import.png       ← nhập file JSON CubeTime: phiên cũ vào PHIÊN ĐÃ LƯU, không mất dữ liệu
├── screenshot-bag.png          ← túi đồ
├── screenshot-guide.png        ← hướng dẫn giải + lời giải Roux có giải thích
├── screenshot-guide-top.png    ← đầu bảng hướng dẫn (chọn cách giải)
├── screenshot-roux.png         ← đang giải bằng Roux (có nước M)
├── screenshot-zz.png           ← hướng dẫn ZZ: 5 tab cách giải + lời giải EOLine từng bước
├── screenshot-methods.png      ← bảng nhập khối với 5 cách giải (CFOP/ROUX/PETRUS/ZZ/FMC)
├── tests/
│   ├── run_tests.js            ← test logic: `node tests/run_tests.js`
│   ├── ui_test.py              ← test giao diện: `python3 tests/ui_test.py`
│   ├── offline_test.py         ← test offline: `python3 tests/offline_test.py`
│   └── timer_tests.swift       ← test logic bản native
└── MineCubeTimer/              ← bản native Swift (dừng ở phần logic)
```

## Ghi chú bản quyền

Sản phẩm độc lập, không liên quan và không dùng tài sản nào của Mojang/Microsoft (Minecraft) hay Spin Master (Rubik's). Toàn bộ mã, đồ hoạ pixel và icon trong thư mục này do mình viết/vẽ mới.
