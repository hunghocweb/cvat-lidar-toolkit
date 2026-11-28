# CVAT LiDAR Toolkit

**CVAT 3D Tools 1.1.12** là tiện ích Chrome hỗ trợ gán nhãn cuboid trong job 3D trên **CVAT Online** (`app.cvat.ai`), **CVAT Edufun** (`cvat.edufun.ai`) và **CVAT Local** (`localhost` hoặc `127.0.0.1`).

## 1. Cài trên Chrome

1. Trên trang repo GitHub, chọn **Code → Download ZIP**. Giải nén và tìm thư mục chứa trực tiếp file `manifest.json`.
2. Nhập `chrome://extensions` vào thanh địa chỉ của Chrome.
3. Bật **Chế độ dành cho nhà phát triển** (*Developer mode*). Bấm **Tải tiện ích đã giải nén** (*Load unpacked*) và chọn thư mục ở bước 1. [Hướng dẫn cài đặt của Chrome](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)

![Trang Extensions của Chrome với Developer mode đã bật và nút Load unpacked](./docs/images/01-cai-tren-chrome.png)

## 2. Bật trong job 3D

Mở một **job 3D** trên CVAT. Bấm biểu tượng mảnh ghép trên thanh công cụ của Chrome, chọn **CVAT 3D Tools** rồi bấm **Bật công cụ**. Nếu chưa thấy thanh điều khiển, tải lại tab job.

![Popup CVAT 3D Tools với nút Bật công cụ](./docs/images/02-bat-cong-cu.png)

## 3. Chỉnh cuboid và căn xuống mặt đất

![Thanh LiDAR trong CVAT có công cụ Lưới, Z lưới, Màu theo độ cao và Chọn màu](./docs/images/03-thanh-lidar.png)

- **Kéo cạnh để chỉnh một chiều.** Chọn cuboid, rê chuột gần giữa cạnh trong **Side**, **Front** hoặc **Top**. Khi con trỏ đổi hình, kéo cạnh để chỉnh một chiều và giữ mặt đối diện cố định. Thả chuột để áp dụng, hoặc nhấn **Esc** để hủy. Bấm **Save** của CVAT khi sửa xong.
- **Đồng bộ kích thước track.** Sửa chiều dài, rộng hoặc cao của một cuboid thuộc Track. Tiện ích lấy bộ kích thước của lần chỉnh gần nhất cho các keyframe cùng ID track và class trong cùng job. Các keyframe dùng tâm và góc xoay riêng. Bấm **Save** sau khi thấy thông báo đồng bộ.
- **Căn cao độ.** Bật **Lưới** để thấy vạch mặt đất trong **Side** và **Front**, cùng lưới trong **Top** và khung 3D chính. Chỉnh **Z lưới** cho sát đoạn đường đang gán nhãn. Đáy cuboid mới sẽ tự đặt lên cao độ này.
- **Đọc đám mây điểm.** Bật **Màu theo độ cao** để phân biệt các điểm thấp và cao, hoặc dùng **Chọn màu** để đổi bảng màu. Điểm LiDAR trong **Side**, **Front** và **Top** được vẽ lớn hơn để dễ căn hộp.

![Cuboid đang được chọn trong khung Side, với vòng vàng đánh dấu giữa cạnh trên](./docs/images/04-keo-canh-hop.png)

*Vòng vàng đánh dấu vị trí rê chuột để kéo cạnh trên và chỉnh chiều cao hộp.*

## 4. Đối chiếu với ảnh camera

![Thanh Camera trong CVAT có nút Khung 3D, Hộp 2D, Vòng cự ly và Hiệu chuẩn](./docs/images/05-thanh-camera.png)

- Bật **Khung 3D** để thấy các cạnh cuboid chiếu lên ảnh, hoặc **Hộp 2D** để thấy khung chữ nhật bao quanh.
- Nhấp đúp cuboid trong khung 3D chính để phóng to vùng chứa vật thể trên ảnh camera có thấy nó. Bấm **Toàn cảnh** để trở về ảnh đầy đủ.
- Bật **Vòng cự ly** để xem các mốc **10 m**, **30 m** và **50 m** tính từ gốc LiDAR.
- Nếu thiếu hình chiếu, kiểm tra frame có ảnh camera liên kết. Khi cần, mở **Hiệu chuẩn** và nạp file JSON đúng bộ camera của task.

![Ảnh camera được phóng to vùng cuboid sau khi nhấp đúp vật thể](./docs/images/06-anh-camera.png)

## Cập nhật từ bản cũ

Giải nén bản mới vào thư mục tiện ích đã cài. Trong `chrome://extensions`, bấm **Tải lại** (*Reload*) ở thẻ **CVAT 3D Tools**, rồi tải lại tab CVAT.
