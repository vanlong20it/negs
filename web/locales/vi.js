// The Vietnamese interface strings. Keys are the English sources
// (web/i18n.mjs's tr() looks them up, showing the English when one is
// missing); web/checks/i18n.test.mjs checks that every key is still in the
// sources, that every shown string has a key, and that {name} placeholders
// match one for one.
window.NEGS_I18N.dict = {

  // ---- Trang và trạng thái trống (index.html) --------------------------------

  "Negs — spektrafilm web app: free online film simulation": "Negs — ứng dụng web spektrafilm: giả lập phim miễn phí trực tuyến",
  "Back to all tools": "Quay lại danh sách công cụ",
  "Drop to open": "Thả để mở",
  "Your photo, through film": "Ảnh của bạn, qua lăng kính phim",
  "Negs simulates exposing film, developing it, and making a print. This quick tour shows how each stage shapes your photo. You can skip it or leave at any time.":
    "Negs giả lập việc phơi sáng phim, tráng phim và làm bản in. Phần hướng dẫn ngắn này cho thấy từng công đoạn định hình bức ảnh của bạn ra sao. Bạn có thể bỏ qua hoặc thoát bất cứ lúc nào.",
  "Start tutorial": "Bắt đầu hướng dẫn",
  "Not now": "Để sau",
  "Open a photograph": "Mở một bức ảnh",
  "A camera RAW, JPEG, PNG or TIFF. Drop it here, or choose one.": "Ảnh RAW, JPEG, PNG hoặc TIFF. Thả vào đây, hoặc chọn một ảnh.",
  "Your photo stays in your browser.": "Ảnh của bạn chỉ nằm trong trình duyệt.",
  "Choose photo…": "Chọn ảnh…",
  "Loading the photo engine ({size}) · {percent}": "Đang tải bộ xử lý ảnh ({size}) · {percent}",
  "Try a sample photo": "Thử với ảnh mẫu",

  // ---- Nút chính và công cụ ---------------------------------------------------

  "Open…": "Mở…",
  "Export": "Xuất",
  "More": "Thêm",
  "Presets and LUT": "Preset và LUT",
  "Import preset…": "Nhập preset…",
  "Export preset…": "Xuất preset…",
  "Export LUT…": "Xuất LUT…",
  "A 33 × 33 × 33 CUBE file, sRGB in and out, with the current film and paper color settings. Excludes auto exposure, print filter shifts, preflash, grain, halation, glare, diffusion, blur, sharpening, RAW development and Post edits.":
    "Tệp CUBE 33 × 33 × 33, đầu vào và đầu ra sRGB, theo thiết lập màu của phim và giấy in hiện tại. Không gồm phơi sáng tự động, độ lệch kính lọc khi in, phơi sáng trước (preflash), hạt, quầng sáng (halation), loá, khuếch tán, làm mờ, làm nét, xử lý RAW và các chỉnh sửa hậu kỳ.",
  "Cancel": "Huỷ",
  "Done": "Xong",
  "Crop": "Cắt ảnh",
  "Crop and straighten (C or ⌘/Ctrl+K)": "Cắt ảnh và cân chỉnh (C hoặc ⌘/Ctrl+K)",
  "Rotate counterclockwise": "Xoay ngược chiều kim đồng hồ",
  "Rotate clockwise": "Xoay theo chiều kim đồng hồ",
  "Turn left (Shift+R)": "Xoay trái (Shift+R)",
  "Turn right (R)": "Xoay phải (R)",
  "Show Original": "Xem ảnh gốc",
  "Hold to show the original (\\)": "Giữ để xem ảnh gốc (\\)",
  "Tap to show the original; tap again to go back": "Chạm để xem ảnh gốc; chạm lần nữa để quay lại",
  "Fit": "Vừa khung",
  "Fit the photograph in the view (double-click)": "Hiển thị vừa khung (nhấp đúp)",
  "Actual size: a pixel of the photograph on each screen pixel (double-click)": "Kích thước thật: mỗi điểm ảnh ứng với một điểm ảnh màn hình (nhấp đúp)",
  "Drag crop corners or edges to resize; drag inside to move": "Kéo góc hoặc cạnh khung cắt để đổi kích thước; kéo bên trong để di chuyển",
  "Next sample →": "Ảnh mẫu tiếp →",
  "Sample photo": "Ảnh mẫu",
  "Sample photos": "Ảnh mẫu",
  "Only Sample 1 is available offline once saved.": "Sau khi lưu, chỉ Ảnh mẫu 1 dùng được khi ngoại tuyến (offline).",
  "Credits & source": "Ghi công & mã nguồn",

  // ---- Thanh bên: phim và giấy in ----------------------------------------------

  "Prep": "Chuẩn bị",
  "Lab": "Phòng tối",
  "Output": "Đầu ra",
  "Scan": "Quét",
  // The phone's sheet tab for the pickers; not "Phim", which is the Film
  // picker's own label and the Lab's Film section.
  "Stock": "Phim & giấy",
  "Inspector": "Bảng chỉnh",
  "Film": "Phim",
  "Development": "Tráng phim",
  "Print development": "Tráng giấy in",
  "Scan film directly": "Quét phim trực tiếp",
  "Skip printing and scan the developed film, as for slides.": "Bỏ qua bước in và quét phim đã tráng, như với phim dương bản.",
  "Paper": "Giấy in",
  "Profile default": "Mặc định",
  "{n} min": "{n} phút",
  "Favorites": "Yêu thích",
  "Search films": "Tìm phim",
  "No {what} match “{query}”": "Không có {what} nào khớp “{query}”",
  "films": "phim",
  "papers": "giấy in",
  "Add to favorites": "Thêm vào yêu thích",
  "Remove from favorites": "Bỏ khỏi yêu thích",
  "Add {name} to favorites": "Thêm {name} vào yêu thích",
  "Remove {name} from favorites": "Bỏ {name} khỏi yêu thích",
  "Color Negative": "Âm bản màu",
  "Color Slide": "Dương bản màu",
  "Motion Picture": "Phim điện ảnh",
  "Color Paper": "Giấy in màu",
  "Motion Picture Print": "Phim in điện ảnh",
  "Black & White": "Đen trắng",

  // ---- Chuẩn bị (Prep) --------------------------------------------------------

  "RAW White Balance": "Cân bằng trắng RAW",
  "White balance": "Cân bằng trắng",
  "Temperature (K)": "Nhiệt độ màu (K)",
  "Tint": "Sắc độ",
  "Brightness": "Độ sáng",
  "Match camera brightness": "Khớp độ sáng máy ảnh",
  "Develops the RAW about as bright as the camera’s own preview, and keeps it there when you change film, paper or a preset. Exposure adds to it.": "Xử lý ảnh RAW sáng gần bằng ảnh xem trước của máy ảnh, và giữ nguyên khi bạn đổi phim, giấy in hay preset. Phơi sáng được cộng thêm vào đó.",
  "Exposure (EV)": "Phơi sáng (EV)",
  "Camera brightness": "Độ sáng máy ảnh",
  "Auto exposure": "Phơi sáng tự động",
  "Metering": "Đo sáng",
  "Tone": "Tông",
  "Highlights": "Vùng sáng",
  "Shadows": "Vùng tối",
  "Contrast": "Tương phản",
  "Lift": "Nâng tối",
  "Gain": "Tăng sáng",
  "Color": "Màu sắc",
  "Color Boost": "Tăng màu",
  "Saturation": "Độ bão hoà",
  "Detail": "Chi tiết",
  "Midtone Detail": "Chi tiết trung tông",

  // ---- Phòng tối (Lab): máy ảnh và phim ---------------------------------------

  "Camera": "Máy ảnh",
  "Negative exposure (EV)": "Phơi sáng âm bản (EV)",
  "Film format (mm)": "Khổ phim (mm)",
  "Lens blur (µm)": "Nhoè ống kính (µm)",
  "Color Filter": "Kính lọc màu",
  "Color filter": "Kính lọc màu",
  "Green": "Xanh lá",
  "Yellow-green": "Vàng lục",
  "Orange": "Cam",
  "Red": "Đỏ",
  "Lens Diffusion": "Khuếch tán ống kính",
  "Filter": "Kính lọc",
  "Strength": "Cường độ",
  "Spatial scale": "Phạm vi lan",
  "Halo warmth": "Độ ấm quầng",
  "Core intensity": "Cường độ lõi",
  "Core size": "Kích thước lõi",
  "Halo intensity": "Cường độ quầng",
  "Halo size": "Kích thước quầng",
  "Bloom intensity": "Cường độ toả sáng",
  "Bloom size": "Kích thước toả sáng",
  "Film Curves": "Đường cong phim",
  "Gamma": "Gamma",
  "Fast gamma": "Gamma lớp nhạy",
  "Slow gamma": "Gamma lớp chậm",
  "Red gamma": "Gamma đỏ",
  "Green gamma": "Gamma xanh lá",
  "Blue gamma": "Gamma xanh dương",
  "Developer exhaustion": "Thuốc tráng cạn kiệt",
  "Grain": "Hạt",
  "Red granularity": "Độ hạt lớp đỏ",
  "Green granularity": "Độ hạt lớp xanh lá",
  "Blue granularity": "Độ hạt lớp xanh dương",
  "Granularity": "Độ hạt",
  "Red uniformity": "Độ đồng đều lớp đỏ",
  "Green uniformity": "Độ đồng đều lớp xanh lá",
  "Blue uniformity": "Độ đồng đều lớp xanh dương",
  "Uniformity": "Độ đồng đều",
  "Coarse grain size": "Cỡ hạt thô",
  "Medium grain size": "Cỡ hạt vừa",
  "Fine grain size": "Cỡ hạt mịn",
  "Dye clouds (µm)": "Đám thuốc nhuộm (µm)",
  "Blur (px)": "Làm mờ (px)",
  "Sharpen amount": "Mức làm nét",
  "Sharpen radius (px)": "Bán kính làm nét (px)",
  "Clump blur (µm)": "Làm mờ cụm (µm)",
  "Clump size (nm)": "Kích thước cụm (nm)",
  "Halation": "Quầng sáng (halation)",
  "Amount": "Mức độ",
  "Scatter amount": "Mức tán xạ",
  "Scatter scale": "Phạm vi tán xạ",
  "Bounces": "Số lần phản xạ",
  "Bounce decay": "Suy giảm phản xạ",
  "DIR Couplers": "Chất ghép DIR",
  "Diffusion (µm)": "Khuếch tán (µm)",
  "Tail (µm)": "Đuôi (µm)",
  "Tail weight": "Trọng số đuôi",
  "Film Base": "Đế phim",
  "Density": "Mật độ",
  "Tilt": "Độ nghiêng",
  "Cyan": "Lục lam",
  "Magenta": "Đỏ tươi",
  "Yellow": "Vàng",

  // ---- Phòng tối (Lab): in và quét --------------------------------------------

  "Print": "Bản in",
  "Printing is skipped while scanning film directly.": "Bước in được bỏ qua khi quét phim trực tiếp.",
  "Enlarger": "Máy phóng",
  "Print exposure": "Phơi sáng bản in",
  "Magenta shift": "Lệch đỏ tươi",
  "Yellow shift": "Lệch vàng",
  "Balance Print": "Cân bằng bản in",
  "Balancing…": "Đang cân bằng…",
  "Sets the magenta and yellow shifts so a mid-grey prints neutral with the current film, bases, paper and enlarger. Use it after changing the film base.":
    "Đặt độ lệch đỏ tươi và vàng để vùng xám trung tính in ra trung tính với phim, đế phim, giấy in và máy phóng hiện tại. Dùng sau khi đổi đế phim.",
  "Exposure compensation": "Bù phơi sáng",
  "Preflash exposure": "Phơi sáng trước (preflash)",
  "Preflash magenta": "Đỏ tươi preflash",
  "Preflash yellow": "Vàng preflash",
  "Print Diffusion": "Khuếch tán bản in",
  "Print Curves": "Đường cong giấy in",
  "Print Base": "Đế giấy in",
  "Glare": "Loá",
  "Roughness": "Độ nhám",
  "Scan & Color": "Quét & màu",
  "Scanner": "Máy quét",
  "Lens blur (px)": "Nhoè ống kính (px)",
  "Color noise reduction": "Giảm nhiễu màu",
  "Unsharp radius (px)": "Bán kính làm nét (px)",
  "Unsharp amount": "Mức làm nét",
  "White correction": "Chỉnh điểm trắng",
  "White level": "Mức trắng",
  "Black correction": "Chỉnh điểm đen",
  "Black level": "Mức đen",
  "Color Management": "Quản lý màu",
  "Output gamut": "Gam màu đầu ra",
  "Input gamut": "Gam màu đầu vào",
  "Spectral upsampling": "Nội suy phổ",
  "Off": "Tắt",
  "As Shot": "Như lúc chụp",
  "Daylight": "Ánh sáng ban ngày",
  "Tungsten (2850 K)": "Đèn sợi đốt (2850 K)",
  "Custom": "Tuỳ chỉnh",
  "Average": "Trung bình",
  "Median": "Trung vị",
  "Center-Weighted": "Ưu tiên trung tâm",
  "Partial": "Một phần",
  "Matrix": "Ma trận",
  "Multi-Zone": "Đa vùng",
  "Highlight-Weighted": "Ưu tiên vùng sáng",
  "xy Chromaticity": "xy Chromaticity",

  // ---- Xuất (Output): viền ----------------------------------------------------

  "Border": "Viền",
  "Add border": "Thêm viền",
  "Style": "Kiểu",
  "Solid": "Trơn",
  "Keyline": "Đường chỉ",
  "Width": "Độ rộng",
  "Line width": "Độ rộng đường chỉ",
  "Color": "Màu sắc",
  "Line color": "Màu đường chỉ",
  "Extend to 3:4 for Instagram": "Mở rộng thành 3:4 cho Instagram",
  "Include in export": "Kèm khi xuất",

  // ---- Cắt ảnh ----------------------------------------------------------------

  "Aspect Ratio": "Tỉ lệ khung",
  "Crop aspect ratio": "Tỉ lệ khung cắt",
  "Height": "Chiều cao",
  "Drag to resize, or tap": "Kéo để đổi kích thước, hoặc chạm",
  "Original": "Gốc",
  "Freeform": "Tự do",
  "Square · 6×6": "Vuông · 6×6",
  "Custom ratio width": "Chiều rộng tỉ lệ tuỳ chỉnh",
  "Custom ratio height": "Chiều cao tỉ lệ tuỳ chỉnh",
  "Crop orientation": "Hướng khung cắt",
  "Landscape": "Ngang",
  "Portrait": "Dọc",
  "Straighten": "Cân chỉnh",
  "Level a crooked horizon. The crop shrinks to stay on the photograph.": "Cân lại đường chân trời bị nghiêng. Khung cắt thu nhỏ để nằm trong ảnh.",
  "Reset angle": "Đặt lại góc",
  "Straightening angle in degrees": "Góc cân chỉnh (độ)",
  "Straighten photograph": "Cân chỉnh ảnh",
  "Drag to level the horizon; double-click to reset": "Kéo để cân đường chân trời; nhấp đúp để đặt lại",
  "Size": "Kích thước",
  "Reset Crop": "Đặt lại khung cắt",
  "Drag corners or edges to resize, or drag inside to move. Drag the dial below the photograph to level it. Return applies; Escape cancels. Borders are added after cropping.":
    "Kéo góc hoặc cạnh để đổi kích thước, kéo bên trong để di chuyển. Kéo vòng xoay bên dưới ảnh để cân chỉnh. Return để áp dụng; Escape để huỷ. Viền được thêm sau khi cắt ảnh.",

  // ---- Hộp thoại cài đặt ------------------------------------------------------

  "Settings": "Cài đặt",
  "Advanced controls": "Điều khiển nâng cao",
  "Show every camera, film, print and scan setting. Off, the Lab shows the ones most photos need, plus any that you or a preset changed.":
    "Hiện mọi thiết lập máy ảnh, phim, bản in và quét. Khi tắt, Phòng tối chỉ hiện những thiết lập đa số ảnh cần, cùng những mục bạn hoặc preset đã thay đổi.",
  "Film and paper previews": "Xem trước phim và giấy in",
  "Show each film and paper on your photograph. They use about 100 MB, and turn off if Negs runs out of memory.":
    "Xem trước từng loại phim và giấy in trên ảnh của bạn. Tốn khoảng 100 MB, và tự tắt nếu Negs hết bộ nhớ.",
  "Full-resolution export": "Xuất độ phân giải đầy đủ",
  "Export every pixel of the photograph. Slower and uses more memory on phones; turns off if Negs runs out of memory.":
    "Xuất toàn bộ điểm ảnh của bức ảnh. Chậm hơn và tốn bộ nhớ hơn trên điện thoại; tự tắt nếu Negs hết bộ nhớ.",
  "Fotufilm films": "Phim Fotufilm",
  "All": "Tất cả",
  "From datasheets": "Theo datasheet",
  "None": "Không",
  "Films ported from Fotufilm. From datasheets hides the eight it models from sample photographs rather than the manufacturer’s data. Photos already using a hidden film keep it.":
    "Các loại phim chuyển từ Fotufilm. “Theo datasheet” ẩn tám loại được mô phỏng từ ảnh mẫu thay vì dữ liệu của nhà sản xuất. Ảnh đang dùng phim bị ẩn vẫn giữ phim đó.",
  "Show Negs-built films": "Hiện phim do Negs dựng",
  "Films Negs prepared itself from manufacturers’ datasheets, still being checked: the Eterna cine films; Pro 160S, 160C and 800Z, Superia 1600, True Definition 400 and Reala Ace; Kodak Portra 400NC, 400VC and EXR 100T; Agfa Portrait XPS 160 and Konica Minolta Professional 160; the Velvia 100F, Provia 400F and 400X, Sensia and 64T slides; and the Eterna-CP and Agfa Print CP30 print films. Photos already using one keep it.":
    "Các loại phim Negs tự dựng từ datasheet của nhà sản xuất, vẫn đang được kiểm tra: dòng phim điện ảnh Eterna; Pro 160S, 160C và 800Z, Superia 1600, True Definition 400 và Reala Ace; Kodak Portra 400NC, 400VC và EXR 100T; Agfa Portrait XPS 160 và Konica Minolta Professional 160; các phim dương bản Velvia 100F, Provia 400F và 400X, Sensia và 64T; cùng phim in Eterna-CP và Agfa Print CP30. Ảnh đang dùng một trong số đó vẫn giữ nguyên.",
  "Match new RAWs to camera brightness": "Khớp ảnh RAW mới với độ sáng máy ảnh",
  "Start each RAW you open as bright as the camera showed it (Prep › Match camera brightness).":
    "Mỗi ảnh RAW bạn mở sẽ bắt đầu với độ sáng như máy ảnh hiển thị (Chuẩn bị › Khớp độ sáng máy ảnh).",
  "Engine": "Bộ xử lý",
  "WebGPU uses the graphics chip and is much faster. CPU works without it.": "WebGPU dùng chip đồ hoạ và nhanh hơn nhiều. CPU chạy được khi không có nó.",
  "Language": "Ngôn ngữ",
  "The interface language. Negs reloads to apply it.": "Ngôn ngữ giao diện. Negs sẽ tải lại để áp dụng.",

  // ---- Preset và liên kết -----------------------------------------------------

  "Export preset": "Xuất preset",
  "Name": "Tên",
  "Preset link": "Liên kết preset",
  "Copy link": "Sao chép liên kết",
  "Includes Lab settings only. Your photo, Prep adjustments, crop and border are not included.":
    "Chỉ gồm thiết lập Phòng tối. Không gồm ảnh, chỉnh sửa ở Chuẩn bị, khung cắt và viền.",
  "Close": "Đóng",
  "Download preset": "Tải preset xuống",
  "Shared preset": "Preset được chia sẻ",
  "Try on a sample photo": "Thử trên ảnh mẫu",
  "No photograph is included in this link.": "Liên kết này không kèm ảnh.",
  "Continue to the editor": "Tiếp tục vào trình chỉnh sửa",
  "Enter a name.": "Nhập tên.",
  "Use at most {n} characters.": "Dùng tối đa {n} ký tự.",
  "A name can’t contain / \\ : * ? \" < > or |.": "Tên không được chứa / \\ : * ? \" < > hoặc |.",
  "A name can’t start with a period.": "Tên không được bắt đầu bằng dấu chấm.",
  "A name can’t start with a space or end with a space or period.": "Tên không được bắt đầu bằng dấu cách hay kết thúc bằng dấu cách hoặc dấu chấm.",
  "“{name}” is reserved on Windows.": "“{name}” là tên dành riêng trên Windows.",
  "The preset in this link is too large.": "Preset trong liên kết này quá lớn.",
  "This preset link is damaged or incomplete.": "Liên kết preset này bị hỏng hoặc không đầy đủ.",
  "This browser can’t make preset links. Download the preset instead.": "Trình duyệt này không tạo được liên kết preset. Hãy tải preset xuống.",
  "This preset is too large for a link. Download the preset to share it.": "Preset này quá lớn để tạo liên kết. Hãy tải preset xuống để chia sẻ.",
  "This preset link is empty.": "Liên kết preset này trống.",
  "This preset link is too long.": "Liên kết preset này quá dài.",
  "This preset link is from a newer Negs. Reload to update, then open it again.": "Liên kết preset này từ phiên bản Negs mới hơn. Hãy tải lại để cập nhật rồi mở lại.",
  "This browser can’t open preset links.": "Trình duyệt này không mở được liên kết preset.",
  "Applied “{name}”." : "Đã áp dụng “{name}”.",
  "Applied “{name}”, but its RAW white balance couldn’t be applied: {message}. The white balance is back to the photograph’s.":
    "Đã áp dụng “{name}”, nhưng không áp dụng được cân bằng trắng RAW của nó: {message}. Cân bằng trắng đã trở về như của ảnh.",
  "Couldn’t apply “{name}”: {message}": "Không áp dụng được “{name}”: {message}",
  "Couldn’t apply “{name}”: the file is too large to be a preset.": "Không áp dụng được “{name}”: tệp quá lớn, không thể là preset.",
  "Couldn’t read “{file}”: {message}": "Không đọc được “{file}”: {message}",
  "Exporting LUT…": "Đang xuất LUT…",
  "Exported {filename}.": "Đã xuất {filename}.",
  "Couldn’t export the LUT: {message}": "Không xuất được LUT: {message}",
  "Preparing link…": "Đang tạo liên kết…",
  "Enter a valid name for a link.": "Nhập tên hợp lệ để tạo liên kết.",
  "Link copied.": "Đã sao chép liên kết.",
  "Select the link and copy it.": "Hãy chọn liên kết và sao chép.",
  "Couldn’t make a link: {message}": "Không tạo được liên kết: {message}",
  "Couldn’t export the preset: {message}": "Không xuất được preset: {message}",
  "Reading the preset…": "Đang đọc preset…",
  "This preset can’t be used: {message}": "Không dùng được preset này: {message}",
  "{film} · scanned directly": "{film} · quét trực tiếp",
  "Couldn’t save {what}: {message}": "Không lưu được {what}: {message}",
  "the preset": "preset",

  // ---- Hướng dẫn --------------------------------------------------------------

  "Tutorial navigation": "Điều hướng hướng dẫn",
  "Tutorial · {index} of {total}": "Hướng dẫn · {index}/{total}",
  "Step {index} of {total}: {title}": "Bước {index}/{total}: {title}",
  "Loading sample…": "Đang tải ảnh mẫu…",
  "Returning to the editor…": "Đang quay lại trình chỉnh sửa…",
  "Something went wrong": "Đã xảy ra lỗi",
  "Uses a sample photo. About 2 minutes, or take your time. Try the controls as you go. Each step starts fresh.":
    "Dùng một ảnh mẫu. Khoảng 2 phút, hoặc cứ thong thả. Hãy thử các điều khiển trong lúc xem. Mỗi bước đều bắt đầu lại từ đầu.",
  "Restoring your photo, edits and layout.": "Đang khôi phục ảnh, chỉnh sửa và bố cục của bạn.",
  "Next": "Tiếp",
  "Back": "Quay lại",
  "Finish": "Hoàn tất",
  "End tour": "Kết thúc hướng dẫn",
  "Reset step": "Đặt lại bước này",
  "Retry": "Thử lại",
  "Couldn't restore the editor: {message}": "Không khôi phục được trình chỉnh sửa: {message}",
  "Take a quick tour?": "Xem hướng dẫn nhanh?",
  "The tutorial uses a sample photo and default settings. Your current photo and edits will be restored when you leave.":
    "Phần hướng dẫn dùng ảnh mẫu và thiết lập mặc định. Ảnh và chỉnh sửa hiện tại của bạn sẽ được khôi phục khi thoát.",
  "Try the controls as you go. Each step starts fresh.": "Hãy thử các điều khiển trong lúc xem. Mỗi bước đều bắt đầu lại từ đầu.",
  "Finish or cancel your crop before starting the tutorial.": "Hãy hoàn tất hoặc huỷ cắt ảnh trước khi bắt đầu hướng dẫn.",
  "Finish the current operation before starting the tutorial.": "Hãy hoàn tất thao tác hiện tại trước khi bắt đầu hướng dẫn.",
  "The sample couldn't be rendered. Try again or return to the editor.": "Không kết xuất được ảnh mẫu. Hãy thử lại hoặc quay lại trình chỉnh sửa.",
  "The photo took too long to develop. Try again or return to the editor.": "Xử lý ảnh mất quá lâu. Hãy thử lại hoặc quay lại trình chỉnh sửa.",
  "Couldn't open the sample. Check your connection, or save Sample 1 for offline use.": "Không mở được ảnh mẫu. Hãy kiểm tra kết nối, hoặc lưu Ảnh mẫu 1 để dùng ngoại tuyến (offline).",
  "Couldn't reopen your photograph. Please retry.": "Không mở lại được ảnh của bạn. Vui lòng thử lại.",
  "You’re ready. Film and paper shape the look; Prep’s Exposure sets the brightness. Reopen Tutorial whenever you like.":
    "Bạn đã sẵn sàng. Phim và giấy in quyết định phong cách; Phơi sáng ở Chuẩn bị quyết định độ sáng. Mở lại Hướng dẫn bất cứ lúc nào bạn muốn.",

  "Choose your film": "Chọn phim",
  "Each film responds differently to light and colour. Your choice shapes the photo’s colours, contrast, and grain. Start here to find a character you like—then use the other controls to fine-tune it.":
    "Mỗi loại phim phản ứng khác nhau với ánh sáng và màu sắc. Lựa chọn của bạn định hình màu, tương phản và hạt của ảnh. Hãy bắt đầu từ đây để tìm chất ảnh bạn thích, rồi dùng các điều khiển khác để tinh chỉnh.",
  "Choose your print": "Chọn giấy in",
  "In a darkroom, light passes through the negative onto photographic paper. The paper adds its own colour and contrast, changing the final photo. Try a few papers with the same film—the difference can be surprisingly large.":
    "Trong phòng tối, ánh sáng đi qua âm bản chiếu lên giấy ảnh. Giấy in góp thêm màu sắc và tương phản riêng, làm thay đổi bức ảnh cuối cùng. Hãy thử vài loại giấy với cùng một phim — khác biệt có thể lớn đến bất ngờ.",
  "Start from the right brightness": "Bắt đầu từ độ sáng phù hợp",
  "For RAWs, Match camera brightness starts the photo about as bright as your camera showed it, and keeps it there when you change film or paper. With it off, Auto exposure meters the photo like a camera: Center-weighted favours the middle; Highlight-weighted favours bright areas and usually gives a darker result.":
    "Với ảnh RAW, “Khớp độ sáng máy ảnh” cho ảnh bắt đầu sáng gần bằng lúc máy ảnh hiển thị, và giữ nguyên khi bạn đổi phim hay giấy in. Khi tắt, Phơi sáng tự động đo sáng ảnh như một chiếc máy ảnh: Ưu tiên trung tâm chú trọng phần giữa; Ưu tiên vùng sáng chú trọng các vùng sáng và thường cho kết quả tối hơn.",
  "Match is on for every new RAW, which hides the meter. Here it starts off: turn it on to compare.":
    "Mỗi ảnh RAW mới đều bật khớp độ sáng, nên phần đo sáng bị ẩn. Ở đây nó tắt sẵn: hãy bật lên để so sánh.",
  "Make it brighter or darker": "Làm sáng hoặc tối hơn",
  "Prep adjusts your photo before the film sees it. Raise Exposure to brighten the photo; lower it to darken it. Tone, Color and Detail, further down in Prep, work the same way.":
    "Chuẩn bị chỉnh ảnh trước khi phim “nhìn thấy” nó. Tăng Phơi sáng để ảnh sáng hơn; giảm để tối hơn. Tông, Màu sắc và Chi tiết ở phía dưới trong Chuẩn bị cũng hoạt động như vậy.",
  "Exposure adds to the starting brightness, so your change stays when you switch film or paper.":
    "Phơi sáng được cộng vào độ sáng ban đầu, nên thay đổi của bạn vẫn giữ khi đổi phim hay giấy in.",
  "Change how the film sees light": "Thay đổi cách phim tiếp nhận ánh sáng",
  "This changes how much light reaches the simulated film, affecting colour, contrast, and grain. With the enlarger’s Exposure compensation on, print brightness stays roughly steady. To make the photo lighter or darker, use Prep’s Exposure instead.":
    "Mục này thay đổi lượng sáng tới phim giả lập, ảnh hưởng đến màu, tương phản và hạt. Khi Bù phơi sáng của máy phóng đang bật, độ sáng bản in gần như giữ nguyên. Để ảnh sáng hoặc tối hơn, hãy dùng Phơi sáng ở Chuẩn bị.",
  "Small film, bigger texture": "Phim càng nhỏ, hạt càng rõ",
  "Smaller film needs more enlargement to make the same-sized picture, so grain and glow appear larger. Lower this value for more visible texture; raise it for a finer look. It doesn’t crop your photo.":
    "Phim nhỏ hơn cần phóng to nhiều hơn để ra cùng cỡ ảnh, nên hạt và quầng sáng trông lớn hơn. Giảm giá trị này để kết cấu rõ hơn; tăng lên để ảnh mịn hơn. Nó không cắt ảnh của bạn.",
  "Let highlights glow": "Cho vùng sáng toả quầng",
  "Some light passes through film and reflects back into it, creating a warm glow around bright highlights. Raise Amount for a stronger glow, or Spatial scale to spread it wider. Look around lamps, reflections, and bright edges.":
    "Một phần ánh sáng đi xuyên qua phim rồi phản xạ ngược lại, tạo quầng ấm quanh các vùng sáng. Tăng Mức độ để quầng mạnh hơn, hoặc Phạm vi lan để quầng toả rộng hơn. Hãy để ý quanh đèn, chỗ phản chiếu và các cạnh sáng.",
  "Soften with a mist filter": "Làm dịu bằng kính lọc mist",
  "Photographers put diffusion filters in front of the lens so highlights bloom into a soft halo and shadows lift a little. A Black Pro-Mist is on here: switch Lens Diffusion off and on to compare, try another Filter, or raise Strength for a stronger glow.":
    "Nhiếp ảnh gia gắn kính lọc khuếch tán trước ống kính để vùng sáng toả thành quầng mềm và vùng tối sáng lên một chút. Ở đây đang bật Black Pro-Mist: bật tắt Khuếch tán ống kính để so sánh, thử Kính lọc khác, hoặc tăng Cường độ để quầng rõ hơn.",
  "Colour shaped by chemistry": "Màu sắc do hoá chất tạo nên",
  "During development, chemicals released in one colour layer slow development in nearby layers. This helps separate colours and makes edges look crisper. Lower Amount for gentler colour and less edge contrast.":
    "Khi tráng phim, hoá chất tiết ra ở một lớp màu làm chậm quá trình tráng ở các lớp lân cận. Điều này giúp tách màu và làm cạnh trông sắc nét hơn. Giảm Mức độ để màu dịu hơn và cạnh ít tương phản hơn.",
  "Find every control": "Tìm mọi điều khiển",
  "The Lab shows the controls most photos need. Turn on Advanced controls in Settings to see every camera, film, print and scan setting, like grain size, preflash and the scanner.":
    "Phòng tối hiện các điều khiển đa số ảnh cần. Bật Điều khiển nâng cao trong Cài đặt để thấy mọi thiết lập máy ảnh, phim, bản in và quét, như cỡ hạt, preflash và máy quét.",
  "Open ⚙ Settings → Advanced controls.": "Mở ⚙ Cài đặt → Điều khiển nâng cao.",
  "Keep a look you like": "Giữ lại phong cách bạn thích",
  "Save your settings as a preset to reuse them on other photos. Export it to share the look, or send it as a link.":
    "Lưu thiết lập thành preset để dùng lại cho ảnh khác. Xuất preset để chia sẻ phong cách, hoặc gửi dưới dạng liên kết.",
  "Open ⋯ → Export preset. Presets include Lab settings, not your photo, Prep adjustments, crop or border.":
    "Mở ⋯ → Xuất preset. Preset gồm thiết lập Phòng tối, không gồm ảnh, chỉnh sửa ở Chuẩn bị, khung cắt hay viền.",

  // ---- Gợi ý và trạng thái ----------------------------------------------------

  "Some settings are hidden. ": "Một số thiết lập đang ẩn. ",
  "Settings › Advanced controls": "Cài đặt › Điều khiển nâng cao",
  " shows them all.": " sẽ hiện tất cả.",
  "Starting…": "Đang khởi động…",
  "{backend} · {n} threads": "{backend} · {n} luồng",
  "{backend} · 1 thread": "{backend} · 1 luồng",
  "Developing": "Đang xử lý",
  "Downloading": "Đang tải xuống",
  "Downloading {percent}": "Đang tải xuống {percent}",
  "Loading Original": "Đang tải ảnh gốc",
  "Preview": "Xem trước",
  "shown at {percent}": "hiển thị ở {percent}",
  "The preview shows {percent} of these pixels. {note}; inspect grain in an exported file.\n{stages}":
    "Bản xem trước hiển thị {percent} số điểm ảnh này. {note}; hãy xem hạt trong tệp đã xuất.\n{stages}",
  "Exports here develop {width} × {height}; enable Full-resolution export in Settings to export all of them": "Xuất ở đây xử lý {width} × {height}; bật Xuất độ phân giải đầy đủ trong Cài đặt để xuất toàn bộ",
  "Exports develop all of them": "Khi xuất sẽ xử lý toàn bộ",
  "Matching…": "Đang khớp…",
  "Starts at {value} EV to match the camera.": "Bắt đầu ở {value} EV để khớp với máy ảnh.",
  "Starts at {value} EV to match the camera, held back to protect highlights.": "Bắt đầu ở {value} EV để khớp với máy ảnh, giảm bớt để giữ vùng sáng.",
  "Click to type a value": "Nhấp để nhập giá trị",
  "Reset to {value}": "Đặt lại về {value}",
  "Reset {title}": "Đặt lại {title}",
  "About {label}": "Về {label}",
  "{title} on or off": "Bật hoặc tắt {title}",
  "{title} border": "Viền {title}",
  "Reset Adjustments": "Đặt lại chỉnh sửa",
  "Restore the defaults while keeping the film, paper and rotation.": "Khôi phục mặc định nhưng giữ phim, giấy in và hướng xoay.",
  "35mm needs a 3:2 or 3:4 photograph. This one is {ratio}.": "35mm cần ảnh tỉ lệ 3:2 hoặc 3:4. Ảnh này là {ratio}.",
  "Downloading the {style} border… {percent}": "Đang tải viền {style}… {percent}",

  // ---- Thông báo --------------------------------------------------------------

  "Render failed": "Kết xuất thất bại",
  "Export failed": "Xuất thất bại",
  "Balance Print failed": "Cân bằng bản in thất bại",
  "Print balanced: magenta {m}, yellow {y}": "Đã cân bằng bản in: đỏ tươi {m}, vàng {y}",
  "Couldn't open {name}": "Không mở được {name}",
  "Rendering {width}×{height} for export…": "Đang kết xuất {width}×{height} để xuất…",
  "Decoding {width}×{height} for export…": "Đang giải mã {width}×{height} để xuất…",
  "Exporting {width}×{height} ({done}/{total})…": "Đang xuất {width}×{height} ({done}/{total})…",
  "Encoding {width}×{height} JPEG…": "Đang mã hoá JPEG {width}×{height}…",
  "Exported.": "Đã xuất.",
  "Save or share…": "Lưu hoặc chia sẻ…",
  "Apply or cancel the crop before exporting": "Hãy áp dụng hoặc huỷ cắt ảnh trước khi xuất",
  "The engine didn't start: {message}": "Bộ xử lý không khởi động được: {message}",
  "the engine crashed ({error})": "bộ xử lý bị lỗi ({error})",
  "the engine crashed: {message}": "bộ xử lý bị lỗi: {message}",
  "the engine stopped": "bộ xử lý đã dừng",
  "WebGPU isn't available here ({message}); using the CPU engine.": "WebGPU không khả dụng ở đây ({message}); đang dùng bộ xử lý CPU.",
  " Trying again without presenting from the GPU.": " Đang thử lại mà không hiển thị từ GPU.",
  " Switched to the CPU engine.": " Đã chuyển sang bộ xử lý CPU.",
  "{what}: {message}": "{what}: {message}",
  "{what}: {message}.{note}": "{what}: {message}.{note}",
  "The RAW white balance couldn't be applied": "Không áp dụng được cân bằng trắng RAW",
  "No reliable brightness match with these settings.": "Không khớp được độ sáng một cách tin cậy với các thiết lập này.",
  "The camera preview couldn’t be read.": "Không đọc được ảnh xem trước của máy ảnh.",
  "The original couldn't be shown: {message}": "Không hiển thị được ảnh gốc: {message}",
  "The border couldn't be downloaded: {message}": "Không tải được viền: {message}",
  "Negs ran out of memory and reloaded. Film and paper previews are now off to save memory.":
    "Negs hết bộ nhớ và đã tải lại. Xem trước phim và giấy in đã được tắt để tiết kiệm bộ nhớ.",
  "Negs ran out of memory during a full-resolution export and reloaded. Exports are now limited to 4.4 MP to save memory.":
    "Negs hết bộ nhớ khi xuất độ phân giải đầy đủ và đã tải lại. Ảnh xuất giờ được giới hạn ở 4,4 MP để tiết kiệm bộ nhớ.",
  "Couldn't load sample choices: {message}": "Không tải được danh sách ảnh mẫu: {message}",
  "Sample {n}": "Ảnh mẫu {n}",
  "Open the next sample photo": "Mở ảnh mẫu tiếp theo",
  "Connect to switch to another sample": "Kết nối mạng để chuyển sang ảnh mẫu khác",

  // ---- Ngoại tuyến, cập nhật và cài đặt ứng dụng ------------------------------

  "Saving Negs for offline use…": "Đang lưu Negs để dùng ngoại tuyến…",
  "Saving Negs for offline use": "Đang lưu Negs để dùng ngoại tuyến",
  "Saving everything for offline use": "Đang lưu mọi thứ để dùng ngoại tuyến",
  "Downloading a new version": "Đang tải phiên bản mới",
  "{what}… {percent}": "{what}… {percent}",
  "Offline · {size} saved": "Ngoại tuyến · đã lưu {size}",
  "Save all ({size})": "Lưu tất cả ({size})",
  "Every border and spectral table, and the sample photo, for use offline": "Mọi viền, bảng phổ và ảnh mẫu, để dùng ngoại tuyến",
  "Clear": "Xoá",
  "Remove what Negs saved for offline use": "Xoá những gì Negs đã lưu để dùng ngoại tuyến",
  "Removed what Negs saved for offline use. It's saved again the next time Negs opens.":
    "Đã xoá những gì Negs lưu để dùng ngoại tuyến. Lần tới mở Negs, dữ liệu sẽ được lưu lại.",
  "Not everything could be saved for offline use: {error}": "Không lưu được hết mọi thứ để dùng ngoại tuyến: {error}",
  "The new version couldn't be downloaded": "Không tải được phiên bản mới",
  "Couldn't save Negs for offline use": "Không lưu được Negs để dùng ngoại tuyến",
  "{text} ({error}). It tries again the next time Negs opens.": "{text} ({error}). Negs sẽ thử lại lần tới khi mở.",
  "A new version of Negs is ready.": "Đã có phiên bản Negs mới.",
  "Negs was updated in another window.": "Negs đã được cập nhật ở một cửa sổ khác.",
  "Reload": "Tải lại",
  "{text} Reload to use it.": "{text} Tải lại để dùng.",
  "Reloads Negs; the photograph you have open closes": "Tải lại Negs; ảnh đang mở sẽ bị đóng",
  "Use Negs as an app, offline too.": "Dùng Negs như một ứng dụng, cả khi ngoại tuyến.",
  "Use Negs as an app: in Safari's Share menu, choose Add to Home Screen.":
    "Dùng Negs như một ứng dụng: trong menu Chia sẻ của Safari, chọn Thêm vào MH chính.",
  "Use Negs as an app: File → Add to Dock.": "Dùng Negs như một ứng dụng: Tệp → Thêm vào Dock.",
  "Install app": "Cài ứng dụng",
  "Don't show again": "Không hiện lại",

  // ---- Nhắc khi rời trang -----------------------------------------------------

  "Leave without exporting?": "Rời đi mà không xuất ảnh?",
  "Leave": "Rời đi",
  "Stay": "Ở lại",
  "Your edits to this photo haven't been exported. Negs doesn't keep them, so leaving discards them.":
    "Chỉnh sửa trên ảnh này chưa được xuất. Negs không lưu lại, nên rời đi sẽ mất chúng.",

  // ---- Chú thích điều khiển (help.js, di chuột vào (i)) -----------------------

  "The film the photograph is shot on: its colour response, contrast, grain and halation, from the stock’s measured data.":
    "Loại phim dùng để chụp ảnh: phản ứng màu, tương phản, hạt và quầng sáng (halation), theo dữ liệu đo của loại phim đó.",
  "The paper the negative is printed on: its contrast, colour and blacks. Changing the film picks the paper it was made for.":
    "Loại giấy dùng để in âm bản: tương phản, màu sắc và độ đen. Đổi phim sẽ chọn loại giấy được làm cho phim đó.",
  "How the RAW’s colours are balanced before the film. As Shot uses the camera’s setting; Daylight and Tungsten balance for that light; Custom sets temperature and tint. Presets set it too, as they do in the Python app.":
    "Cách cân bằng màu của ảnh RAW trước khi vào phim. Như lúc chụp dùng thiết lập của máy ảnh; Ánh sáng ban ngày và Đèn sợi đốt cân bằng theo loại ánh sáng đó; Tuỳ chỉnh đặt nhiệt độ màu và sắc độ. Preset cũng đặt mục này, giống như trong ứng dụng Python.",
  "The colour of the light to balance for, in kelvin. Lower makes the photograph cooler, higher warmer; 6504 K is Daylight.":
    "Màu của nguồn sáng cần cân bằng, tính bằng kelvin. Thấp hơn làm ảnh lạnh hơn, cao hơn làm ảnh ấm hơn; 6504 K là Ánh sáng ban ngày.",
  "1 is neutral. Higher is greener, lower more magenta.": "1 là trung tính. Cao hơn thì xanh lá hơn, thấp hơn thì đỏ tươi hơn.",
  "Which part of the photograph the meter reads. Average and Median read the whole frame; Center-Weighted, Partial and Multi-Zone favour the centre; Matrix weighs a 5 × 5 grid; Highlight-Weighted favours bright areas, to keep them from clipping.":
    "Phần nào của ảnh được dùng để đo sáng. Trung bình và Trung vị đo cả khung hình; Ưu tiên trung tâm, Một phần và Đa vùng chú trọng phần giữa; Ma trận tính theo lưới 5 × 5; Ưu tiên vùng sáng chú trọng các vùng sáng để chúng không bị cháy.",
  "Darkens (left) or brightens (right) the brightest parts of the scene before the film sees them. Far left recovers highlights that would otherwise crowd the film’s shoulder.":
    "Làm tối (trái) hoặc sáng (phải) những phần sáng nhất của cảnh trước khi phim “nhìn thấy”. Kéo hết về trái để cứu những vùng sáng vốn sẽ dồn vào vai đường cong của phim.",
  "Brightens (right) or darkens (left) the darkest parts of the scene before the film sees them.":
    "Làm sáng (phải) hoặc tối (trái) những phần tối nhất của cảnh trước khi phim “nhìn thấy”.",
  "Spreads the scene’s tones apart or draws them together around the mid-tones, before the film adds its own contrast.":
    "Giãn các tông của cảnh ra hoặc dồn chúng lại quanh vùng trung tông, trước khi phim thêm tương phản riêng.",
  "Raises or lowers the scene’s blacks, with less effect on brighter tones.": "Nâng hoặc hạ độ đen của cảnh, ít ảnh hưởng đến các tông sáng hơn.",
  "Brightens or darkens the scene’s brighter tones, with less effect on the blacks.": "Làm sáng hoặc tối các tông sáng của cảnh, ít ảnh hưởng đến vùng đen.",
  "Strengthens or mutes muted colours more than colours that are already strong, before the film.":
    "Tăng hoặc giảm các màu nhạt nhiều hơn các màu vốn đã đậm, trước khi vào phim.",
  "Strengthens or mutes all colours evenly, before the film.": "Tăng hoặc giảm đều mọi màu, trước khi vào phim.",
  "Local contrast in the mid-tones: right adds texture and clarity, left softens it.":
    "Tương phản cục bộ ở vùng trung tông: sang phải thêm kết cấu và độ rõ, sang trái làm mềm đi.",
  "The file holds linear values, without the colour space’s curve.": "Tệp chứa giá trị tuyến tính, không có đường cong của không gian màu.",
  "The colour space the file’s values are in.": "Không gian màu chứa các giá trị của tệp.",
  "Decodes the colour space’s curve (its gamma) to linear light. Turn it off for files that are already linear.":
    "Giải mã đường cong (gamma) của không gian màu thành ánh sáng tuyến tính. Tắt đi với tệp vốn đã tuyến tính.",
  "Over- or underexposes the film. With Enlarger › Exposure compensation on (the default), the print makes up for it: mid-tones keep their brightness while the negative’s density, grain and highlight and shadow detail change. To make the photograph brighter, use Prep › Exposure.":
    "Phơi sáng dư hoặc thiếu cho phim. Khi Máy phóng › Bù phơi sáng đang bật (mặc định), bản in sẽ bù lại: vùng trung tông giữ độ sáng, còn mật độ, hạt và chi tiết vùng sáng, vùng tối của âm bản thay đổi. Để ảnh sáng hơn, hãy dùng Chuẩn bị › Phơi sáng.",
  "The film the photograph was taken on, by the frame’s long edge. Grain, halation, scatter and diffusion are all sized on the film, so a smaller format shows them larger.":
    "Khổ phim dùng để chụp, tính theo cạnh dài của khung hình. Hạt, quầng sáng, tán xạ và khuếch tán đều tính theo kích thước trên phim, nên khổ nhỏ hơn sẽ khiến chúng trông lớn hơn.",
  "Softness of the taking lens, measured on the film. 0 is a perfect lens.": "Độ mềm của ống kính chụp, đo trên phim. 0 là ống kính hoàn hảo.",
  "The filter in front of the lens. Glimmerglass is the subtlest and tightest; Black Pro-Mist a concentrated, warm halo that also lifts the shadows; Pro-Mist a wider glow; CineBloom the widest, warmest bloom.":
    "Kính lọc gắn trước ống kính. Glimmerglass nhẹ và gọn nhất; Black Pro-Mist cho quầng ấm, tập trung và cũng nâng vùng tối; Pro-Mist cho quầng rộng hơn; CineBloom toả rộng và ấm nhất.",
  "The filter’s grade, as sold: 1/8, 1/4, 1/2, 1 and 2. More spreads more light into the halo, which also lifts shadows and lowers contrast.":
    "Cấp của kính lọc như khi bán: 1/8, 1/4, 1/2, 1 và 2. Cấp cao hơn toả nhiều sáng hơn vào quầng, đồng thời nâng vùng tối và giảm tương phản.",
  "How far the halo spreads from each highlight, without changing how much light it takes.":
    "Quầng toả xa bao nhiêu từ mỗi vùng sáng, không đổi lượng sáng nó lấy đi.",
  "Warms (right) or cools (left) the halo, on top of the filter’s own tint. 0 keeps the filter’s.":
    "Làm ấm (phải) hoặc lạnh (trái) quầng, cộng thêm vào sắc riêng của kính lọc. 0 giữ nguyên sắc của kính lọc.",
  "The share of diffused light kept close to each highlight. 1 is the filter’s own; the core, halo and bloom shares are balanced to add up.":
    "Phần ánh sáng khuếch tán giữ sát mỗi vùng sáng. 1 là giá trị gốc của kính lọc; phần lõi, quầng và toả sáng được cân bằng để cộng lại đủ.",
  "The share of diffused light in the mid-sized halo. 1 is the filter’s own.": "Phần ánh sáng khuếch tán trong quầng cỡ vừa. 1 là giá trị gốc của kính lọc.",
  "The share of diffused light in the wide bloom. 1 is the filter’s own.": "Phần ánh sáng khuếch tán trong vùng toả sáng rộng. 1 là giá trị gốc của kính lọc.",
  "The mid-sized halo’s radius. 1 is the filter’s own.": "Bán kính của quầng cỡ vừa. 1 là giá trị gốc của kính lọc.",
  "The wide bloom’s radius. 1 is the filter’s own.": "Bán kính của vùng toả sáng rộng. 1 là giá trị gốc của kính lọc.",
  "The film’s development contrast. 1 is normal development; higher is like pushing, lower like pulling.":
    "Tương phản khi tráng phim. 1 là tráng bình thường; cao hơn giống tráng đẩy (push), thấp hơn giống tráng kéo (pull).",
  "Contrast of the film’s fastest, most light-sensitive layer, which records the shadows.":
    "Tương phản của lớp nhanh, nhạy sáng nhất của phim, lớp ghi lại vùng tối.",
  "Contrast of the film’s medium and slow layers, which record the mid-tones and highlights.":
    "Tương phản của các lớp vừa và chậm của phim, những lớp ghi lại vùng trung tông và vùng sáng.",
  "Contrast of the film’s red-sensitive (cyan) layer alone. Uneven contrast between layers gives shadows and highlights opposite colour casts.":
    "Chỉ riêng tương phản của lớp nhạy đỏ (lục lam) của phim. Tương phản không đều giữa các lớp khiến vùng tối và vùng sáng ám màu ngược nhau.",
  "Contrast of the film’s green-sensitive (magenta) layer alone.": "Chỉ riêng tương phản của lớp nhạy xanh lá (đỏ tươi) của phim.",
  "Contrast of the film’s blue-sensitive (yellow) layer alone.": "Chỉ riêng tương phản của lớp nhạy xanh dương (vàng) của phim.",
  "Developer running out in dense, brightly exposed areas: the highlights roll off more gently, mid-grey stays put. 0 is off.":
    "Thuốc tráng cạn dần ở những vùng đặc, phơi sáng mạnh: vùng sáng chuyển êm hơn, xám trung tính giữ nguyên. 0 là tắt.",
  "How coarse the grain is, from the film’s datasheet (RMS granularity). Fine films measure about 4, coarse ones 40.":
    "Độ thô của hạt, theo datasheet của phim (độ hạt RMS). Phim hạt mịn khoảng 4, phim hạt thô khoảng 40.",
  "How evenly the crystals are spread. Higher makes the grain peak in the mid-tones and ease off in the densest areas; lower lets it keep growing into them.":
    "Mức độ phân bố đều của các tinh thể. Cao hơn khiến hạt mạnh nhất ở vùng trung tông và dịu đi ở vùng đặc nhất; thấp hơn để hạt tiếp tục tăng ở những vùng đó.",
  "The crystal size of one of the emulsion’s three sub-layers, relative to the film’s own. Larger crystals make coarser, stronger grain.":
    "Kích thước tinh thể của một trong ba lớp con của nhũ tương, so với giá trị gốc của phim. Tinh thể lớn hơn cho hạt thô và rõ hơn.",
  "How far the dye cloud around each developed crystal spreads, on the film. Visible only at high magnification.":
    "Đám thuốc nhuộm quanh mỗi tinh thể đã tráng lan xa bao nhiêu trên phim. Chỉ thấy được khi phóng to nhiều.",
  "Softens the grain after it’s drawn, in pixels. Raise it for large exports, where a crystal covers several pixels; lower it for small ones.":
    "Làm mềm hạt sau khi tạo, tính bằng điểm ảnh. Tăng lên khi xuất ảnh lớn, nơi một tinh thể phủ nhiều điểm ảnh; giảm xuống với ảnh nhỏ.",
  "Restores the sharpness the grain blur takes away, without adding noise. Too much looks crunchy; 0 is off.":
    "Lấy lại độ nét bị mất do làm mờ hạt, mà không thêm nhiễu. Quá nhiều sẽ trông gắt; 0 là tắt.",
  "The radius of that sharpening, in pixels.": "Bán kính làm nét đó, tính bằng điểm ảnh.",
  "Blur of the grain’s finest structure, in µm. Only for extreme magnification.": "Độ mờ của cấu trúc nhỏ nhất trong hạt, tính bằng µm. Chỉ dùng khi phóng to cực lớn.",
  "Size of the molecular clumps within the grain, in nm. Only for extreme magnification.": "Kích thước các cụm phân tử trong hạt, tính bằng nm. Chỉ dùng khi phóng to cực lớn.",
  "The red glow around bright highlights, from light reflecting off the back of the film base. 1 is the film’s own; films with little or no anti-halation layer glow most.":
    "Quầng đỏ quanh các vùng sáng, do ánh sáng phản xạ từ mặt sau của đế phim. 1 là giá trị gốc của phim; phim có lớp chống quầng mỏng hoặc không có sẽ toả quầng mạnh nhất.",
  "How far the halation glow spreads. 1 is the film’s own.": "Quầng sáng (halation) toả xa bao nhiêu. 1 là giá trị gốc của phim.",
  "Light scattering sideways inside the emulsion, which softens the whole frame slightly. 1 is the film’s own and the most; lower is sharper than the film.":
    "Ánh sáng tán xạ ngang trong lớp nhũ tương, làm cả khung hình mềm đi đôi chút. 1 là giá trị gốc của phim và cũng là tối đa; thấp hơn sẽ nét hơn phim gốc.",
  "How far that scatter spreads. 1 is the film’s own; above it the whole frame softens quickly.":
    "Tán xạ đó lan xa bao nhiêu. 1 là giá trị gốc của phim; cao hơn thì cả khung hình nhanh chóng mềm đi.",
  "How many times light bounces between the emulsion and the back of the base. Typically 2 or 3.":
    "Số lần ánh sáng phản xạ giữa lớp nhũ tương và mặt sau của đế phim. Thường là 2 hoặc 3.",
  "How much of the glow each bounce keeps. Lower fades the later bounces faster.":
    "Mỗi lần phản xạ giữ lại bao nhiêu quầng. Thấp hơn làm các lần phản xạ sau mờ đi nhanh hơn.",
  "Development inhibitor couplers: each colour layer holds back the others as it develops, which gives colour negative film its saturation and edge sharpness. 1 is the film’s own, 0 off.":
    "Chất ghép ức chế tráng (DIR): mỗi lớp màu kìm hãm các lớp khác khi được tráng, tạo nên độ bão hoà và độ sắc cạnh của phim âm bản màu. 1 là giá trị gốc của phim, 0 là tắt.",
  "How far the inhibitor spreads in the emulsion, in µm. Wider makes bright areas hold back development past their edges, which reads as extra clarity; 5–20 µm is the useful range.":
    "Chất ức chế lan xa bao nhiêu trong nhũ tương, tính bằng µm. Rộng hơn khiến vùng sáng kìm hãm quá trình tráng vượt ra ngoài mép của chúng, trông như tăng độ rõ; khoảng hữu ích là 5–20 µm.",
  "The length of a faint, long-range tail on that spread, in µm, which gives large bright areas a broad, gentle falloff.":
    "Độ dài của phần đuôi mờ, tầm xa trong sự lan toả đó, tính bằng µm, giúp vùng sáng lớn chuyển dịu và rộng.",
  "The share of the inhibitor in the long tail. 0 removes the tail.": "Phần chất ức chế nằm trong đuôi dài. 0 là bỏ đuôi.",
  "The density of the film base and fog (the orange mask of colour negatives). 1 is the film’s own. After changing it, use Balance Print.":
    "Mật độ của đế phim và lớp mờ (lớp mặt nạ cam của âm bản màu). 1 là giá trị gốc của phim. Sau khi đổi, hãy dùng Cân bằng bản in.",
  "Tilts the base’s density across the spectrum: right adds density in the reds and takes it from the blues, left the reverse.":
    "Làm nghiêng mật độ đế phim theo phổ: sang phải tăng mật độ ở dải đỏ và giảm ở dải xanh dương, sang trái thì ngược lại.",
  "Adds or removes cyan in the film base. 1 is neutral.": "Thêm hoặc bớt lục lam trong đế phim. 1 là trung tính.",
  "Adds or removes magenta in the film base. 1 is neutral.": "Thêm hoặc bớt đỏ tươi trong đế phim. 1 là trung tính.",
  "Adds or removes yellow in the film base. 1 is neutral.": "Thêm hoặc bớt vàng trong đế phim. 1 là trung tính.",
  "The enlarger’s exposure time. 1 is a normal print; higher prints darker, lower lighter, as with a real enlarger.":
    "Thời gian phơi sáng của máy phóng. 1 là bản in bình thường; cao hơn in tối hơn, thấp hơn in sáng hơn, như với máy phóng thật.",
  "Magenta filtration of the enlarger, in Kodak CC units from neutral. More magenta in the light makes the print greener; less makes it more magenta.":
    "Lọc đỏ tươi của máy phóng, tính bằng đơn vị CC của Kodak so với trung tính. Ánh sáng nhiều đỏ tươi hơn làm bản in xanh lá hơn; ít hơn làm bản in đỏ tươi hơn.",
  "Yellow filtration of the enlarger, in Kodak CC units from neutral. More yellow in the light makes the print bluer; less makes it more yellow.":
    "Lọc vàng của máy phóng, tính bằng đơn vị CC của Kodak so với trung tính. Ánh sáng nhiều vàng hơn làm bản in xanh dương hơn; ít hơn làm bản in vàng hơn.",
  "Prints the negative to the same mid-grey whatever its Negative exposure, as a printer would. Off, Negative exposure changes the print’s brightness, as with a fixed enlarger setting.":
    "In âm bản ra cùng một mức xám trung tính bất kể Phơi sáng âm bản, như thợ in vẫn làm. Khi tắt, Phơi sáng âm bản sẽ thay đổi độ sáng bản in, như khi giữ cố định thiết lập máy phóng.",
  "A brief, even exposure of the paper before the print: lifts the deepest shadows and lowers contrast. 0 is off.":
    "Một lần phơi sáng ngắn, đều lên giấy trước khi in: nâng vùng tối sâu nhất và giảm tương phản. 0 là tắt.",
  "Magenta filtration for the preflash alone, in Kodak CC units, to tint the lifted shadows.":
    "Lọc đỏ tươi chỉ cho preflash, tính bằng đơn vị CC của Kodak, để nhuộm màu vùng tối được nâng.",
  "Yellow filtration for the preflash alone, in Kodak CC units, to tint the lifted shadows.":
    "Lọc vàng chỉ cho preflash, tính bằng đơn vị CC của Kodak, để nhuộm màu vùng tối được nâng.",
  "The filter under the enlarger lens. Glimmerglass is the subtlest and tightest; Black Pro-Mist a concentrated, warm halo; Pro-Mist a wider glow; CineBloom the widest, warmest bloom. On a print the glow spreads from the dark areas, the negative’s brightest.":
    "Kính lọc dưới ống kính máy phóng. Glimmerglass nhẹ và gọn nhất; Black Pro-Mist cho quầng ấm, tập trung; Pro-Mist cho quầng rộng hơn; CineBloom toả rộng và ấm nhất. Trên bản in, quầng toả ra từ vùng tối, tức vùng sáng nhất của âm bản.",
  "The filter’s grade, as sold: 1/8, 1/4, 1/2, 1 and 2. More spreads more light into the halo, which softens the print and lowers its contrast.":
    "Cấp của kính lọc như khi bán: 1/8, 1/4, 1/2, 1 và 2. Cấp cao hơn toả nhiều sáng hơn vào quầng, làm bản in mềm hơn và giảm tương phản.",
  "How far the halo spreads, without changing how much light it takes.": "Quầng toả xa bao nhiêu, không đổi lượng sáng nó lấy đi.",
  "The share of diffused light kept close to its source. 1 is the filter’s own; the core, halo and bloom shares are balanced to add up.":
    "Phần ánh sáng khuếch tán giữ sát nguồn sáng. 1 là giá trị gốc của kính lọc; phần lõi, quầng và toả sáng được cân bằng để cộng lại đủ.",
  "The core’s radius. 1 is the filter’s own.": "Bán kính lõi. 1 là giá trị gốc của kính lọc.",
  "The paper’s contrast, like a paper grade. 1 is the paper’s own.": "Tương phản của giấy, như cấp giấy. 1 là giá trị gốc của giấy.",
  "Contrast of the paper’s fastest layer, which prints the photograph’s highlights.": "Tương phản của lớp nhanh nhất của giấy, lớp in ra vùng sáng của ảnh.",
  "Contrast of the paper’s medium and slow layers, which print the mid-tones and shadows.":
    "Tương phản của các lớp vừa và chậm của giấy, những lớp in ra vùng trung tông và vùng tối.",
  "Contrast of the paper’s red-sensitive (cyan) layer alone. Uneven layers give shadows and highlights opposite casts that filtration can’t fix.":
    "Chỉ riêng tương phản của lớp nhạy đỏ (lục lam) của giấy. Các lớp không đều khiến vùng tối và vùng sáng ám màu ngược nhau mà kính lọc không sửa được.",
  "Contrast of the paper’s green-sensitive (magenta) layer alone.": "Chỉ riêng tương phản của lớp nhạy xanh lá (đỏ tươi) của giấy.",
  "Contrast of the paper’s blue-sensitive (yellow) layer alone.": "Chỉ riêng tương phản của lớp nhạy xanh dương (vàng) của giấy.",
  "Developer running out in the print’s dense, dark areas: the shadows roll off more gently, mid-grey stays put. 0 is off.":
    "Thuốc tráng cạn dần ở vùng đặc, tối của bản in: vùng tối chuyển êm hơn, xám trung tính giữ nguyên. 0 là tắt.",
  "The density of the paper’s base, its whitest white. 1 is the paper’s own.": "Mật độ của đế giấy, tức màu trắng nhất của nó. 1 là giá trị gốc của giấy.",
  "Scales the cyan in the paper’s base. 1 is the paper’s own.": "Điều chỉnh lục lam trong đế giấy. 1 là giá trị gốc của giấy.",
  "Scales the magenta in the paper’s base. 1 is the paper’s own.": "Điều chỉnh đỏ tươi trong đế giấy. 1 là giá trị gốc của giấy.",
  "Scales the yellow in the paper’s base. 1 is the paper’s own.": "Điều chỉnh vàng trong đế giấy. 1 là giá trị gốc của giấy.",
  "A faint veil of room light reflecting off the print’s surface, which lifts the deepest blacks slightly.":
    "Một lớp ánh sáng phòng mờ nhạt phản chiếu trên bề mặt bản in, làm vùng đen sâu nhất sáng lên đôi chút.",
  "How unevenly the veil falls across the print, as on a textured surface.": "Lớp ánh sáng đó phủ lên bản in không đều đến mức nào, như trên bề mặt có vân.",
  "Softens the veil’s unevenness, in pixels.": "Làm dịu độ không đều của lớp ánh sáng đó, tính bằng điểm ảnh.",
  "Softness of the scanner’s lens, in pixels. 0 is off.": "Độ mềm của ống kính máy quét, tính bằng điểm ảnh. 0 là tắt.",
  "Takes the colour out of the grain, as a lab scanner’s software does: the grain keeps its texture, but its red, green and blue specks turn neutral. Colour edges stay put. 0 is off.": "Loại bỏ màu khỏi hạt, như phần mềm máy quét ở tiệm ảnh: hạt vẫn giữ kết cấu, nhưng các đốm đỏ, xanh lá và xanh dương trở nên trung tính. Các cạnh màu giữ nguyên. 0 là tắt.",
  "The radius of the scanner’s sharpening, in pixels.": "Bán kính làm nét của máy quét, tính bằng điểm ảnh.",
  "The strength of the scanner’s sharpening. 0 is off, for sharpening later in another app.":
    "Cường độ làm nét của máy quét. 0 là tắt, để làm nét sau bằng ứng dụng khác.",
  "Sets the scan’s lightest tone to White level. Off, the highlights stay where the paper puts them. Mostly for slides.":
    "Đặt tông sáng nhất của bản quét về Mức trắng. Khi tắt, vùng sáng giữ nguyên như giấy in cho ra. Chủ yếu dùng cho phim dương bản.",
  "The lightest tone with White correction on. 1 is full white.": "Tông sáng nhất khi bật Chỉnh điểm trắng. 1 là trắng hoàn toàn.",
  "Sets the scan’s darkest tone to Black level. Off, the shadows stay where the paper puts them. Mostly for slides.":
    "Đặt tông tối nhất của bản quét về Mức đen. Khi tắt, vùng tối giữ nguyên như giấy in cho ra. Chủ yếu dùng cho phim dương bản.",
  "The darkest tone with Black correction on. 0 is true black; higher lifts and fades the blacks.":
    "Tông tối nhất khi bật Chỉnh điểm đen. 0 là đen tuyệt đối; cao hơn sẽ nâng và làm nhạt vùng đen.",
  "Rolls colours the output colour space can’t hold back inside it, leaving colours within it untouched. ACES RGC is the industry standard; OKLCh, OKLrab and CAM16-UCS keep hue more evenly. Off clips them.":
    "Kéo những màu mà không gian màu đầu ra không chứa nổi về bên trong, giữ nguyên các màu đã nằm trong đó. ACES RGC là chuẩn công nghiệp; OKLCh, OKLrab và CAM16-UCS giữ sắc màu đều hơn. Tắt thì cắt bỏ chúng.",
  "Pulls the photograph’s colours that lie outside what eyes can see (possible in wide-gamut RAWs) inside, before they become spectra. Off passes them as they are.":
    "Kéo những màu của ảnh nằm ngoài vùng mắt người thấy được (có thể có trong ảnh RAW gam rộng) vào trong, trước khi chuyển thành phổ. Tắt thì giữ nguyên.",
  "Adapts the photograph’s white to the light the film was characterised in, with CAT16. Off uses CAT02.":
    "Thích ứng điểm trắng của ảnh với nguồn sáng dùng khi đo đặc tính phim, bằng CAT16. Tắt thì dùng CAT02.",
  "How each colour is turned into the spectrum of light the film is exposed to. Hanatos 2025 covers every visible colour; Mallett 2019 only sRGB, clipping the rest; Arctic 2026 is a newer method in testing; Athanor 2026, also in testing, is built from measured colour charts and skin.":
    "Cách mỗi màu được chuyển thành phổ ánh sáng chiếu lên phim. Hanatos 2025 bao phủ mọi màu nhìn thấy được; Mallett 2019 chỉ sRGB, cắt bỏ phần còn lại; Arctic 2026 là phương pháp mới đang thử nghiệm; Athanor 2026, cũng đang thử nghiệm, được dựng từ bảng màu và màu da đo thực tế.",
  "The filter’s grade, as sold: 1/8, 1/4, 1/2, 1 and 2. More spreads more light into the halo, which also lifts shadows and lowers contrast.":
    "Cấp của kính lọc như khi bán: 1/8, 1/4, 1/2, 1 và 2. Cấp cao hơn toả nhiều sáng hơn vào quầng, đồng thời nâng vùng tối và giảm tương phản.",
  "Meters the photograph and exposes the film so the metered area lands on mid-grey, as a camera's meter does. Exposure adds to it.":
    "Đo sáng ảnh và phơi sáng phim để vùng được đo rơi vào xám trung tính, như máy đo sáng của máy ảnh. Phơi sáng được cộng thêm vào đó.",
  "How long the film develops, from the times the stock was measured at. Longer gives more density and contrast.":
    "Thời gian tráng phim, chọn từ các mốc thời gian loại phim đó được đo. Lâu hơn cho mật độ và tương phản cao hơn.",
  "How long the paper develops, from the times it was measured at. Longer gives deeper blacks and more contrast.":
    "Thời gian tráng giấy in, chọn từ các mốc thời gian giấy được đo. Lâu hơn cho vùng đen sâu hơn và tương phản cao hơn.",

  // ---- Chú thích nhóm (help.js GROUPS) ----------------------------------------

  "A diffusion filter on the camera lens: highlights bloom into a soft halo.": "Kính lọc khuếch tán trên ống kính máy ảnh: vùng sáng toả thành quầng mềm.",
  "Shapes how the film develops: its contrast, per layer and per colour.": "Định hình cách phim được tráng: tương phản theo từng lớp và từng màu.",
  "The film’s silver grain, drawn from the stock’s measured granularity.": "Hạt bạc của phim, tạo theo độ hạt đo được của loại phim đó.",
  "Light scattering inside the film and bouncing back off its base: a red glow around bright highlights.":
    "Ánh sáng tán xạ trong phim và dội lại từ đế phim: quầng đỏ quanh các vùng sáng.",
  "Chemical crosstalk between the film’s colour layers: saturation and edge sharpness.":
    "Tương tác hoá học giữa các lớp màu của phim: độ bão hoà và độ sắc cạnh.",
  "The colour and density of the clear film, the orange mask of colour negatives.":
    "Màu và mật độ của phần phim trong, tức lớp mặt nạ cam của âm bản màu.",
  "Prints the negative: exposure time, colour filtration and preflash.": "In âm bản: thời gian phơi sáng, lọc màu và preflash.",
  "Shapes how the paper develops: its contrast, per layer and per colour.": "Định hình cách giấy in được tráng: tương phản theo từng lớp và từng màu.",
  "The colour and density of the paper itself, its whitest white.": "Màu và mật độ của chính tờ giấy, tức màu trắng nhất của nó.",
  "Room light reflecting off the print’s surface.": "Ánh sáng phòng phản chiếu trên bề mặt bản in.",
  "Scans the finished print: sharpness, colour noise, and black and white points.": "Quét bản in hoàn chỉnh: độ nét, nhiễu màu, điểm đen và điểm trắng.",
  "How colours enter and leave the spectral simulation.": "Cách màu đi vào và ra khỏi mô phỏng phổ.",
  "How the file’s values are read: its colour space and curve.": "Cách đọc giá trị của tệp: không gian màu và đường cong.",
  "The colour space the preview develops in.": "Không gian màu dùng để xử lý bản xem trước.",
  "A diffusion filter on the enlarger lens: the print glows softly around its shadows.":
    "Kính lọc khuếch tán trên ống kính máy phóng: bản in toả sáng dịu quanh vùng tối.",

  // ---- Chú thích kiểu viền (border.js) ----------------------------------------

  "A plain mat around the photograph.": "Một khung bo trơn quanh ảnh.",
  "A scanned 120 film frame with an irregular black edge.": "Khung phim 120 được quét, có mép đen không đều.",
  "A mat with a thin line around the photograph.": "Khung bo có đường chỉ mảnh quanh ảnh.",
  "A 35mm negative strip with the film’s edge print. Needs a 3:2 or 3:4 photograph.":
    "Dải âm bản 35mm có chữ in ở mép phim. Cần ảnh tỉ lệ 3:2 hoặc 3:4.",
  "Solid is a plain mat; Keyline adds a thin line around the photograph; Film is a scanned 120 film frame; 35mm a negative strip with the film’s edge print.":
    "Trơn là khung bo trơn; Đường chỉ thêm một đường mảnh quanh ảnh; Phim là khung phim 120 được quét; 35mm là dải âm bản có chữ in ở mép phim.",
  "Frames the photograph in a mat or a film frame. The preview always shows it; Include in export decides whether files get it.":
    "Đóng khung ảnh bằng khung bo hoặc khung phim. Bản xem trước luôn hiện viền; “Kèm khi xuất” quyết định tệp có kèm viền hay không.",
  "The mat’s width, in percent of the photograph’s long edge.": "Độ rộng khung bo, tính theo phần trăm cạnh dài của ảnh.",
  "The line’s width, in percent of the photograph’s long edge.": "Độ rộng đường chỉ, tính theo phần trăm cạnh dài của ảnh.",
  "The mat’s colour.": "Màu khung bo.",
  "The line’s colour.": "Màu đường chỉ.",
  "Adds black around the film frame, in percent of the photograph’s long edge.": "Thêm viền đen quanh khung phim, tính theo phần trăm cạnh dài của ảnh.",
  "Adds white above and below, or at the sides, so Instagram shows the whole photograph in a 3:4 portrait post.":
    "Thêm khoảng trắng phía trên và dưới, hoặc hai bên, để Instagram hiện trọn ảnh trong bài đăng dọc 3:4.",
  "Adds the border to exported photographs and saved previews.": "Thêm viền vào ảnh xuất và bản xem trước đã lưu.",

  // ---- Tỉ lệ cắt ảnh (crop.js) ------------------------------------------------

  "Square · 6×6": "Vuông · 6×6",

  // ---- Kính lọc màu và hai chú thích Phơi sáng (app.js helpFor) ---------------

  "No glass in front of the lens.": "Không gắn kính trước ống kính.",
  "Lightens foliage; darkens red lips and skin a little, for a tanned look.": "Làm sáng lá cây; làm môi đỏ và da tối đi chút, trông rám nắng.",
  "Lightens foliage and darkens the sky a little. Kind to skin outdoors.": "Làm sáng lá cây và tối trời đi chút. Hợp với da khi chụp ngoài trời.",
  "Darkens blue sky a touch so clouds stand out. The everyday filter.": "Làm trời xanh tối đi chút để mây nổi bật. Kính lọc dùng hằng ngày.",
  "Darker sky, stronger clouds, less haze. Hides freckles and blemishes.": "Trời tối hơn, mây rõ hơn, ít mù hơn. Che tàn nhang và khuyết điểm.",
  "Near-black blue sky, bright red and brick, pale skin and lips. Cuts haze hard.": "Trời xanh gần như đen, màu đỏ và gạch sáng lên, da và môi nhợt. Xuyên mù mạnh.",
  "Taking filters are made for black-and-white film. On colour film this one tints the whole photograph.":
    "Kính lọc chụp được làm cho phim đen trắng. Trên phim màu, kính này sẽ làm cả bức ảnh ám màu.",
  "Takes {stops} stop on {film}; auto exposure gives it.": "Mất {stops} stop trên {film}; phơi sáng tự động sẽ bù lại.",
  "Takes {stops} stops on {film}; auto exposure gives it.": "Mất {stops} stop trên {film}; phơi sáng tự động sẽ bù lại.",
  "Takes {stops} stop on {film}.": "Mất {stops} stop trên {film}.",
  "Takes {stops} stops on {film}.": "Mất {stops} stop trên {film}.",
  "Which colours the glass holds back. The film’s own spectral sensitivity decides how much lighter or darker each turns grey.":
    "Những màu bị kính chặn lại. Độ nhạy phổ của chính phim quyết định mỗi màu thành xám sáng hay tối đến mức nào.",
  "A coloured glass in front of the lens for black-and-white film. It changes which colours turn light or dark grey, from the film’s own spectral sensitivity, not as a tint.":
    "Kính màu gắn trước ống kính dành cho phim đen trắng. Nó thay đổi màu nào thành xám sáng hay xám tối, dựa trên độ nhạy phổ của chính phim, chứ không nhuộm màu ảnh.",
  "Brighter or darker than the match, in stops. It stays when the match changes with the film, paper or a preset.":
    "Sáng hơn hoặc tối hơn mức khớp, tính bằng stop. Giá trị giữ nguyên khi mức khớp thay đổi theo phim, giấy in hay preset.",
  "Brightens or darkens the scene before the film, in stops. Unlike Negative exposure, the print doesn’t make up for it.":
    "Làm sáng hoặc tối cảnh trước khi vào phim, tính bằng stop. Khác với Phơi sáng âm bản, bản in không bù lại.",
  "Film and paper":
    "Phim và giấy in",
  "Resize the film and paper sidebar":
    "Đổi độ rộng thanh phim và giấy in",
  "Resize the sidebar":
    "Đổi độ rộng thanh bên",
  "Drag to resize; double-click to reset":
    "Kéo để đổi độ rộng; nhấp đúp để đặt lại",
};
