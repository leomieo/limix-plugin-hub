# Prompt tạo plugin cho Limix Bot

Thay nội dung trong dấu ngoặc vuông rồi sao chép toàn bộ khối bên dưới cho Trợ lý Limix, Codex hoặc trợ lý lập trình bạn dùng. Bạn có thể mô tả yêu cầu bằng tiếng Việt.

```text
Hãy tạo một plugin cho Limix Bot và chuẩn bị gói để đưa vào kho leomieo/limix-plugin-hub.

Yêu cầu của tôi
- Công việc của bot: [bot cần làm gì, cho ai]
- Ví dụ đầu vào: [một yêu cầu thực tế hoặc dữ liệu mẫu]
- Đầu ra mong muốn: [một ví dụ hoặc tiêu chí đánh giá]
- Nguồn tham khảo nếu có: [URL hoặc tên dự án]
- Máy chủ MCP đã có nếu cần: [tên máy chủ, hoặc để trống]
- Cách bàn giao: [xuất JSON / sửa trong bản sao của kho / mở PR]

1. Đọc README.md, scripts/catalog.mjs và các gói liên quan trong plugins/ của kho. Nếu đã có plugin làm đúng việc này, đề xuất dùng lại. Nếu yêu cầu là cập nhật gói hiện có, giữ id và tăng version. Nếu đang chuyển một plugin từ dự án khác, đối chiếu chức năng, giấy phép và các kết nối cần thiết. Nêu rõ phần nào cần một công cụ bên ngoài mới hoạt động.

2. Tạo plugins/<id>.json ở định dạng UTF-8, tối đa 65.536 byte. Chỉ dùng sáu trường sau:
   - id: tối đa 64 ký tự, chữ thường ASCII và số, các từ nối bằng dấu gạch ngang, trùng tên tệp.
   - version: dạng X.Y.Z, bắt đầu bằng 1.0.0 cho gói mới.
   - name: đối tượng có en và vi, mỗi tên tối đa 96 ký tự.
   - description: đối tượng có en và vi, mỗi mô tả tối đa 600 ký tự. Mô tả việc người dùng làm được.
   - requiresMcp: mảng tên chính xác của các máy chủ MCP bắt buộc. Dùng [] nếu chỉ cần nội dung hội thoại. Nếu một kết nối là bắt buộc nhưng chưa biết tên đã cấu hình trong Limix, hãy hỏi tên trước khi hoàn tất gói.
   - instructions: chuỗi bằng tiếng Anh, tối đa 8.000 ký tự, mô tả khi nào dùng plugin, đầu vào cần có, cách làm, cách xử lý khi thiếu dữ liệu và dạng kết quả. Bot trả lời theo ngôn ngữ của người dùng. Dùng tiếng Việt tự nhiên cho phần hiển thị vi.

3. Chỉ yêu cầu công cụ cần cho công việc. requiresMcp khai báo phụ thuộc vào kết nối bot đã được cấp. Gói JSON không tự cài chương trình hay cấp quyền. Giữ khóa API, token, cookie và dữ liệu khách hàng bên ngoài gói. Khi một thao tác ghi cần sự đồng ý, mô tả rõ bước duyệt trước khi thực hiện. Chỉ báo thành công khi có kết quả từ công cụ.

4. Nếu có bản sao của kho, chạy node scripts/catalog.mjs từ thư mục gốc. Kiểm tra catalog.json có đúng id, version, requiresMcp và SHA-256 của gói. Đề xuất hai ca thử bằng hội thoại: một ca có đủ đầu vào, một ca thiếu dữ liệu hoặc thiếu kết nối. Phân biệt kết quả đã chạy với ví dụ dự kiến. Nếu chỉ có khung chat, trả về nguyên văn JSON hợp lệ và tên tệp để tôi lưu trực tiếp.

5. Bàn giao theo lựa chọn của tôi. Nếu tôi chọn mở PR, đưa gói và danh mục đã tạo vào PR kèm mô tả quyền và kết quả kiểm tra. Chỉ xuất bản khi tôi yêu cầu. Nêu cách dùng sau khi gói có trên main: Ứng dụng → Kho Plugin → Đồng bộ kho → Tải về → chọn bot hoặc nhóm → Bật.
```

Ví dụ điền yêu cầu:

> Tạo plugin bàn giao ca chăm sóc khách hàng. Đầu vào là ghi chú trong ca. Đầu ra gồm việc đã xử lý, việc còn mở, người phụ trách và hạn phản hồi. Nếu ghi chú thiếu người phụ trách thì ghi “Chưa phân công”. Chỉ dùng nội dung hội thoại. Xuất JSON để tôi xem trước.
