# Antigravity Academy Hub - Hệ thống Quản trị Đào tạo Nội bộ

Hệ thống ứng dụng Web nội bộ chuyên dụng dành cho nhân viên quản lý học viên, khóa học, ghi danh đăng ký lớp học và theo dõi tổng quan chỉ số sĩ số thời gian thực. Ứng dụng hoạt động hoàn toàn ở phía Client, tối ưu hóa tốc độ tải trang và phản hồi tức thì.

---

## 📌 Tóm tắt Dự án & Tính năng nổi bật

### 1. Tổng quan số liệu (Dashboard)
- Thống kê các chỉ số quan trọng: Tổng số học viên, số khóa học đang mở tuyển sinh, tổng lượt ghi danh và tỷ lệ lấp đầy hệ thống (%).
- Biểu đồ tròn (Progress ring) biểu diễn tỷ lệ lấp đầy trực quan, tự động chuyển đổi màu sắc linh hoạt để cảnh báo quá tải (Xanh: An toàn | Cam: Sắp đầy | Đỏ: Quá tải).
- Hiển thị danh sách các khóa học sắp đầy chỗ (lấp đầy trên 80% hoặc còn trống <= 1 chỗ) và nhật ký 5 lượt ghi danh mới nhất.

### 2. Quản lý Học viên (Students CRUD)
- Cung cấp danh sách học viên dạng bảng có **phân trang nâng cao** và **bộ lọc tìm kiếm tức thì (Instant Search)** theo Họ tên, SĐT hoặc Email mà không cần nhấn nút tìm kiếm.
- Form Drawer/Modal thêm mới và chỉnh sửa hồ sơ tích hợp bộ xác thực (Validation) nghiệp vụ chặt chẽ:
  - Tên học viên: Chỉ chứa chữ cái tiếng Việt và khoảng trắng (độ dài 2-50 ký tự).
  - Số điện thoại: Ràng buộc định dạng SĐT Việt Nam (10 chữ số) và **bắt buộc duy nhất** trên hệ thống.
  - Email: Định dạng email tiêu chuẩn và **bắt buộc duy nhất** trên hệ thống.
  - Ngày sinh: Tính tuổi tự động và kiểm tra ràng buộc độ tuổi **từ 15 tuổi trở lên**.
  - Địa chỉ thường trú: Phải chi tiết (tối thiểu 10 ký tự) để đảm bảo thông tin liên lạc.

### 3. Quản lý Khóa học (Courses CRUD)
- Phân loại rõ ràng trạng thái khóa học: "Đang mở tuyển (Open)" và "Đóng tuyển sinh (Closed)".
- Cấu hình giới hạn sĩ số lớp học (min 1, max 100 học viên) và tự động tính toán sĩ số thực tế cùng số chỗ trống còn lại.
- Badge trạng thái thông minh tự động thay đổi dựa trên sĩ số: `Đang mở` (Xanh lá) | `Đã đầy chỗ` (Cam) | `Đã đóng tuyển` (Xám).
- Cột Mã khóa học và Tên khóa học được thiết kế tỷ lệ cân đối đối xứng (Col span 12) trên biểu mẫu.

### 4. Đăng ký & Hủy đăng ký Lớp học (Registrations)
- Biểu mẫu ghi danh nhanh cho phép chọn học viên và khóa học (qua ô tìm kiếm Select thông minh hỗ trợ gõ tên hoặc SĐT/Mã lớp để chọn nhanh).
- Tự động loại bỏ hoàn toàn các khóa học đã đóng tuyển sinh khỏi danh sách lựa chọn.
- Áp dụng các quy tắc xác thực kép để ngăn chặn đăng ký không hợp lệ:
  - Chặn đăng ký trùng (Học viên đã có tên trong lớp học đó).
  - Chặn đăng ký khi khóa học đã đạt giới hạn sĩ số tối đa.
- Bảng danh sách ghi danh có thanh tìm kiếm nhanh, nút Hủy đăng ký (Unenroll) giải phóng sĩ số lớp lập tức.

---

## ⚡ Các quy tắc Nghiệp vụ nhất quán dữ liệu

