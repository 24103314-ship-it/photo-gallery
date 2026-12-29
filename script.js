function upDate(previewPic) {
  // Kiểm tra sự kiện có được kích hoạt và xem thông tin ảnh được truyền vào
  console.log("upDate triggered");
  console.log("alt:", previewPic.alt);
  console.log("src:", previewPic.src);

  const imageDiv = document.getElementById("image");
  if (!imageDiv) return;

  // Đổi văn bản và ảnh nền của khung hiển thị chính
  imageDiv.textContent = previewPic.alt;
  imageDiv.style.backgroundImage = `url('${previewPic.src}')`;
}

function unDo() {
  const imageDiv = document.getElementById("image");
  if (!imageDiv) return;

  // Đưa ảnh nền và văn bản về trạng thái ban đầu
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent = "Di chuột qua hình ảnh bên dưới để hiển thị tại đây.";
}