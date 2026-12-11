# Bài thực hành Buổi 10 – Smoke test Swag Labs

Em chọn Playwright với TypeScript. Bộ kiểm thử tách thao tác theo Page Object gồm `LoginPage`, `InventoryPage`, `CartPage` và `CheckoutPage`; locator ưu tiên thuộc tính `data-test`, không dùng chờ cố định.

## Chạy bài

```powershell
npm ci
npx playwright install chromium firefox webkit
npm test
npm run test:problem
npm run report
```

Tài khoản và mật khẩu mẫu của Swag Labs được đọc qua `TEST_USER` và `SWAG_LABS_PASSWORD`; mặc định là `standard_user` và mật khẩu công khai dành cho trang demo, không dùng cho hệ thống thật. Để chạy cùng bộ tám ca bằng tài khoản `problem_user`, trong PowerShell chạy `$env:TEST_USER='problem_user'; npm test`. Workflow GitHub Actions chạy ba trình duyệt với `standard_user` và lưu báo cáo HTML/trace thành artifact.

## Tài khoản `problem_user`

Ca thăm dò riêng nằm trong `problem-user.spec.ts`. Nếu hành vi không giống tài khoản chuẩn, kết quả fail/trace được lưu để ghi nhận lỗi thực tế thay vì coi khác biệt đó là pass.
