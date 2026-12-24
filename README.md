# Limix Plugin Hub

[Tiếng Việt](#tiếng-việt) · [English](#english)

## Tiếng Việt

[Sao chép prompt tạo plugin](PROMPT-TAO-PLUGIN.md) và điền công việc bạn muốn bot thực hiện.

Kho plugin cho Limix Bot. Mỗi tệp trong `plugins/` mô tả một quy trình bằng tiếng Anh, có tên và mô tả bằng tiếng Việt và tiếng Anh. Xem mẫu [Tổng hợp bản phát hành GitHub](plugins/github-release-brief.json).

1. Sao chép mẫu thành `plugins/<id>.json`. Dùng mã riêng cho từng plugin.
2. Khai báo các máy chủ MCP cần có trong `requiresMcp`. Limix chỉ dùng những kết nối đã được cấp cho bot trong lượt chat.
3. Khi thay đổi gói, tăng phiên bản. Đưa tệp JSON lên nhánh main. GitHub Actions tự cập nhật danh mục. Bạn cũng có thể chạy `node scripts/catalog.mjs` để kiểm tra trước.
4. Trong Limix Bot, mở **Ứng dụng → Kho Plugin → Đồng bộ**. Xem quyền, tải gói rồi bật cho bot hoặc nhóm.

## English

[Copy the plugin authoring prompt (Vietnamese)](PROMPT-TAO-PLUGIN.md) to describe a workflow and generate a package.

Each JSON package contributes a workflow in English with localized names and descriptions. Copy the [sample](plugins/github-release-brief.json) into `plugins/<id>.json`. List required preauthorized MCP servers in `requiresMcp`, bump the version on edits, then publish the package on main. GitHub Actions refreshes the catalog automatically. Run `node scripts/catalog.mjs` for local validation. In Limix Bot, open **Apps → Plugin library → Sync**, review permissions, install and enable for a bot or team. Packages contain instructions and support no executable installation hooks.
