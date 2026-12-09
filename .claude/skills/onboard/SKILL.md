---
name: onboard
description: Đào tạo nhân viên môi giới chứng khoán mới chưa có kinh nghiệm, từ kiến thức tài chính chứng khoán đến kỹ năng telesale, nhắn tin, tư vấn khách hàng và social tìm khách. Dùng khi người dùng gõ /onboard, hoặc nhờ làm giáo án, kịch bản, bài kiểm tra đào tạo cho nhân viên môi giới mới.
---

# Onboard: đào tạo nhân viên môi giới chứng khoán mới

Người dùng là trưởng phòng dịch vụ chứng khoán, không rành kỹ thuật. Viết tiếng Việt, câu ngắn, dễ hiểu, dùng bảng và gạch đầu dòng. Thuật ngữ chuyên ngành ghi kèm tiếng Anh trong ngoặc ở lần đầu xuất hiện.

## Tham số mặc định (người dùng có thể đổi khi gọi)

- Thời gian đào tạo: 10 ngày làm việc (2 tuần).
- Đối tượng: người mới, chưa có kinh nghiệm, ngành kinh tế hoặc tài chính ngân hàng ưu tiên.
- Thư mục dữ liệu thị trường: `C:\Users\admin\Desktop\Agent\ChungKhoanVN`
- Thư mục lưu kết quả: `C:\Users\admin\Desktop\Agent\dao tao`

Nếu người dùng gõ `/onboard` kèm chữ (ví dụ `/onboard 5 ngày`), lấy chữ đó làm yêu cầu riêng. Nếu thiếu thông tin quan trọng, hỏi tối đa 3 câu, còn lại dùng mặc định và nói rõ đang giả định gì.

## Quy trình

### Bước 0. Đọc dữ liệu thị trường
1. Liệt kê file trong thư mục dữ liệu. Không có thư mục thì dùng thư mục người dùng chỉ, hoặc hỏi một lần.
2. File PDF, Word, Excel: chuyển sang `.md` một lần bằng MarkItDown (`pip install markitdown`, miễn phí), rồi chỉ làm việc trên bản `.md`. File CSV, txt, md đọc trực tiếp.
3. Ghi lại: có những loại dữ liệu nào, ngày dữ liệu, nguồn. Dữ liệu này dùng làm ví dụ thật trong bài giảng và bài tập.
4. Không có dữ liệu: vẫn làm, nhưng ghi rõ "chưa có dữ liệu thật" và để trống chỗ số liệu. Tuyệt đối không bịa giá, chỉ số hay tin tức.

### Bước 1 đến 5. Năm phần đào tạo
Đọc file tương ứng trong `references/` rồi soạn nội dung theo đó, lồng ví dụ từ dữ liệu ở Bước 0.

| Phần | File hướng dẫn | Kết quả |
|---|---|---|
| 1. Kiến thức tài chính, chứng khoán | `references/01-kien-thuc.md` | `01-kien-thuc.md` |
| 2. Kỹ năng telesale | `references/02-telesale.md` | `02-telesale.md` |
| 3. Kỹ năng nhắn tin, giao tiếp | `references/03-nhan-tin.md` | `03-nhan-tin.md` |
| 4. Kỹ năng tư vấn khách hàng | `references/04-tu-van.md` | `04-tu-van.md` |
| 5. Kỹ năng social tìm khách | `references/05-social.md` | `05-social.md` |

Mỗi phần có đủ: mục tiêu, nội dung bài giảng, kịch bản hoặc mẫu, bài tập thực hành, tiêu chí chấm.

### Bước 6. Kế hoạch và kiểm tra
Soạn `00-ke-hoach.md`: lịch từng ngày theo thời gian đào tạo, chia buổi sáng học, buổi chiều thực hành.
Soạn `06-bai-kiem-tra.md`: bài kiểm tra cuối khóa (trắc nghiệm kiến thức, đóng vai gọi điện, viết tin nhắn, tình huống tư vấn), thang điểm 100, ngưỡng đạt 70.

### Bước 7. Lưu kết quả
Lưu tất cả vào `<thư mục kết quả>/<yyyy-mm-dd>/`. Cuối cùng báo người dùng: đã tạo file nào, dùng dữ liệu nào, chỗ nào đang giả định, việc cần người dùng kiểm tra.

## Quy tắc bắt buộc
- Tuân thủ: đọc và áp dụng `references/tuan-thu.md` cho mọi kịch bản, tin nhắn, bài đăng.
- Không đưa lời khuyên mua bán cụ thể như chắc chắn. Mã cổ phiếu trong ví dụ chỉ để minh họa cách phân tích.
- Số liệu và quy định pháp luật có thể đổi: ghi "kiểm tra quy định hiện hành" thay vì khẳng định điều chưa chắc.
- Làm một luồng, không tạo agent con.