- **Xóa liên đới (Cascade Delete)**: Khi một Học viên hoặc một Khóa học bị xóa khỏi hệ thống, Zustand store sẽ thực hiện thao tác xóa đồng bộ các bản ghi Đăng ký liên quan. Điều này ngăn ngừa hoàn toàn tình trạng **dữ liệu mồ côi (orphaned data)** hoặc số liệu sĩ số bị lệch lệch giữa các màn hình.
- **Persistence State**: Toàn bộ dữ liệu được lưu trữ tự động trong `localStorage` giúp lưu lại trạng thái hoạt động của nhân viên ngay cả khi tải lại trang trình duyệt.
- **Tính năng Reset dữ liệu mẫu**: Tích hợp nút **"Reset Dữ liệu Mẫu"** trên Header giúp nhanh chóng khôi phục lại dữ liệu thử nghiệm ban đầu (5 học viên, 4 khóa học, 6 bản ghi đăng ký mẫu) để tiện đánh giá tính năng.

---

## 📁 Cấu trúc Thư mục Dự án

Mã nguồn được tổ chức chặt chẽ theo mô hình phân lớp tính năng (Feature Layered):

```text
src/
├── commons/            # Kiểu dữ liệu và theme dùng chung
│   ├── types.ts        # Định nghĩa các TypeScript Interface tường minh
│   └── theme.ts        # Cấu hình Design Tokens tùy biến cho Ant Design v5
├── store/              # Tầng quản lý trạng thái (Zustand Store)
│   └── useAppStore.ts  # Zustand store thực thi cập nhật nguyên tử & chứa Seed data
├── utils/              # Hàm hỗ trợ định dạng và validator nghiệp vụ
│   ├── validators.ts   # Bộ kiểm tra định dạng và logic nghiệp vụ (email, phone, age, name)
│   └── helpers.ts      # Hàm helper định dạng ngày tháng và tính tỷ lệ % lấp đầy
├── hooks/              # Tầng đóng gói logic nghiệp vụ (Custom Hooks)
│   ├── useStudents.ts  # Logic CRUD & tìm kiếm tức thì học viên
│   ├── useCourses.ts   # Logic sĩ số thực tế, chỗ trống và lấp đầy khóa học
│   └── useRegistrations.ts # Logic liên kết thông tin & tìm kiếm lượt đăng ký
├── layouts/            # Cấu trúc layout tổng thể
│   └── MainLayout.tsx  # Sidebar tối, Header chứa đồng hồ thời gian thực và nút Reset
├── features/           # Các phân hệ chức năng (Features)
│   ├── dashboard/      # Màn hình Tổng quan số liệu (Dashboard)
│   ├── students/       # Phân hệ Học viên
│   │   └── components/ # Bảng danh sách, FormModal, DetailsModal của học viên
│   ├── courses/        # Phân hệ Khóa học
│   │   └── components/ # Bảng danh sách và FormModal của khóa học
│   └── registrations/  # Phân hệ Đăng ký ghi danh
│       └── components/ # Form đăng ký nhanh và Bảng danh sách lượt ghi danh
├── App.tsx             # File gốc, cấu hình ConfigProvider đa ngôn ngữ Tiếng Việt (viVN)
├── index.css           # CSS toàn cục, Google Font Inter, các hiệu ứng hover, scrollbar
└── main.tsx            # Điểm đầu vào (Entry point) của ứng dụng React
```

---

## 🛠️ Hướng dẫn Cài đặt & Chạy ứng dụng

Đảm bảo máy tính của bạn đã cài đặt **Node.js** (Khuyến nghị phiên bản LTS từ v18 trở lên).

### Bước 1: Di chuyển vào thư mục dự án và cài đặt dependencies
```bash
npm install
```

### Bước 2: Chạy Server phát triển ở môi trường Local
```bash
npm run dev
```
Sau khi khởi chạy thành công, truy cập liên kết sau trên trình duyệt để kiểm tra:
👉 **[http://localhost:5173/](http://localhost:5173/)**

### Bước 3: Kiểm tra tính đúng đắn của Kiểu dữ liệu (TypeScript)
```bash
npx tsc --noEmit
```
*Lệnh này sẽ biên dịch kiểm tra kiểu dữ liệu tĩnh mà không xuất file. Dự án đã được tối ưu hóa đạt **0 lỗi TypeScript**.*

### Bước 4: Đóng gói ứng dụng cho môi trường Production
```bash
npm run build
```
*Gói sản phẩm phân phối siêu nhẹ sẽ được tạo ra bên trong thư mục `dist/`. Mã ứng dụng chính (`index.js`) chỉ nặng **37.8 kB** nhờ cơ chế tối ưu phân tách vendor.*

---

## 💻 Công nghệ Sử dụng
- **Core**: ReactJS (v18) & TypeScript.
- **UI Framework**: Ant Design (antd v5) tùy biến tokens.
- **State Management**: Zustand (Persistent middleware).
- **CSS**: Vanilla CSS & Ant Design Tokens.
- **Bundler**: Vite.
