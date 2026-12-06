/* Dữ liệu nhúng sẵn – TỰ SINH từ data/di-tich/can-cu-ta-thiet.json bằng tools/build-fallback.ps1. Đừng sửa tay. */
window.FALLBACK_HERITAGE_DATA_BY_ID = window.FALLBACK_HERITAGE_DATA_BY_ID || {};
window.FALLBACK_HERITAGE_DATA_BY_ID["can-cu-ta-thiet"] = {
  "schema_version": "2.0",
  "id": "can-cu-ta-thiet",
  "metadata": {
    "title": "Hồ sơ Di sản số Căn cứ Tà Thiết (Căn cứ Bộ Chỉ huy Miền)",
    "project_name": "Di sản số và văn hóa số",
    "target_audience": [
      "Học sinh THPT (đặc biệt học sinh lớp 10 thực hiện dự án STEM/STEAM)",
      "Học sinh tham gia hoạt động giáo dục di sản và về nguồn",
      "Khách tham quan phổ thông",
      "Người tìm hiểu lịch sử kháng chiến và văn hóa Đồng Nai"
    ],
    "version": "2.0",
    "research_date": "2026-12-01",
    "administrative_verification_date": "2026-12-01",
    "language": "vi",
    "supported_channels": [
      "website",
      "nfc",
      "qr_code",
      "audio_guide",
      "interactive_map",
      "quiz",
      "stem_steam_education"
    ],
    "input_baseline": {
      "source_description": "Hồ sơ xây dựng mới theo chuẩn JSON schema v2.0 của dự án Di sản số và văn hóa số (đối chiếu cấu trúc chuẩn từ data/di-tich/tran-bien-heritage-v2.json và quy ước địa danh tại LUU-Y-DON-VI-HANH-CHINH.md).",
      "audit_summary": "Đã tra cứu và đối chiếu chéo từ Cục Di sản văn hóa (dsvh.gov.vn), Cổng thông tin chính thức Khu di tích (ditichtathiet.vn), Cổng TTĐT Đồng Nai, Báo Quân đội Nhân dân, TTXVN, Thư viện Đại tướng Lê Đức Anh cùng các nghị quyết sắp xếp đơn vị hành chính năm 2025–2026. Tách bạch rõ thông tin đã xác minh (xếp hạng 1988 và 2015, các mốc tháng 04/1975, chuỗi ĐVHC 3 mốc) với các hạng mục ảnh và số liệu cần khảo sát thực địa."
    },
    "verification_status_legend": {
      "verified": "Đã xác minh từ văn bản pháp luật, cơ quan quản lý nhà nước hoặc tư liệu chính thức đáng tin cậy.",
      "corroborated": "Có nhiều nguồn độc lập hỗ trợ nhưng chưa tiếp cận được văn bản gốc hoặc hồ sơ di tích sơ cấp.",
      "unverified": "Chưa tìm thấy bằng chứng đủ mạnh để xác minh.",
      "field_verification_required": "Cần khảo sát, đo đạc hoặc đối chiếu bảng biển trực tiếp tại di tích.",
      "conflicting_sources": "Các nguồn đáng tin cậy có số liệu hoặc cách gọi khác nhau, cần trình bày song song và kiểm chứng thêm."
    }
  },
  "overview": {
    "official_name": "Căn cứ Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam (Căn cứ Tà Thiết)",
    "common_names": [
      "Căn cứ Tà Thiết",
      "Căn cứ Bộ Chỉ huy Miền",
      "Rừng Chính phủ"
    ],
    "historical_names": [
      "Căn cứ Quân ủy – Bộ Chỉ huy các lực lượng vũ trang Quân giải phóng miền Nam Việt Nam (Cơ quan B2)",
      "Khu rừng sóc Tà Thiết"
    ],
    "historical_location": {
      "at_founding_1715": {
        "text": "Khu rừng già quanh sóc Tà Thiết, dọc hai bờ Đông – Tây suối Khơlay, xã Lộc Thành, huyện Lộc Ninh, tỉnh Bình Phước (vùng giải phóng từ 07/04/1972; từ đầu năm 1973 xây dựng làm căn cứ Bộ Chỉ huy Miền)",
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-03",
          "SRC-09"
        ],
        "note": "Tên khóa JSON giữ nguyên theo schema v2.0 để tương thích trình hiển thị; bối cảnh lịch sử của Căn cứ Tà Thiết bắt đầu từ giai đoạn 1972–1973."
      },
      "before_2025_07_01": {
        "text": "Ấp Cần Dực, xã Lộc Thành, huyện Lộc Ninh, tỉnh Bình Phước",
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-13"
        ]
      }
    },
    "current_location": {
      "ward": "Xã Lộc Thành",
      "city": "Thành phố Đồng Nai",
      "governance_model": "Thành phố trực thuộc Trung ương (mô hình chính quyền 2 cấp: Thành phố -> Xã/Phường, bỏ cấp huyện)",
      "full_address": "Xã Lộc Thành, thành phố Đồng Nai",
      "street_access_note": "Tọa lạc tại khu vực ấp Cần Dực, xã Lộc Thành (tiếp cận từ trục Quốc lộ 13 qua khu vực phường Lộc Ninh rẽ vào đường liên xã Lộc Thành); khoảng cách chi tiết từ trung tâm thành phố và biển chỉ dẫn địa danh mới cần khảo sát thực địa.",
      "street_access_verification_status": "field_verification_required",
      "merged_from_wards_2025": [
        "Xã Lộc Thành (cũ)",
        "Xã Lộc Thịnh"
      ],
      "administrative_chain": [
        {
          "period": "Trước ngày 01/07/2025",
          "unit": "Ấp Cần Dực, xã Lộc Thành, huyện Lộc Ninh, tỉnh Bình Phước",
          "note": "Địa danh cũ trước khi hợp nhất tỉnh Bình Phước với tỉnh Đồng Nai và bỏ cấp huyện.",
          "verification_status": "verified",
          "source_ids": [
            "SRC-02",
            "SRC-13"
          ]
        },
        {
          "period": "Từ ngày 01/07/2025 đến trước ngày 30/04/2026",
          "unit": "Xã Lộc Thành, tỉnh Đồng Nai",
          "legal_basis": "Nghị quyết số 1662/NQ-UBTVQH15 ngày 16/06/2025 của Ủy ban Thường vụ Quốc hội (khoản 43 Điều 1, hiệu lực từ 01/07/2025), hợp nhất toàn bộ diện tích tự nhiên và quy mô dân số của xã Lộc Thịnh và xã Lộc Thành (cũ) thành xã Lộc Thành mới trực thuộc tỉnh Đồng Nai sau sáp nhập tỉnh và bỏ cấp huyện.",
          "verification_status": "verified",
          "source_ids": [
            "SRC-05"
          ]
        },
        {
          "period": "Từ ngày 30/04/2026 đến nay",
          "unit": "Xã Lộc Thành, thành phố Đồng Nai",
          "legal_basis": "Nghị quyết số 30/2026/QH16 ngày 24/04/2026 của Quốc hội khóa XVI (hiệu lực từ 30/04/2026) thành lập thành phố Đồng Nai trực thuộc Trung ương; đối chiếu Nghị quyết số 237/NQ-UBTVQH16 ngày 14/04/2026 (hiệu lực từ 30/04/2026) nâng cấp 10 xã lên phường (trong đó có phường Lộc Ninh giáp xã Lộc Thành), xã Lộc Thành vẫn giữ nguyên là xã trực thuộc thành phố Đồng Nai.",
          "verification_status": "verified",
          "source_ids": [
            "SRC-06",
            "SRC-07"
          ]
        }
      ],
      "verified_at": "2026-12-01"
    },
    "heritage_classification": {
      "type": "Di tích lịch sử",
      "level": "Di tích Quốc gia đặc biệt",
      "ranking_year": 2015,
      "ranking_date": "2015-12-23",
      "legal_decision": "Quyết định số 2367/QĐ-TTg ngày 23/12/2015 của Thủ tướng Chính phủ xếp hạng Di tích lịch sử Căn cứ Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam (Căn cứ Tà Thiết) là Di tích quốc gia đặc biệt (trước đó được Bộ Văn hóa xếp hạng Di tích lịch sử cấp Quốc gia theo Quyết định số 1288/VH-QĐ ngày 16/11/1988).",
      "verification_status": "verified",
      "source_ids": [
        "SRC-02",
        "SRC-03",
        "SRC-04"
      ]
    },
    "managing_agency": {
      "name": "UBND xã Lộc Thành (phối hợp chuyên môn với hệ thống Bảo tàng – Di tích trực thuộc Sở Văn hóa, Thể thao và Du lịch thành phố Đồng Nai)",
      "legal_basis": "Trước sáp nhập năm 2025, di tích do Ban Quản lý khu di tích (thuộc Bảo tàng tỉnh Bình Phước sau khi sáp nhập Ban Quản lý di tích vào Bảo tàng tỉnh, trực thuộc Sở VHTTDL Bình Phước) trực tiếp vận hành; sau sắp xếp ĐVHC 2025–2026, Cổng TTĐT Đồng Nai và báo chí địa phương năm 2026 ghi nhận UBND xã Lộc Thành được giao trực tiếp quản lý, bảo tồn và khai thác khu di tích.",
      "verification_status": "verified",
      "post_2026_restructuring_note": "Cần kiểm chứng trực tiếp văn bản phân cấp phối hợp nghiệp vụ bảo tồn di tích Quốc gia đặc biệt giữa UBND xã Lộc Thành và Sở Văn hóa, Thể thao và Du lịch thành phố Đồng Nai sau mốc 30/04/2026.",
      "post_2026_verification_status": "field_verification_required",
      "source_ids": [
        "SRC-07",
        "SRC-13",
        "SRC-14",
        "SRC-15"
      ]
    },
    "area_and_scale": {
      "summary": "Tổng diện tích khoanh vùng bảo tồn và quy hoạch khoảng 3.500 ha giữa không gian rừng tự nhiên (một số nguồn ghi nhận khoảng 3.000–3.500 ha hoặc đề cập phạm vi khu vực lâm phần – căn cứ lõi khoảng 16 km² tương đương 1.600 ha); các hạng mục tiêu biểu như nhà làm việc rộng khoảng 65,8 m² (254,8 m² gồm cả giao thông hào), Bếp Hoàng Cầm rộng 109,2 m² (990 m² gồm cả giao thông hào).",
      "verification_status": "conflicting_sources",
      "source_ids": [
        "SRC-02",
        "SRC-08",
        "SRC-11"
      ]
    },
    "introductions": {
      "ultra_short": {
        "text": "Ẩn mình dưới tán rừng xã Lộc Thành, thành phố Đồng Nai, Căn cứ Tà Thiết là đại bản doanh cuối cùng của Bộ Chỉ huy Miền giai đoạn 1973–1975. Nơi đây từng quy tụ các lãnh đạo chủ chốt như Phạm Hùng, Trần Văn Trà, Lê Đức Anh, Nguyễn Thị Định, Trần Độ và là nơi công bố thành lập Bộ Chỉ huy Chiến dịch Hồ Chí Minh tháng 04/1975, được xếp hạng Di tích Quốc gia đặc biệt năm 2015.",
        "word_count": 82,
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-03",
          "SRC-05",
          "SRC-06",
          "SRC-09"
        ]
      },
      "website_intro": {
        "text": "Căn cứ Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam — thường gọi là Căn cứ Tà Thiết hay \"Rừng Chính phủ\" — tọa lạc tại xã Lộc Thành, thành phố Đồng Nai (trước ngày 01/07/2025 là xã Lộc Thành, huyện Lộc Ninh, tỉnh Bình Phước). Sau khi huyện Lộc Ninh được giải phóng năm 1972 và Hiệp định Paris được ký kết đầu năm 1973, Trung ương Cục và Bộ Chỉ huy Miền đã dời cơ quan đầu não từ khu vực Tây Ninh về vùng rừng Tà Thiết ven suối Khơlay. Giữa cánh rừng già gần điểm cuối đường Trường Sơn, các nhà làm việc, hầm giao ban, hội trường và Bếp Hoàng Cầm được dựng bán âm, lợp lá trung quân chống cháy. Tháng 04/1975, tại đây diễn ra những cuộc họp lịch sử thành lập Bộ Chỉ huy Chiến dịch Hồ Chí Minh. Di tích được xếp hạng Di tích Quốc gia đặc biệt năm 2015.",
        "word_count": 162,
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-03",
          "SRC-05",
          "SRC-06",
          "SRC-09",
          "SRC-10"
        ]
      },
      "in_depth": {
        "text": "Trong lịch sử kháng chiến chống Mỹ cứu nước, Căn cứ Tà Thiết giữ vị trí đặc biệt là cơ quan đầu não quân sự – chính trị cuối cùng và có quy mô lớn nhất của Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam (cơ quan B2). Ngay sau khi huyện Lộc Ninh được giải phóng ngày 07/04/1972 và Hiệp định Paris được ký kết đầu năm 1973, Trung ương Cục cùng Bộ Tư lệnh Miền quyết định chuyển cơ quan chỉ huy từ vùng Sóc Con Trăng (Tây Ninh) về khu rừng già quanh sóc Tà Thiết, xã Lộc Thành. Nằm liền kề điểm cuối tuyến đường vận tải chiến lược Trường Sơn (đường 559), Tà Thiết hội tụ địa thế kín đáo dưới tán rừng cổ thụ, bụi le dày đặc và nguồn nước suối Khơlay dồi dào, thuận lợi tiếp nhận sức người, sức của từ hậu phương miền Bắc.\n\nCấu trúc căn cứ được tổ chức thành vòng trong và vòng ngoài liên hoàn: vòng trong bố trí các cơ quan Bộ Tư lệnh Miền, Cục Tham mưu, Cục Chính trị, Hậu cần và nơi ở, làm việc của các đồng chí Phạm Hùng, Trần Văn Trà, Lê Đức Anh, Nguyễn Thị Định, Trần Độ; vòng ngoài là trường huấn luyện, bệnh xá, kho tàng và mạng lưới phòng vệ. Toàn bộ lán trại đều xây dựng bán âm bằng gỗ rừng, tre nứa và lợp lá trung quân — loại lá bền và khó bắt lửa — kết nối qua hệ thống giao thông hào, hầm chữ A, hầm giao ban và Bếp Hoàng Cầm giấu khói. Đỉnh cao lịch sử diễn ra vào tháng 04/1975 khi các đồng chí Phạm Hùng, Văn Tiến Dũng và Lê Đức Thọ họp bàn, công bố Nghị quyết thành lập Bộ Chỉ huy Chiến dịch giải phóng Sài Gòn – Gia Định (08/04/1975) và nhận điện mật đổi tên thành Chiến dịch Hồ Chí Minh (14/04/1975). Được xếp hạng Di tích Quốc gia năm 1988 và Di tích Quốc gia đặc biệt theo Quyết định số 2367/QĐ-TTg ngày 23/12/2015, căn cứ ngày nay có thêm Đền tưởng niệm, Đài tưởng niệm và Nhà truyền thống phục vụ học tập lịch sử.",
        "word_count": 376,
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-03",
          "SRC-04",
          "SRC-08",
          "SRC-09",
          "SRC-10",
          "SRC-11",
          "SRC-12"
        ]
      }
    },
    "key_highlights": [
      "Là cơ quan đầu não chiến lược cuối cùng của Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam (1973–1975), còn gọi là 'Rừng Chính phủ'.",
      "Nơi ở, làm việc và chỉ đạo của các lãnh đạo chủ chốt: Phạm Hùng, Thượng tướng Trần Văn Trà, Đại tướng Lê Đức Anh, Thiếu tướng Nguyễn Thị Định, Thượng tướng Trần Độ.",
      "Địa điểm diễn ra hội nghị công bố thành lập Bộ Chỉ huy Chiến dịch giải phóng Sài Gòn – Gia Định (08/04/1975) và tiếp nhận điện mật đổi tên thành Chiến dịch Hồ Chí Minh (14/04/1975).",
      "Kiến trúc quân sự dã chiến độc đáo giữa rừng già: công trình nửa chìm nửa nổi, mái lợp lá trung quân khó bắt lửa, nối kết bằng giao thông hào, hầm chữ A và Bếp Hoàng Cầm tản khói.",
      "Được xếp hạng Di tích lịch sử cấp Quốc gia năm 1988 và nâng hạng Di tích Quốc gia đặc biệt năm 2015."
    ],
    "why_worth_exploring": [
      "Giúp học sinh hình dung trực tiếp nghệ thuật tổ chức căn cứ quân sự dưới tán rừng: cách ngụy trang, phòng tránh không kích và đảm bảo sinh hoạt bí mật giữa chiến tranh.",
      "Kết nối bài học Lịch sử về Chiến dịch Hồ Chí Minh mùa Xuân 1975 với không gian thật nơi các quyết sách chiến lược được ban hành.",
      "Minh họa sinh động mối quan hệ giữa di sản lịch sử cách mạng với công tác bảo tồn hệ sinh thái rừng tự nhiên và chuyển đổi địa giới hành chính 2025–2026."
    ],
    "before_you_visit": [
      "Khu di tích nằm trong không gian rừng bảo vệ rộng lớn và có Đền tưởng niệm trang nghiêm; cần mặc trang phục gọn gàng, lịch sự, mang giày đế thấp dễ đi bộ.",
      "Chuẩn bị nước uống cá nhân, mũ nón và thuốc chống côn trùng khi di chuyển qua các tuyến đường rừng nối các nhà làm việc và hầm hào.",
      "Tuyệt đối không mang chất dễ cháy nổ vào khu vực rừng căn cứ, giữ gìn cảnh quan tự nhiên và không xả rác.",
      "Do khung giờ mở cửa cố định và phí xe điện nội khu có thể thay đổi theo lịch tiếp đoàn, các đoàn học sinh nên liên hệ trước Ban quản lý qua số 0271 3 707 868 để xác nhận."
    ]
  },
  "historical_timeline": [
    {
      "id": "HIST-01",
      "year_or_period": "1961–1972",
      "exact_date": "1972-04-07",
      "title": "Tiền đề hình thành: Giải phóng Lộc Ninh và vùng căn cứ mới",
      "content": "Từ năm 1961, Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam (Bộ Chỉ huy Miền / Cơ quan B2) chỉ đạo chiến trường miền Nam từ nhiều căn cứ tại Tây Ninh (như Sóc Con Trăng, Chiến khu Dương Minh Châu). Ngày 07/04/1972, Lộc Ninh trở thành huyện giải phóng đầu tiên của miền Nam, mở rộng vùng hậu cứ liên hoàn gắn với tuyến đường Trường Sơn.",
      "historical_context": "Thắng lợi của chiến dịch Nguyễn Huệ năm 1972 tạo ra vùng giải phóng rộng lớn ở Bắc miền Đông Nam Bộ, kết nối thông suốt đường chi viện từ miền Bắc vào.",
      "significance": "Tạo điều kiện địa chiến lược an toàn để chuyển cơ quan đầu não Bộ Chỉ huy Miền về khu vực rừng Tà Thiết ở xã Lộc Thành.",
      "impact_on_site": "Định hình vị trí địa lý của căn cứ tại điểm cuối tuyến chi viện chiến lược Trường Sơn (đường 559).",
      "verification_status": "verified",
      "source_ids": [
        "SRC-02",
        "SRC-09",
        "SRC-10"
      ]
    },
    {
      "id": "HIST-02",
      "year_or_period": "1973",
      "exact_date": null,
      "title": "Chuyển Bộ Chỉ huy Miền về xây dựng Căn cứ Tà Thiết",
      "content": "Sau khi Hiệp định Paris được ký kết (27/01/1973), Trung ương Cục và Bộ Tư lệnh Miền quyết định dời cơ quan đầu não từ Sóc Con Trăng (Tây Ninh) về khu rừng già quanh sóc Tà Thiết, xã Lộc Thành, tổ chức xây dựng căn cứ quy mô lớn dọc hai bờ suối Khơlay.",
      "historical_context": "Cục diện mới sau Hiệp định Paris đòi hỏi một đại bản doanh đủ rộng, kín đáo và gần trục tiếp nhận lực lượng, vũ khí chi viện để chuẩn bị cho các bước ngoặt chiến lược.",
      "significance": "Biến khu rừng Tà Thiết thành 'trái tim' của cách mạng miền Nam và được cán bộ, nhân dân gọi là 'Rừng Chính phủ'.",
      "impact_on_site": "Hình thành hệ thống công trình vòng trong và vòng ngoài gồm nhà làm việc lãnh đạo, hội trường, hầm giao ban, hầm chữ A và Bếp Hoàng Cầm lợp lá trung quân.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-02",
        "SRC-09",
        "SRC-10"
      ]
    },
    {
      "id": "HIST-03",
      "year_or_period": "1973–1974",
      "exact_date": null,
      "title": "Trung tâm chỉ huy và tổ chức Đại hội thi đua toàn Miền",
      "content": "Trong hai năm 1973–1974, các cơ quan Bộ Tư lệnh Miền, Cục Tham mưu, Cục Chính trị và Hậu cần vận hành ổn định tại Tà Thiết dưới sự lãnh đạo của các đồng chí Phạm Hùng, Trần Văn Trà, Lê Đức Anh, Nguyễn Thị Định và Trần Độ; đồng thời tổ chức nhiều hội nghị lớn như Đại hội Anh hùng, chiến sĩ thi đua toàn Miền lần thứ III.",
      "historical_context": "Quân và dân miền Nam củng cố lực lượng, đánh bại các cuộc lấn chiếm bình định và chuẩn bị thế trận tổng tiến công.",
      "significance": "Khẳng định sức sống bền bỉ và khả năng bảo mật tuyệt đối của căn cứ đầu não B2 giữa vùng rừng miền Đông.",
      "impact_on_site": "Gắn liền tên tuổi từng khu nhà làm việc và hội trường ngầm với hoạt động của các lãnh đạo Bộ Chỉ huy Miền.",
      "verification_status": "corroborated",
      "source_ids": [
        "SRC-02",
        "SRC-09",
        "SRC-11"
      ]
    },
    {
      "id": "HIST-04",
      "year_or_period": "1975 (03/04)",
      "exact_date": "1975-04-03",
      "title": "Hội nghị quán triệt Chỉ thị Bộ Chính trị về giải phóng Sài Gòn",
      "content": "Tại Căn cứ Tà Thiết, đồng chí Phạm Hùng — Bí thư Trung ương Cục miền Nam, Chính ủy Bộ Chỉ huy Miền — chủ trì làm việc với đoàn cán bộ Bộ Tổng Tham mưu do Đại tướng Văn Tiến Dũng dẫn đầu để quán triệt Chỉ thị của Bộ Chính trị về quyết tâm và phương án tổng tiến công giải phóng Sài Gòn – Gia Định.",
      "historical_context": "Sau thắng lợi giòn giã ở Tây Nguyên và Huế – Đà Nẵng tháng 03/1975, thời cơ giải phóng hoàn toàn miền Nam trước mùa mưa đã chín muồi.",
      "significance": "Thống nhất ý chí và kế hoạch tác chiến chiến lược giữa Trung ương với chiến trường B2 ngay tại đại bản doanh Tà Thiết.",
      "impact_on_site": "Khởi đầu chuỗi sự kiện lịch sử tháng 04/1975 làm nên giá trị cốt lõi của di tích.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-09",
        "SRC-10",
        "SRC-12"
      ]
    },
    {
      "id": "HIST-05",
      "year_or_period": "1975 (08/04)",
      "exact_date": "1975-04-08",
      "title": "Phổ biến Nghị quyết thành lập Bộ Chỉ huy Chiến dịch giải phóng Sài Gòn – Gia Định",
      "content": "Tại Hội trường Bộ Chỉ huy Miền ở Căn cứ Tà Thiết, đồng chí Lê Đức Thọ — Ủy viên Bộ Chính trị, đại diện Bộ Chính trị — trực tiếp phổ biến Nghị quyết thành lập Bộ Chỉ huy Chiến dịch giải phóng Sài Gòn – Gia Định (với Đại tướng Văn Tiến Dũng làm Tư lệnh, đồng chí Phạm Hùng làm Chính ủy; các Phó Tư lệnh gồm Trần Văn Trà, Lê Đức Anh, Lê Trọng Tấn, Đinh Đức Thiện).",
      "historical_context": "Cần một cơ quan chỉ huy thống nhất ở cấp chiến dịch để điều hành 5 cánh quân hợp đồng binh chủng tiến vào trung tâm đầu não chính quyền Sài Gòn.",
      "significance": "Chính thức thiết lập bộ máy chỉ huy trận quyết chiến chiến lược cuối cùng ngay trên đất Tà Thiết.",
      "impact_on_site": "Hội trường và Hầm giao ban trở thành chứng tích trực tiếp của giờ phút lịch sử trọng đại.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-09",
        "SRC-10",
        "SRC-12"
      ]
    },
    {
      "id": "HIST-06",
      "year_or_period": "1975 (14/04)",
      "exact_date": "1975-04-14",
      "title": "Đổi tên thành Chiến dịch Hồ Chí Minh và phát lệnh Tổng tiến công",
      "content": "Ngày 14/04/1975, tại Căn cứ Tà Thiết, Bộ Chỉ huy Chiến dịch tiếp nhận điện mật số 37/TK do Tổng Bí thư Lê Duẩn thay mặt Bộ Chính trị ký, nhất trí theo đề nghị từ chiến trường đổi tên chiến dịch thành Chiến dịch Hồ Chí Minh. Từ đây, mệnh lệnh hành quân của 5 cánh quân thần tốc được phát đi, dẫn tới thắng lợi trọn vẹn ngày 30/04/1975.",
      "historical_context": "Tên gọi Chiến dịch Hồ Chí Minh cổ vũ mạnh mẽ tinh thần quyết thắng của toàn quân, toàn dân trước giờ tổng công kích.",
      "significance": "Ghi dấu Căn cứ Tà Thiết là nơi khai sinh tên gọi và phát lệnh Chiến dịch Hồ Chí Minh lịch sử.",
      "impact_on_site": "Tạo nên danh xưng bất tử của căn cứ trong ký ức lịch sử dân tộc.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-09",
        "SRC-12"
      ]
    },
    {
      "id": "HIST-07",
      "year_or_period": "1988",
      "exact_date": "1988-11-16",
      "title": "Xếp hạng Di tích lịch sử cấp Quốc gia",
      "content": "Ngày 16/11/1988, Bộ Văn hóa ban hành Quyết định số 1288/VH-QĐ (một số tư liệu ghi 1288-VH/QĐ) xếp hạng Căn cứ Quân ủy – Bộ Chỉ huy các lực lượng vũ trang Quân giải phóng miền Nam Việt Nam (Căn cứ Tà Thiết) là Di tích lịch sử cấp Quốc gia.",
      "historical_context": "Sau ngày đất nước thống nhất, công tác khảo sát, khoanh vùng bảo vệ và phục dựng các chứng tích chiến khu miền Đông được nhà nước ưu tiên triển khai.",
      "significance": "Thiết lập hành lang pháp lý bảo vệ cấp Quốc gia đầu tiên đối với quần thể căn cứ rừng Tà Thiết.",
      "impact_on_site": "Thúc đẩy phục dựng các nhà làm việc của lãnh đạo, hầm giao ban, hội trường và Bếp Hoàng Cầm theo đúng vị trí gốc.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-04",
        "SRC-09"
      ]
    },
    {
      "id": "HIST-08",
      "year_or_period": "2015",
      "exact_date": "2015-12-23",
      "title": "Xếp hạng Di tích Quốc gia đặc biệt",
      "content": "Thủ tướng Chính phủ ký Quyết định số 2367/QĐ-TTg ngày 23/12/2015 xếp hạng Di tích lịch sử Căn cứ Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam (Căn cứ Tà Thiết) là Di tích Quốc gia đặc biệt.",
      "historical_context": "Thuộc đợt xếp hạng lần thứ 6 các di tích tiêu biểu có giá trị đặc biệt cấp quốc gia của Việt Nam.",
      "significance": "Khẳng định tầm vóc lịch sử hàng đầu của Căn cứ Tà Thiết trong hệ thống di sản cách mạng Việt Nam.",
      "impact_on_site": "Mở ra giai đoạn đầu tư dự án bảo tồn, tôn tạo và xây dựng mới các công trình tưởng niệm quy mô lớn.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-02",
        "SRC-03"
      ]
    },
    {
      "id": "HIST-09",
      "year_or_period": "2017–2019",
      "exact_date": "2019-03-01",
      "title": "Tôn tạo và khánh thành Đền tưởng niệm, Đài tưởng niệm và hạ tầng tham quan",
      "content": "Dự án bảo tồn, tôn tạo Khu di tích Quốc gia đặc biệt Căn cứ Tà Thiết triển khai qua các giai đoạn: khánh thành giai đoạn 1 vào tháng 03/2017, khánh thành Đài tưởng niệm tháng 09/2017 và khánh thành toàn bộ dự án tôn tạo (Đền thờ/Đền tưởng niệm, Nhà truyền thống – trưng bày, đường nội bộ) vào tháng 03/2019.",
      "historical_context": "Đáp ứng nhu cầu tri ân anh hùng liệt sĩ, số hóa trưng bày tư liệu và đón các đoàn về nguồn, học tập lịch sử.",
      "significance": "Kết hợp hài hòa giữa không gian căn cứ kháng chiến mộc mạc dưới tán rừng với khu tưởng niệm – giáo dục trang nghiêm.",
      "impact_on_site": "Hoàn thiện diện mạo khu di tích hiện nay phục vụ tham quan bằng đi bộ và xe điện.",
      "verification_status": "corroborated",
      "source_ids": [
        "SRC-08",
        "SRC-16"
      ]
    },
    {
      "id": "HIST-10",
      "year_or_period": "2025–2026",
      "exact_date": "2026-04-30",
      "title": "Cập nhật đơn vị hành chính sang Xã Lộc Thành, Thành phố Đồng Nai",
      "content": "Từ 01/07/2025, theo Nghị quyết số 1662/NQ-UBTVQH15 (16/06/2025), tỉnh Bình Phước hợp nhất với tỉnh Đồng Nai, bỏ cấp huyện, đồng thời xã Lộc Thành (cũ) và xã Lộc Thịnh hợp nhất thành xã Lộc Thành mới. Từ 30/04/2026, theo Nghị quyết số 30/2026/QH16 (24/04/2026), Thành phố Đồng Nai trực thuộc Trung ương được thành lập; đối chiếu Nghị quyết số 237/NQ-UBTVQH16, xã Lộc Thành vẫn là xã trực thuộc thành phố Đồng Nai (giáp phường Lộc Ninh).",
      "historical_context": "Nằm trong cuộc cải cách sắp xếp đơn vị hành chính hai cấp (Thành phố -> Xã/Phường) trên phạm vi cả nước giai đoạn 2025–2026.",
      "significance": "UBND xã Lộc Thành trực tiếp tham gia quản lý, bảo tồn và tổ chức các sự kiện văn hóa – về nguồn tại di tích trong cơ cấu hành chính mới.",
      "impact_on_site": "Địa chỉ hành chính hiện hành của di tích trên hồ sơ số chuyển từ xã Lộc Thành, huyện Lộc Ninh, tỉnh Bình Phước sang xã Lộc Thành, thành phố Đồng Nai.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-05",
        "SRC-06",
        "SRC-07",
        "SRC-14"
      ]
    }
  ],
  "heritage_values": [
    {
      "id": "VAL-01",
      "category": "Giá trị lịch sử",
      "title": "Đại bản doanh phát lệnh Chiến dịch Hồ Chí Minh mùa Xuân 1975",
      "argument": "Từ đầu năm 1973 đến tháng 04/1975, Căn cứ Tà Thiết là cơ quan đầu não quân sự – chính trị cao nhất của Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam (cơ quan B2). Nơi đây chứng kiến cuộc họp của Bộ Chỉ huy Miền với đoàn Bộ Tổng Tham mưu (03/04/1975), lễ công bố Nghị quyết thành lập Bộ Chỉ huy Chiến dịch giải phóng Sài Gòn – Gia Định (08/04/1975) và sự kiện tiếp nhận điện mật đổi tên thành Chiến dịch Hồ Chí Minh (14/04/1975), mở đường tới thắng lợi thống nhất đất nước ngày 30/04/1975.",
      "observable_evidence": [
        "Hội trường Bộ Chỉ huy Miền và Hầm giao ban nơi diễn ra các cuộc họp chiến lược tháng 04/1975",
        "Nhà ở và làm việc của các đồng chí Phạm Hùng, Trần Văn Trà, Lê Đức Anh, Nguyễn Thị Định, Trần Độ"
      ],
      "verification_status": "verified",
      "source_ids": [
        "SRC-02",
        "SRC-09",
        "SRC-12"
      ]
    },
    {
      "id": "VAL-02",
      "category": "Giá trị kiến trúc quân sự",
      "title": "Nghệ thuật kiến trúc bán âm, ngụy trang rừng già và Bếp Hoàng Cầm",
      "argument": "Để tồn tại an toàn trước máy bay trinh sát và pháo kích, các công trình ở vòng trong Căn cứ Tà Thiết được bố trí phân tán cách nhau từ 50 m đến 200 m dưới tán cây cổ thụ và bụi le, thiết kế theo lối nửa chìm nửa nổi bằng cột cây rừng, vách tre nứa và mái lợp lá trung quân có độ bền cao, khó bắt lửa. Mạng lưới giao thông hào, hầm chữ A cùng Bếp Hoàng Cầm dẫn khói lan tỏa âm dưới đất thể hiện trình độ kỹ thuật quân sự dã chiến sáng tạo của quân dân ta.",
      "observable_evidence": [
        "Mái lợp lá trung quân trên các nhà làm việc, hội trường và hầm giao ban",
        "Hệ thống giao thông hào nối nhà làm việc với hầm chữ A",
        "Đường rãnh dẫn khói tản ra xa tại khu vực Bếp Hoàng Cầm"
      ],
      "verification_status": "verified",
      "source_ids": [
        "SRC-02",
        "SRC-08",
        "SRC-11"
      ]
    },
    {
      "id": "VAL-03",
      "category": "Giá trị sinh thái và địa chiến lược",
      "title": "Sự gắn kết giữa căn cứ cách mạng, suối Khơlay và hệ sinh thái rừng Lộc Thành",
      "argument": "Việc lựa chọn sóc Tà Thiết dọc suối Khơlay sau khi Lộc Ninh giải phóng không ngẫu nhiên: khu rừng nguyên sinh rộng hàng nghìn hecta vừa che phủ an toàn cho bộ máy đầu não, vừa cung cấp nước sinh hoạt và vật liệu tại chỗ (gỗ rừng, tre le, lá trung quân), đồng thời nằm sát điểm cuối đường Trường Sơn để tiếp nhận chi viện từ miền Bắc. Ngày nay, bảo tồn di tích gắn chặt với bảo vệ thảm rừng tự nhiên.",
      "observable_evidence": [
        "Không gian rừng cây tự nhiên và suối Khơlay bao quanh khu căn cứ",
        "Cây trung quân mọc trong vùng rừng địa phương cung cấp lá lợp mái"
      ],
      "verification_status": "corroborated",
      "source_ids": [
        "SRC-02",
        "SRC-08",
        "SRC-10"
      ]
    },
    {
      "id": "VAL-04",
      "category": "Giá trị giáo dục truyền thống",
      "title": "Địa chỉ đỏ giáo dục lịch sử và tư duy phân tích địa danh hành chính",
      "argument": "Với học sinh lớp 10 thực hiện dự án Di sản số và văn hóa số, Căn cứ Tà Thiết vừa giúp củng cố kiến thức về Chiến dịch Hồ Chí Minh 1975, vừa rèn kỹ năng phân biệt ranh giới lịch sử – hành chính qua 3 mốc thời gian (trước 01/07/2025 thuộc huyện Lộc Ninh, tỉnh Bình Phước; từ 01/07/2025 thuộc xã Lộc Thành, tỉnh Đồng Nai; từ 30/04/2026 thuộc xã Lộc Thành, thành phố Đồng Nai, phân biệt với phường Lộc Ninh kế cận).",
      "observable_evidence": [
        "Nhà truyền thống – Phòng trưng bày tư liệu và Đền tưởng niệm phục vụ sinh hoạt về nguồn",
        "Hồ sơ văn bản hành chính 2025–2026 gắn với xã Lộc Thành"
      ],
      "verification_status": "verified",
      "source_ids": [
        "SRC-05",
        "SRC-06",
        "SRC-07",
        "SRC-14"
      ]
    },
    {
      "id": "VAL-05",
      "category": "Giá trị nhân văn và bình đẳng giới",
      "title": "Dấu ấn lãnh đạo tập thể và hình ảnh nữ tướng Nguyễn Thị Định tại đại bản doanh",
      "argument": "Sự hiện diện của nhà ở và làm việc của Thiếu tướng Nguyễn Thị Định (Ba Định) — Phó Tư lệnh Quân giải phóng miền Nam Việt Nam, nữ tướng duy nhất của Quân đội nhân dân Việt Nam trong kháng chiến chống Mỹ — ngay trong cụm lãnh đạo Bộ Chỉ huy Miền bên cạnh Phạm Hùng, Trần Văn Trà, Lê Đức Anh, Trần Độ cho thấy vai trò nổi bật của phụ nữ Việt Nam ở cấp hoạch định chiến lược quân sự.",
      "observable_evidence": [
        "Khu nhà ở và làm việc của Thiếu tướng Nguyễn Thị Định được bảo tồn trong cụm di tích vòng trong"
      ],
      "verification_status": "verified",
      "source_ids": [
        "SRC-02",
        "SRC-09",
        "SRC-11"
      ]
    }
  ],
  "architecture": [
    {
      "id": "ARCH-01",
      "name": "Không gian rừng căn cứ Tà Thiết, suối Khơlay và hệ thống giao thông hào – Hầm chữ A",
      "other_names": [
        "Rừng Chính phủ",
        "Khu vực vòng trong ven suối Khơlay",
        "Hệ thống hầm hào phòng thủ"
      ],
      "relative_position_on_axis": "Bao phủ toàn bộ khu vực vòng trong và vòng ngoài của di tích dọc hai bờ Đông – Tây suối Khơlay.",
      "role_in_complex": "Tạo lớp che chắn tự nhiên chống trinh sát trên không và mạng lưới di chuyển, trú ẩn an toàn cho toàn bộ cơ quan đầu não.",
      "architectural_form": "Quần thể công sự dã chiến phân tán dưới tán rừng nguyên sinh; các công trình cách nhau từ 50 m đến 200 m, nối với nhau bằng giao thông hào và hầm chữ A.",
      "structure_and_materials": "Đào âm trong nền đất tự nhiên, gia cố bằng khung gỗ rừng hình chữ A, phủ đất và ngụy trang bằng thảm thực vật, bụi le và cây cổ thụ.",
      "roof_columns_doors_decor": "Hầm chữ A dựng kèo gỗ rừng ghép chéo chịu lực, phủ nhiều lớp đất và lá ngụy trang; độ dài toàn tuyến giao thông hào hiện được phục dựng cần đo đạc thực địa.",
      "identifying_features": [
        "Các cụm công trình bố trí cách nhau 50–200 m dưới tán rừng già và bụi le",
        "Hệ thống giao thông hào nối thẳng từ nhà làm việc sang hầm chữ A trú ẩn"
      ],
      "core_description": "Khác với kiến trúc di tích đô thị xây dựng tập trung, 'kiến trúc' đặc trưng nhất của Căn cứ Tà Thiết chính là sự ẩn mình trong cánh rừng già quanh sóc Tà Thiết và dọc hai bờ suối Khơlay. Các hạng mục trong khu vực vòng trong được bố trí phân tán cách nhau 50 đến 200 mét, liên kết ngầm qua hệ thống giao thông hào đào sâu và hầm chữ A kèo gỗ chịu lực để đảm bảo an toàn khi địch ném bom hoặc tập kích.",
      "extended_description": "Trong chiến tranh hiện đại trước hỏa lực không quân và máy bay trinh sát, thảm thực vật rừng già Lộc Thành và các bụi le đan xen đóng vai trò 'mái che sinh thái' vô giá. Suối Khơlay cung cấp nguồn nước sinh hoạt ổn định cho hàng trăm cán bộ, chiến sĩ Bộ Chỉ huy Miền. Khi còi báo động vang lên, cán bộ chỉ huy có thể rời bàn làm việc bước ngay xuống rãnh giao thông hào dẫn tới hầm chữ A chỉ trong vài giây.",
      "values": {
        "architectural": "Quy hoạch phân tán thích nghi địa hình rừng và phòng tránh hỏa lực từ trên cao.",
        "historical": "Bảo toàn an toàn cho cơ quan đầu não B2 suốt giai đoạn quyết định 1973–1975.",
        "cultural_symbolic": "Thể hiện triết lý 'rừng che bộ đội, rừng vây quân thù' trong chiến tranh nhân dân."
      },
      "construction_and_restoration_context": "Hình thành từ đầu năm 1973 sau Hiệp định Paris; được khoanh vùng bảo vệ rừng di tích và gia cố tuyến hào tham quan sau các đợt xếp hạng 1988 và 2015.",
      "what_to_observe": [
        "Quan sát khoảng cách phân tán và độ che phủ của tán cây rừng, bụi le quanh các lán trại.",
        "Quan sát độ sâu của giao thông hào và cách ghép khung gỗ hình chữ A tại cửa hầm trú ẩn (không trèo lên nóc hầm)."
      ],
      "easily_overlooked_details": [
        "Chính tán rừng và bụi le dày đặc — chứ không phải tường gạch — mới là lớp 'tường thành' quan trọng nhất của Căn cứ Tà Thiết."
      ],
      "discovery_questions": [
        "Vì sao các nhà làm việc trong căn cứ phải đặt cách nhau từ 50 m đến 200 m thay vì xây liền kề nhau để tiện đi lại?"
      ],
      "look_closer": {
        "observe": "Mối nối giữa nền nhà làm việc với rãnh giao thông hào dẫn ra hầm chữ A.",
        "compare": "So sánh độ thông thoáng bên trên tán rừng với tầm nhìn hạn chế từ không trung xuống mặt đất.",
        "find": "Vị trí các cụm bụi le mọc xen giữa những thân cây cổ thụ quanh khu nhà ở.",
        "think": "Nếu thiếu suối Khơlay và thảm rừng tự nhiên, cơ quan Bộ Chỉ huy Miền có thể duy trì hoạt động liên tục suốt 2 năm hay không?"
      },
      "verification_status": "verified",
      "field_verification_notes": "Cần đo đạc chiều dài thực tế tuyến hào tham quan, tọa độ GPS các cửa hầm chữ A và vị trí đoạn suối Khơlay tiếp cận được an toàn.",
      "source_ids": [
        "SRC-02",
        "SRC-08",
        "SRC-11"
      ]
    },
    {
      "id": "ARCH-02",
      "name": "Nhà ở và làm việc của Đồng chí Phạm Hùng",
      "other_names": [
        "Nhà làm việc Chính ủy Phạm Hùng",
        "Khu ở và làm việc Bí thư Trung ương Cục"
      ],
      "relative_position_on_axis": "Nằm trong cụm di tích vòng trong dưới tán rừng Tà Thiết.",
      "role_in_complex": "Nơi ở, sinh hoạt và làm việc của đồng chí Phạm Hùng — Ủy viên Bộ Chính trị, Bí thư Trung ương Cục miền Nam, Chính ủy Bộ Chỉ huy Miền (sau là Chính ủy Chiến dịch Hồ Chí Minh).",
      "architectural_form": "Kiểu nhà trệt hai mái, hai chái bán âm kết nối trực tiếp với hầm chữ A và giao thông hào.",
      "structure_and_materials": "Khung cột gỗ rừng, vách đơn sơ bằng vật liệu rừng, mái lợp lá trung quân dày chống cháy và giữ mát.",
      "roof_columns_doors_decor": "Nhà trệt hai mái hai chái, diện tích nền cơ bản theo hồ sơ di sản khoảng 65,8 m² (tổng phạm vi gồm cả giao thông hào xung quanh khoảng 254,8 m²); chi tiết hiện vật trưng bày bên trong cần kiểm chứng tại chỗ.",
      "identifying_features": [
        "Kết cấu nhà trệt hai mái hai chái lợp lá trung quân",
        "Đường giao thông hào nối thẳng từ khu nhà xuống hầm chữ A"
      ],
      "core_description": "Khu nhà ở và làm việc của đồng chí Phạm Hùng tái hiện không gian sống và chỉ đạo chiến lược giản dị của người đứng đầu Trung ương Cục miền Nam và Chính ủy Bộ Tư lệnh Miền tại Tà Thiết. Công trình thiết kế theo kiểu nhà trệt hai mái hai chái nửa chìm nửa nổi, sử dụng cột gỗ rừng, lợp mái lá trung quân và gắn liền với hầm chữ A cùng hệ thống giao thông hào bảo vệ xung quanh.",
      "extended_description": "Chính tại khu căn cứ này, ngày 03/04/1975, đồng chí Phạm Hùng đã chủ trì cuộc làm việc với đoàn cán bộ Bộ Tổng Tham mưu do Đại tướng Văn Tiến Dũng dẫn đầu để quán triệt Chỉ thị của Bộ Chính trị về phương án giải phóng Sài Gòn – Gia Định. Kiến trúc mộc mạc của ngôi nhà cho thấy điều kiện sinh hoạt kham khổ nhưng gọn gàng, khoa học của các nhà lãnh đạo cấp cao ngay giữa chiến trường.",
      "values": {
        "architectural": "Minh họa điển hình kiểu nhà chỉ huy bán âm hai mái hai chái gắn hầm trú ẩn.",
        "historical": "Gắn với người giữ trọng trách Bí thư Trung ương Cục và Chính ủy Chiến dịch Hồ Chí Minh.",
        "cultural_symbolic": "Biểu tượng cho nếp sống giản dị, bám sát chiến trường của lãnh đạo cách mạng."
      },
      "construction_and_restoration_context": "Xây dựng năm 1973; được phục dựng và bảo tồn theo vị trí nền cũ sau khi xếp hạng Di tích Quốc gia.",
      "what_to_observe": [
        "Quan sát cấu trúc hai mái, hai chái và độ dốc mái lợp lá trung quân giúp thoát nước mưa rừng nhanh.",
        "Nhìn rãnh giao thông hào bao quanh kết nối với cửa hầm chữ A cạnh nhà."
      ],
      "easily_overlooked_details": [
        "Lá trung quân lợp mái khi khô không giòn vỡ dễ cháy như lá tranh thông thường mà giữ độ dai và khó bén lửa."
      ],
      "discovery_questions": [
        "Vì sao khu nhà ở của người giữ chức vụ cao nhất chiến trường miền Nam vẫn chỉ rộng khoảng vài chục mét vuông và làm hoàn toàn bằng vật liệu rừng?"
      ],
      "look_closer": {
        "observe": "Lớp lá trung quân lợp dày trên mái nhà và kết cấu cột gỗ mộc.",
        "compare": "So sánh kiểu nhà trệt hai mái hai chái của đồng chí Phạm Hùng với nhà năm nóc bốn mái của Thượng tướng Trần Văn Trà.",
        "find": "Vị trí cửa hầm chữ A nối với giao thông hào ngay bên hông ngôi nhà.",
        "think": "Điều kiện làm việc tối giản giữa rừng tác động thế nào đến tốc độ ra quyết định và khả năng cơ động của Bộ Chỉ huy Miền?"
      },
      "verification_status": "verified",
      "field_verification_notes": "Cần kiểm chứng trực tiếp bảng chú thích hiện vật bên trong nhà (bàn làm việc, bản đồ, võng/giường dã chiến) và biển chỉ dẫn khoảng cách giữa các nhà.",
      "source_ids": [
        "SRC-02",
        "SRC-09",
        "SRC-11"
      ]
    },
    {
      "id": "ARCH-03",
      "name": "Nhà ở và làm việc của Thượng tướng Trần Văn Trà",
      "other_names": [
        "Nhà làm việc Tư lệnh Trần Văn Trà"
      ],
      "relative_position_on_axis": "Thuộc cụm công trình vòng trong khu di tích Căn cứ Tà Thiết.",
      "role_in_complex": "Nơi ở và làm việc của Thượng tướng Trần Văn Trà — Tư lệnh Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam (sau là Phó Tư lệnh Chiến dịch Hồ Chí Minh).",
      "architectural_form": "Kiểu nhà năm nóc, bốn mái lợp lá trung quân, bố trí bán âm và ngụy trang hòa vào địa hình rừng.",
      "structure_and_materials": "Cột cây rừng, vách mộc mạc, mái lá trung quân kết nối giao thông hào và hầm trú ẩn.",
      "roof_columns_doors_decor": "Kết cấu năm nóc bốn mái đặc trưng so với các nhà khác trong cụm; thông số kích thước chi tiết và hiện vật trưng bày cụ thể cần kiểm chứng thực địa.",
      "identifying_features": [
        "Kiến trúc kiểu năm nóc, bốn mái lợp lá trung quân",
        "Bố trí đan xen dưới tán cây rừng gần khu rẫy sinh hoạt để đánh lạc hướng trinh sát địch"
      ],
      "core_description": "Nơi ở và làm việc của Thượng tướng Trần Văn Trà — Tư lệnh Bộ Tư lệnh Miền — là một trong những hạng mục tiêu biểu của khu vực vòng trong. Khác với kiểu hai mái của nhà đồng chí Phạm Hùng, công trình được phục dựng theo kiểu năm nóc, bốn mái lợp lá trung quân, dựng khéo léo dưới tán rừng để tránh sự phát hiện của máy bay trinh sát và gắn liền với tuyến giao thông hào.",
      "extended_description": "Trên cương vị Tư lệnh Quân giải phóng miền Nam Việt Nam giai đoạn 1973–1975, Thượng tướng Trần Văn Trà trực tiếp điều hành lực lượng vũ trang B2 từ chính căn cứ này trước khi đảm nhận vai trò Phó Tư lệnh Chiến dịch Hồ Chí Minh. Cách bố trí khu nhà đan xen gần khu vực rẫy, nương của đồng bào địa phương giúp đánh lạc hướng quan sát trên không của đối phương.",
      "values": {
        "architectural": "Thể hiện sự đa dạng về hình thức mái (năm nóc, bốn mái) ngay trong cùng vật liệu rừng bản địa.",
        "historical": "Gắn với vị Tư lệnh trực tiếp chỉ huy các chiến dịch quân sự trên toàn chiến trường B2.",
        "cultural_symbolic": "Phản ánh sự gắn bó giữa Bộ Chỉ huy Miền với không gian sống của đồng bào Khmer vùng Lộc Thành."
      },
      "construction_and_restoration_context": "Xây dựng năm 1973; phục dựng lại theo ký ức nhân chứng và hồ sơ di tích.",
      "what_to_observe": [
        "Quan sát cấu trúc năm nóc, bốn mái và cách xử lý góc mái bằng lá trung quân.",
        "Quan sát cảnh quan cây rừng và rẫy xung quanh giúp công trình hòa lẫn vào tự nhiên."
      ],
      "easily_overlooked_details": [
        "Việc dựng nhà làm việc của Tư lệnh gần khu rẫy địa phương là chủ ý ngụy trang nhằm khiến máy bay địch nhầm là chòi nương rẫy của người dân."
      ],
      "discovery_questions": [
        "Chiến thuật đặt nhà làm việc gần khu rẫy dân cư giúp đánh lừa máy bay trinh sát của địch như thế nào?"
      ],
      "look_closer": {
        "observe": "Hình dáng năm nóc bốn mái khi nhìn từ lối đi bên ngoài vào.",
        "compare": "So sánh cấu trúc mái của nhà Thượng tướng Trần Văn Trà với nhà đồng chí Phạm Hùng.",
        "find": "Tuyến giao thông hào và biển giới thiệu tiểu sử Thượng tướng Trần Văn Trà trước khu nhà.",
        "think": "Theo em, việc ngụy trang thành không gian sinh hoạt bản địa hiệu quả hơn hay xây lô cốt bê tông giữa rừng hiệu quả hơn? Vì sao?"
      },
      "verification_status": "corroborated",
      "field_verification_notes": "Cần đo kích thước cụ thể nhà năm nóc bốn mái và ghi nhận đầy đủ danh mục hiện vật phục dựng bên trong tại thực địa.",
      "source_ids": [
        "SRC-02",
        "SRC-09",
        "SRC-11"
      ]
    },
    {
      "id": "ARCH-04",
      "name": "Khu nhà ở và làm việc của Đại tướng Lê Đức Anh, Thiếu tướng Nguyễn Thị Định và Thượng tướng Trần Độ",
      "other_names": [
        "Nhà làm việc Đại tướng Lê Đức Anh",
        "Nhà làm việc Thiếu tướng Nguyễn Thị Định",
        "Nhà làm việc Thượng tướng Trần Độ"
      ],
      "relative_position_on_axis": "Phân bố thành các điểm độc lập trong khu vực vòng trong Căn cứ Tà Thiết, nối với nhau qua đường mòn rừng và giao thông hào.",
      "role_in_complex": "Nơi ở, sinh hoạt và điều hành công tác tham mưu, chỉ huy lực lượng và công tác chính trị của các đồng chí Phó Tư lệnh, Tham mưu trưởng và Phó Chính ủy Bộ Chỉ huy Miền.",
      "architectural_form": "Các lán trại, nhà làm việc bán âm dã chiến quy mô gọn nhẹ, tách biệt theo khoảng cách an toàn dưới tán rừng.",
      "structure_and_materials": "Khung cột gỗ rừng, tre nứa, mái lợp lá trung quân, đi kèm hầm trú ẩn cá nhân và giao thông hào.",
      "roof_columns_doors_decor": "Mỗi ngôi nhà đều tối giản tiện nghi (bàn ghế tre gỗ thô sơ, bản đồ tác chiến, võng/giường); vị trí chi tiết từng căn và bảng tên hiện hữu trên tuyến tham quan cần kiểm chứng thực địa.",
      "identifying_features": [
        "Gắn với ba gương mặt tiêu biểu: Đại tướng Lê Đức Anh (Phó Tư lệnh kiêm Tham mưu trưởng Miền), Thiếu tướng Nguyễn Thị Định (Phó Tư lệnh Miền) và Thượng tướng Trần Độ (Phó Chính ủy Miền)",
        "Kiến trúc đồng bộ vật liệu lá trung quân và hầm chữ A ẩn dưới bụi le"
      ],
      "core_description": "Trong khu vực vòng trong Căn cứ Tà Thiết, các đồng chí lãnh đạo chủ chốt khác của Bộ Tư lệnh Miền đều có khu nhà ở và làm việc riêng bố trí phân tán dưới tán rừng. Nổi bật là khu nhà của Đại tướng Lê Đức Anh (khi đó giữ cương vị Phó Tư lệnh kiêm Tham mưu trưởng Bộ Chỉ huy Miền), Thiếu tướng Nguyễn Thị Định (nữ tướng Phó Tư lệnh Miền) và Thượng tướng Trần Độ (bí danh Chín Vinh, Phó Chính ủy kiêm Phó Bí thư Quân ủy Miền). Tất cả đều dựng bằng cây rừng, lợp lá trung quân và nối với hầm trú ẩn.",
      "extended_description": "Sự phân bố tách biệt nhưng liên thông qua đường mòn rừng và giao thông hào vừa đảm bảo nguyên tắc phòng tránh thiệt hại tập trung nếu bị ném bom, vừa giúp các đồng chí phụ trách từng mảng chuyên môn (tham mưu tác chiến, binh vận – phong trào quần chúng, công tác chính trị) giữ liên lạc nhanh chóng với Tư lệnh Trần Văn Trà và Chính ủy Phạm Hùng. Không gian nhà làm việc của bà Nguyễn Thị Định đặc biệt thu hút sự chú ý của học sinh khi thấy dấu ấn bình dị của nữ tướng giữa đại bản doanh.",
      "values": {
        "architectural": "Thể hiện tính đồng bộ của hệ thống nhà bán âm phân tán trong bộ máy chỉ huy B2.",
        "historical": "Lưu giữ ký ức hoạt động của tập thể tướng lĩnh trực tiếp chuẩn bị Chiến dịch Hồ Chí Minh.",
        "cultural_symbolic": "Tôn vinh vai trò lãnh đạo nữ tướng Nguyễn Thị Định và tinh thần đoàn kết tập thể Bộ Tư lệnh Miền."
      },
      "construction_and_restoration_context": "Hình thành giai đoạn 1973–1975; được phục dựng và gắn biển giới thiệu từng khu nhà tại di tích.",
      "what_to_observe": [
        "Quan sát quy mô tối giản của bàn làm việc, đồ dùng sinh hoạt và sự thông thoáng tự nhiên dưới tán rừng.",
        "Tìm đọc bảng thông tin vai trò của từng đồng chí trong Bộ Tư lệnh Miền giai đoạn 1973–1975."
      ],
      "easily_overlooked_details": [
        "Ngoài 4 ngôi nhà thường nhắc nhiều nhất (Phạm Hùng, Trần Văn Trà, Lê Đức Anh, Nguyễn Thị Định), Thượng tướng Trần Độ cũng là lãnh đạo chính trị chủ chốt gắn bó với khu căn cứ Bộ Chỉ huy Miền tại Tà Thiết."
      ],
      "discovery_questions": [
        "Qua không gian làm việc của Đại tướng Lê Đức Anh và nữ tướng Nguyễn Thị Định, em cảm nhận điều gì về nhịp sống và sự phối hợp của tập thể Bộ Chỉ huy Miền?"
      ],
      "look_closer": {
        "observe": "Cách bố trí lối ra vào và vật liệu che chắn tự nhiên xung quanh mỗi căn nhà.",
        "compare": "So sánh sự khác biệt về vai trò phụ trách (Tham mưu trưởng – Phó Tư lệnh – Phó Chính ủy) giữa các căn nhà.",
        "find": "Những đồ dùng sinh hoạt đặc trưng gắn với đời sống kháng chiến tại nhà bà Nguyễn Thị Định và nhà Đại tướng Lê Đức Anh.",
        "think": "Hình ảnh một nữ tướng làm việc ngay giữa đại bản doanh quân sự trong rừng gợi cho em suy nghĩ gì về đóng góp của phụ nữ Việt Nam trong lịch sử?"
      },
      "verification_status": "corroborated",
      "field_verification_notes": "Cần kiểm chứng thực địa thứ tự tuyến đi bộ qua từng căn nhà (Lê Đức Anh, Nguyễn Thị Định, Trần Độ) và tình trạng phục dựng/bảng biển cụ thể của khu nhà Thượng tướng Trần Độ.",
      "source_ids": [
        "SRC-02",
        "SRC-09",
        "SRC-11",
        "SRC-17"
      ]
    },
    {
      "id": "ARCH-05",
      "name": "Hội trường Bộ Chỉ huy Miền và Hầm giao ban chiến lược",
      "other_names": [
        "Hội trường ngầm Tà Thiết",
        "Hầm giao ban"
      ],
      "relative_position_on_axis": "Nằm tại khu trung tâm đầu não của cụm di tích vòng trong.",
      "role_in_complex": "Không gian hội họp tuyệt mật và tổ chức các hội nghị quan trọng nhất của Trung ương Cục và Bộ Chỉ huy Miền, đặc biệt là các cuộc họp tháng 04/1975 chuẩn bị Chiến dịch Hồ Chí Minh.",
      "architectural_form": "Công trình đào sâu bán âm (một phần chìm dưới lòng đất) có sức chứa lớn hơn các nhà làm việc cá nhân, kết hợp hầm giao ban gia cố gỗ dày.",
      "structure_and_materials": "Tường đất gia cố khung gỗ rừng chắc chắn, mái lợp nhiều lớp lá trung quân chống cháy và ngụy trang, có nhiều lối thoát xuống giao thông hào.",
      "roof_columns_doors_decor": "Bên trong bố trí bàn họp dài, ghế băng mộc, bảng treo bản đồ tác chiến và ảnh/tư liệu minh họa; kích thước chính xác của Hội trường và Hầm giao ban cần đo đạc thực địa.",
      "identifying_features": [
        "Hội trường bán âm diện tích rộng phục vụ các kỳ đại hội và hội nghị quân sự",
        "Hầm giao ban đào âm gia cố gỗ dày và nhiều lớp lá trung quân"
      ],
      "core_description": "Hội trường Bộ Chỉ huy Miền và Hầm giao ban là 'trái tim quyết sách' của Căn cứ Tà Thiết. Công trình được thiết kế đào âm một phần xuống lòng đất, gia cố bằng gỗ rừng dày và che phủ nhiều lớp lá trung quân nhằm chống mảnh bom đạn và giấu kín ánh sáng đèn họp ban đêm. Chính tại Hội trường này ngày 08/04/1975, đồng chí Lê Đức Thọ đã phổ biến Nghị quyết thành lập Bộ Chỉ huy Chiến dịch giải phóng Sài Gòn – Gia Định (sau đổi tên thành Chiến dịch Hồ Chí Minh ngày 14/04/1975).",
      "extended_description": "Trước sự kiện tháng 04/1975, Hội trường ngầm Tà Thiết từng là nơi diễn ra Đại hội Anh hùng, chiến sĩ thi đua toàn Miền lần thứ III (1973) cùng nhiều phiên họp quân chính cấp cao. Việc thiết kế âm dưới mặt đất giúp giảm tiếng vang, chắn mảnh pháo và duy trì độ mát tự nhiên giữa rừng miền Đông, đồng thời đảm bảo bí mật tuyệt đối khi thắp đèn làm việc suốt đêm để theo dõi tình hình chiến trường.",
      "values": {
        "architectural": "Kết hợp không gian hội nghị tập trung với yêu cầu bảo vệ bán âm chống bom pháo.",
        "historical": "Địa điểm trực tiếp diễn ra lễ công bố thành lập Bộ Chỉ huy Chiến dịch Hồ Chí Minh.",
        "cultural_symbolic": "Biểu trưng cho trí tuệ tập thể và bản lĩnh chỉ huy trước thời khắc quyết định của dân tộc."
      },
      "construction_and_restoration_context": "Xây dựng năm 1973; được phục dựng và bảo quản phục vụ tham quan, học tập lịch sử.",
      "what_to_observe": [
        "Chú ý độ chênh cao giữa nền hội trường đào âm với mặt đất rừng tự nhiên xung quanh.",
        "Quan sát kết cấu kèo gỗ dày và hệ thống mái lá trung quân nhiều lớp bên trên."
      ],
      "easily_overlooked_details": [
        "Việc hạ thấp nền xuống dưới mặt đất vừa để tránh mảnh đạn bay ngang, vừa giúp che lọt ánh sáng đèn họp ban đêm không hắt ra ngoài tán rừng."
      ],
      "discovery_questions": [
        "Tại sao Hội trường lớn của Bộ Chỉ huy Miền lại không xây nổi hoàn toàn trên mặt đất mà phải đào âm một phần xuống lòng đất?"
      ],
      "look_closer": {
        "observe": "Các bậc đi xuống nền hội trường/hầm giao ban và độ dày của kết cấu gỗ chống đỡ.",
        "compare": "So sánh quy mô mặt bằng của Hội trường với các nhà làm việc cá nhân xung quanh.",
        "find": "Vị trí treo bản đồ hoặc bảng thuyết minh sự kiện ngày 08/04/1975 và 14/04/1975.",
        "think": "Hãy hình dung không khí buổi họp ngày 08/04/1975 ngay tại căn hầm mái lá này khi quyết định thành lập Bộ Chỉ huy Chiến dịch được công bố."
      },
      "verification_status": "verified",
      "field_verification_notes": "Cần kiểm chứng thực địa khoảng cách và vị trí tách biệt giữa 'Hội trường' với 'Hầm giao ban' (một số bài viết gọi chung hoặc tách làm hai điểm sát nhau).",
      "source_ids": [
        "SRC-02",
        "SRC-09",
        "SRC-11",
        "SRC-12"
      ]
    },
    {
      "id": "ARCH-06",
      "name": "Bếp Hoàng Cầm (Đại Táo) và khu hậu cần dã chiến",
      "other_names": [
        "Bếp Hoàng Cầm",
        "Đại Táo"
      ],
      "relative_position_on_axis": "Bố trí trong khu vực phục vụ hậu cần của cụm vòng trong.",
      "role_in_complex": "Đảm bảo nấu ăn phục vụ cán bộ, chiến sĩ Bộ Chỉ huy Miền mà không để khói bốc lên khỏi tán rừng khiến máy bay địch phát hiện.",
      "architectural_form": "Hệ thống bếp đào âm dưới lòng đất kết hợp mạng lưới rãnh thoát khói dài, có mái che nhẹ ngụy trang.",
      "structure_and_materials": "Lò đun đào sâu trong đất sét, nối với các đường rãnh hầm dẫn khói lan tỏa qua lớp đất ẩm, cành lá để làm nguội và tan loãng khói trước khi thoát ra mặt đất.",
      "roof_columns_doors_decor": "Theo hồ sơ di sản Cục Di sản văn hóa, hạng mục Bếp Hoàng Cầm (Đại Táo) có diện tích xây dựng 109,2 m² và tổng diện tích tính cả hệ thống giao thông hào bao quanh đạt 990 m².",
      "identifying_features": [
        "Diện tích xây dựng 109,2 m² (tổng phạm vi gồm giao thông hào 990 m²)",
        "Hệ thống rãnh thoát khói ngầm giúp thực hiện nguyên tắc 'đi không dấu, nấu không khói'"
      ],
      "core_description": "Bếp Hoàng Cầm (còn gọi là Đại Táo) tại Căn cứ Tà Thiết là minh chứng sinh động cho trí tuệ hậu cần quân sự Việt Nam. Công trình có diện tích xây dựng 109,2 m² (tổng phạm vi kèm giao thông hào lên tới 990 m²), gồm khu bếp đào âm dưới đất nối với hệ thống đường rãnh dẫn khói tỏa đi xa qua nhiều tầng đất lá. Nhờ đó, hơi nóng bị làm nguội và khói tan mỏng sát mặt đất, giúp máy bay trinh sát địch không thể phát hiện vị trí đại bản doanh.",
      "extended_description": "Ra đời từ sáng kiến của chiến sĩ nuôi quân Hoàng Cầm từ thời kháng chiến chống Pháp (chiến dịch Hòa Bình 1951–1952), mô hình bếp giấu khói được cải tiến quy mô lớn tại Tà Thiết để phục vụ hàng trăm cán bộ, chiến sĩ Bộ Tư lệnh Miền và các đoàn khách từ Trung ương vào làm việc. Đối với học sinh học tập theo định hướng STEM/STEAM, Bếp Hoàng Cầm là bài học thực tế tuyệt vời về nguyên lý đối lưu nhiệt, ngưng tụ hơi nước và khuếch tán khí.",
      "values": {
        "architectural": "Thiết kế công trình ngầm kết hợp kỹ thuật dẫn – tản khói thông minh.",
        "historical": "Bảo đảm hậu cần bí mật tuyệt đối cho Bộ Chỉ huy Miền trong suốt hai năm cuối chiến tranh.",
        "educational": "Ví dụ trực quan về ứng dụng vật lý (đối lưu, tản nhiệt, khuếch tán khói) vào thực tiễn kháng chiến."
      },
      "construction_and_restoration_context": "Xây dựng phục vụ căn cứ giai đoạn 1973–1975; được bảo tồn, phục dựng đúng thông số kỹ thuật mặt bằng (109,2 m² / 990 m²).",
      "what_to_observe": [
        "Quan sát miệng lò đun đào âm và các đường rãnh dẫn khói tỏa nhánh xung quanh khu bếp.",
        "Chú ý phạm vi giao thông hào rộng tới 990 m² bao quanh khu vực Đại Táo."
      ],
      "easily_overlooked_details": [
        "Khói không tự biến mất mà được dẫn qua các rãnh đất ẩm để hạ nhiệt độ, giảm tốc độ bốc lên cao và phân tán mỏng dưới tầng cây bụi."
      ],
      "discovery_questions": [
        "Dựa vào kiến thức Vật lý về đối lưu và truyền nhiệt, em hãy giải thích vì sao dẫn khói đi qua nhiều rãnh đất dài lại khiến khói không bốc thành cột cao lên khỏi ngọn cây?"
      ],
      "look_closer": {
        "observe": "Hệ thống miệng lò, đường rãnh tản khói và mái che lá phía trên khu bếp.",
        "compare": "So sánh nguyên lý thoát khói của bếp củi thông thường (ống khói thẳng đứng) với Bếp Hoàng Cầm (rãnh ngang nhiều nhánh dưới đất).",
        "find": "Điểm đầu vào của lò đốt và các điểm thoát khí phân tán ở cuối đường rãnh.",
        "think": "Trong điều kiện chiến tranh công nghệ cao thời đó (máy bay trinh sát hồng ngoại/quang học), một làn khói nhỏ có thể dẫn tới hậu quả gì?"
      },
      "verification_status": "verified",
      "field_verification_notes": "Cần kiểm chứng thêm số lượng cụ thể các miệng lò và chiều dài từng đường rãnh tản khói đang phục dựng tại hiện trường.",
      "source_ids": [
        "SRC-02",
        "SRC-08",
        "SRC-11"
      ]
    },
    {
      "id": "ARCH-07",
      "name": "Đền tưởng niệm và Đài tưởng niệm các anh hùng liệt sĩ",
      "other_names": [
        "Đền thờ chính Căn cứ Tà Thiết",
        "Đài tưởng niệm Tà Thiết"
      ],
      "relative_position_on_axis": "Khu vực tưởng niệm trang nghiêm được quy hoạch bổ sung trong khuôn viên khu di tích, tách biệt hợp lý với vùng lõi lán trại kháng chiến.",
      "role_in_complex": "Không gian tâm linh, tri ân Chủ tịch Hồ Chí Minh, các anh hùng liệt sĩ, tướng lĩnh và đồng bào đã hy sinh vì sự nghiệp giải phóng miền Nam.",
      "architectural_form": "Kiến trúc đền thờ truyền thống kết hợp đài tưởng niệm và quảng trường hành lễ rộng rãi phục vụ dâng hương, dâng hoa theo đoàn.",
      "structure_and_materials": "Xây dựng kiên cố bằng bê tông, đá và gỗ sơn son thếp vàng; không dùng kết cấu dã chiến tạm thời như khu lán trại rừng.",
      "roof_columns_doors_decor": "Hoàn thành trong dự án tôn tạo sau năm 2015 (Đài tưởng niệm khánh thành tháng 09/2017; toàn bộ dự án tôn tạo hoàn tất tháng 03/2019). Nội dung văn bia tưởng niệm và danh sách thờ tự chi tiết cần đối chiếu thực địa.",
      "identifying_features": [
        "Công trình tưởng niệm quy mô lớn xây dựng giai đoạn 2017–2019 sau khi xếp hạng Di tích Quốc gia đặc biệt",
        "Sân hành lễ trang nghiêm phục vụ các đoàn về nguồn dâng hương"
      ],
      "core_description": "Sau khi Căn cứ Tà Thiết được Thủ tướng Chính phủ xếp hạng Di tích Quốc gia đặc biệt cuối năm 2015, khu vực Đền tưởng niệm và Đài tưởng niệm đã được đầu tư xây dựng khang trang (Đài tưởng niệm khánh thành tháng 09/2017, hoàn thiện toàn bộ dự án tôn tạo vào tháng 03/2019). Đây là nơi các đoàn học sinh, cựu chiến binh và nhân dân dâng hương tưởng nhớ Chủ tịch Hồ Chí Minh, các anh hùng liệt sĩ cùng các đồng chí lãnh đạo Bộ Chỉ huy Miền.",
      "extended_description": "Việc quy hoạch Đền tưởng niệm và Đài tưởng niệm ở khu vực riêng giúp giữ nguyên vẻ mộc mạc, hoang sơ của các cụm nhà lá trung quân và hầm hào trong rừng, đồng thời đáp ứng nhu cầu tổ chức nghi lễ tưởng niệm trang trọng cho hàng trăm lượt khách mỗi đoàn. Sự song hành giữa 'chứng tích kháng chiến giản dị' và 'không gian tri ân trang nghiêm' tạo nên chiều sâu cảm xúc cho hành trình về nguồn.",
      "values": {
        "architectural": "Bổ sung điểm nhấn kiến trúc tưởng niệm trang trọng nhưng không lấn át cảnh quan rừng di tích.",
        "historical": "Ghi công các thế hệ cán bộ, chiến sĩ và đồng bào đã bảo vệ, xây dựng Căn cứ Bộ Chỉ huy Miền.",
        "cultural_symbolic": "Thể hiện đạo lý 'Uống nước nhớ nguồn' của dân tộc Việt Nam."
      },
      "construction_and_restoration_context": "Xây dựng mới trong dự án bảo tồn, tôn tạo Khu di tích Quốc gia đặc biệt giai đoạn 2017–2019.",
      "what_to_observe": [
        "Quan sát không gian quảng trường sân lễ, kiến trúc Đài tưởng niệm và cách bài trí bên trong Đền tưởng niệm.",
        "Phân biệt rõ công trình tưởng niệm xây dựng sau năm 2015 với các hạng mục phục dựng theo nguyên mẫu giai đoạn 1973–1975."
      ],
      "easily_overlooked_details": [
        "Đền tưởng niệm và Đài tưởng niệm là hạng mục tôn tạo giai đoạn 2017–2019 nhằm tri ân, không phải công trình có từ thời chiến tranh 1973–1975."
      ],
      "discovery_questions": [
        "Vì sao khi tôn tạo di tích sau năm 2015, các nhà quy hoạch lại tách khu Đền tưởng niệm khang trang ra khỏi khu vực lán trại lá trung quân trong rừng?"
      ],
      "look_closer": {
        "observe": "Kiến trúc mái, cột và bia ghi danh tại khu vực Đền tưởng niệm và Đài tưởng niệm.",
        "compare": "So sánh vật liệu xây dựng kiên cố tại Đền tưởng niệm với vật liệu cây rừng, lá trung quân ở cụm nhà làm việc.",
        "find": "Văn bia hoặc bảng ghi dấu mốc xây dựng, khánh thành tại khu tưởng niệm.",
        "think": "Cảm xúc của em thay đổi như thế nào khi chuyển từ không gian hầm hào chiến đấu sang không gian tĩnh lặng dâng hương tưởng niệm?"
      },
      "verification_status": "corroborated",
      "field_verification_notes": "Cần chụp ảnh riêng Đền tưởng niệm và Đài tưởng niệm, ghi nhận chính xác tên gọi trên bảng hiệu ('Đền tưởng niệm' hay 'Đền thờ') và thời gian mở cửa nội thất.",
      "source_ids": [
        "SRC-08",
        "SRC-16"
      ]
    },
    {
      "id": "ARCH-08",
      "name": "Nhà truyền thống – Phòng trưng bày lưu niệm và Khu nhà bia",
      "other_names": [
        "Nhà trưng bày hiện vật",
        "Nhà truyền thống Căn cứ Tà Thiết"
      ],
      "relative_position_on_axis": "Nằm gần khu vực đón tiếp – trung tâm giới thiệu tổng quan cho khách tham quan trước hoặc sau tuyến đi rừng.",
      "role_in_complex": "Lưu giữ, trưng bày và số hóa hàng nghìn tư liệu, hình ảnh, hiện vật lịch sử gốc gắn với Bộ Chỉ huy Miền và Chiến dịch Hồ Chí Minh.",
      "architectural_form": "Nhà trưng bày kiến trúc hiện đại kết hợp truyền thống, không gian kín có hệ thống tủ kính, bảng ảnh và thuyết minh trực quan.",
      "structure_and_materials": "Kết cấu xây dựng kiên cố đảm bảo điều kiện bảo quản hiện vật giấy, ảnh tư liệu và kỷ vật kháng chiến.",
      "roof_columns_doors_decor": "Trưng bày bản đồ chiến dịch, văn bản chỉ đạo, vật dụng sinh hoạt của các lãnh đạo Bộ Tư lệnh Miền và các chuyên đề ảnh lịch sử; danh mục hiện vật gốc tiêu biểu cần khảo sát thực địa.",
      "identifying_features": [
        "Không gian tập hợp tư liệu, hiện vật gốc và hình ảnh lịch sử về Bộ Chỉ huy Miền",
        "Khu nhà bia ghi lại khái quát vai trò lịch sử của Căn cứ Tà Thiết"
      ],
      "core_description": "Nhà truyền thống – Phòng trưng bày lưu niệm và Khu nhà bia đóng vai trò 'kho tư liệu sống' của Khu di tích Căn cứ Tà Thiết. Nếu các lán trại giữa rừng giúp cảm nhận không gian vật lý, thì phòng trưng bày tập hợp hệ thống bản đồ tác chiến, ảnh tư liệu lịch sử và kỷ vật gắn liền với Bộ Chỉ huy Miền giai đoạn 1973–1975 cùng câu chuyện xây dựng Chiến dịch Hồ Chí Minh.",
      "extended_description": "Đây cũng là nơi diễn ra các chuyên đề triển lãm ảnh tư liệu như 'Tà Thiết – Dấu ấn lịch sử' và hoạt động thuyết minh cho các đoàn học sinh trước hoặc sau khi đi thăm khu rừng căn cứ. Hiện vật trưng bày trong tủ kính được bảo quản tránh ẩm mốc đặc trưng của vùng rừng nhiệt đới, góp phần hoàn chỉnh bức tranh lịch sử chiến trường B2.",
      "values": {
        "architectural": "Không gian trưng bày bảo tàng học đáp ứng tiêu chuẩn bảo quản hiện vật.",
        "educational": "Cung cấp hệ thống bản đồ, văn kiện và ảnh gốc bổ trợ cho kiến thức sách giáo khoa Lịch sử.",
        "cultural": "Kết nối ký ức nhân chứng với thế hệ trẻ qua tư liệu trực quan và số hóa."
      },
      "construction_and_restoration_context": "Được đầu tư, nâng cấp đồng bộ cùng giai đoạn tôn tạo khu di tích (hoàn thành 2017–2019).",
      "what_to_observe": [
        "Quan sát bản đồ hành quân 5 cánh quân Chiến dịch Hồ Chí Minh và các bức ảnh tư liệu về các cuộc họp tại Tà Thiết tháng 04/1975.",
        "Đọc kỹ chú thích bên dưới các kỷ vật cá nhân của lãnh đạo và chiến sĩ Bộ Chỉ huy Miền."
      ],
      "easily_overlooked_details": [
        "Nhiều khách chỉ đi thăm lán trại hoặc dâng hương mà lướt nhanh qua phần bản đồ chiến dịch và các bức điện lịch sử trong phòng trưng bày."
      ],
      "discovery_questions": [
        "Những hiện vật hoặc tấm bản đồ nào trong Nhà truyền thống chứng minh vai trò đầu não của Căn cứ Tà Thiết đối với toàn chiến trường miền Nam?"
      ],
      "look_closer": {
        "observe": "Hệ thống tủ trưng bày hiện vật gốc và bản đồ diễn biến Chiến dịch Hồ Chí Minh.",
        "compare": "So sánh thông tin thu được từ một tấm bản đồ/điện mật trong tủ kính với việc đi thực tế trong hầm giao ban.",
        "find": "Tên và ngày tháng của bức điện mật đổi tên Chiến dịch Hồ Chí Minh trưng bày trong phòng.",
        "think": "Theo em, việc số hóa các tư liệu trong Nhà truyền thống lên hồ sơ trực tuyến mang lại lợi ích gì cho học sinh ở xa?"
      },
      "verification_status": "corroborated",
      "field_verification_notes": "Cần kiểm chứng danh sách hiện vật gốc đang trưng bày, quy định chụp ảnh trong phòng trưng bày và lịch mở cửa phòng trưng bày vào cuối tuần.",
      "source_ids": [
        "SRC-03",
        "SRC-08",
        "SRC-15"
      ]
    }
  ],
  "visitor_journey": {
    "journey_id": "JRN-CCTH-01",
    "title": "Hành trình về nguồn khám phá Căn cứ Bộ Chỉ huy Miền Tà Thiết",
    "target_duration_note": "Chưa có đo đạc thời gian đi bộ/xe điện thực tế; toàn tuyến khu rừng rộng nên mỗi điểm dừng ước tính 8–15 phút quan sát và nghe thuyết minh tùy phương tiện di chuyển.",
    "verification_status": "field_verification_required",
    "disclaimer": "Tuyến tham quan dưới đây được sắp xếp theo trình tự logic không gian từ khu đón tiếp – rừng căn cứ – cụm nhà làm việc lãnh đạo – hội trường/bếp – khu tưởng niệm và trưng bày dựa trên các nguồn chính thống. Chưa có bản đồ đo mét nội khu, tọa độ GPS từng lán trại hay khảo sát độ dốc đường rừng thực tế; không tự suy đoán khoảng cách di chuyển.",
    "stops": [
      {
        "stop_id": "STOP-01",
        "order": 1,
        "stage": "Khởi đầu",
        "name": "Cổng chào, Không gian rừng Tà Thiết và Giao thông hào – Hầm chữ A",
        "related_architecture_id": "ARCH-01",
        "exploration_goal": "Định vị địa danh hành chính 3 mốc của di tích và cảm nhận vai trò che chở của rừng già, suối Khơlay cùng hệ thống hầm hào.",
        "intro_content": "Chào mừng bạn đến với Khu di tích Quốc gia đặc biệt Căn cứ Tà Thiết tại xã Lộc Thành, thành phố Đồng Nai (trước 01/07/2025 là xã Lộc Thành, huyện Lộc Ninh, tỉnh Bình Phước). Hãy hít thở không khí rừng già quanh sóc Tà Thiết và hình dung từ năm 1973, chính tán rừng cổ thụ, bụi le và dòng suối Khơlay này đã che chở cho cơ quan đầu não quân sự cao nhất của miền Nam.",
        "observation_guide": "Quan sát độ dày của tán rừng, khoảng cách phân tán giữa các cụm công trình và cấu trúc gia cố gỗ của hầm chữ A dọc tuyến giao thông hào.",
        "details_to_notice": [
          "Chuỗi địa danh: xã Lộc Thành, huyện Lộc Ninh, tỉnh Bình Phước (trước 01/07/2025) -> xã Lộc Thành, tỉnh Đồng Nai (01/07/2025) -> xã Lộc Thành, thành phố Đồng Nai (từ 30/04/2026).",
          "Cách ngụy trang tự nhiên bằng tán rừng già và bụi le."
        ],
        "discovery_questions": [
          "Điều gì khiến Bộ Chỉ huy Miền chọn vùng rừng Lộc Thành ven suối Khơlay làm căn cứ cuối cùng sau khi Lộc Ninh được giải phóng?"
        ],
        "estimated_duration_note": "Ước tính 8–10 phút làm quen địa hình và nghe giới thiệu tổng quan.",
        "next_stop_id": "STOP-02",
        "practical_notes": "Kiểm tra giày dép chắc chắn, thoa chống muỗi/côn trùng rừng và đi theo lối đường mòn quy định.",
        "look_closer": {
          "observe": "Mối nối giữa đường mòn, giao thông hào đào âm và khung kèo gỗ chữ A.",
          "compare": "So sánh độ râm mát và tầm nhìn bên dưới tán rừng với khoảng trống ngoài cổng chào.",
          "find": "Những bụi le đặc trưng của vùng rừng Lộc Ninh mọc xen giữa cây gỗ lớn.",
          "think": "Địa hình rừng gắn liền điểm cuối đường Trường Sơn tạo ra lợi thế kép gì cho Bộ Chỉ huy Miền?"
        },
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-02",
          "SRC-05",
          "SRC-06",
          "SRC-08"
        ]
      },
      {
        "stop_id": "STOP-02",
        "order": 2,
        "stage": "Khám phá cụm nhà lãnh đạo",
        "name": "Nhà ở và làm việc của Đồng chí Phạm Hùng và Thượng tướng Trần Văn Trà",
        "related_architecture_id": "ARCH-02",
        "exploration_goal": "Tìm hiểu kiến trúc nhà bán âm lợp lá trung quân và vai trò lãnh đạo của Chính ủy Phạm Hùng cùng Tư lệnh Trần Văn Trà.",
        "intro_content": "Tiến vào khu vực vòng trong, bạn sẽ gặp nhà ở và làm việc của đồng chí Phạm Hùng (Bí thư Trung ương Cục, Chính ủy Miền) và Thượng tướng Trần Văn Trà (Tư lệnh Miền). Dù giữ cương vị cao nhất trên chiến trường B2, nơi ở của các ông chỉ là những căn nhà gỗ rừng nửa chìm nửa nổi lợp lá trung quân, nối thẳng xuống hầm chữ A.",
        "observation_guide": "Quan sát kiểu nhà trệt hai mái hai chái của đồng chí Phạm Hùng và đối chiếu với kiểu năm nóc bốn mái của nhà Thượng tướng Trần Văn Trà.",
        "details_to_notice": [
          "Lá trung quân lợp mái có độ bền cao và đặc tính khó bắt lửa.",
          "Lối bố trí nhà làm việc của Thượng tướng Trần Văn Trà gần khu rẫy để đánh lạc hướng máy bay địch."
        ],
        "discovery_questions": [
          "Đặc tính nào của lá trung quân khiến nó trở thành vật liệu lý tưởng nhất cho các công trình trong căn cứ rừng?"
        ],
        "estimated_duration_note": "Ước tính 10–12 phút tham quan hai cụm nhà và đọc bảng giới thiệu.",
        "next_stop_id": "STOP-03",
        "practical_notes": "Không ngồi lên bàn ghế, giường võng phục dựng hoặc chạm vào mái lá lợp dễ làm hư hại vật liệu tự nhiên.",
        "look_closer": {
          "observe": "Kết cấu mái lá trung quân dày và cửa hầm chữ A cạnh khu nhà.",
          "compare": "So sánh kiểu dáng mái của nhà đồng chí Phạm Hùng (hai mái, hai chái) với nhà Thượng tướng Trần Văn Trà (năm nóc, bốn mái).",
          "find": "Tuyến giao thông hào dẫn trực tiếp từ bên hông nhà xuống hầm trú ẩn.",
          "think": "Sự giản dị của không gian sống ngay tại sở chỉ huy tối cao nói lên điều gì về phong cách lãnh đạo thời kháng chiến?"
        },
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-02",
          "SRC-09",
          "SRC-11"
        ]
      },
      {
        "stop_id": "STOP-03",
        "order": 3,
        "stage": "Khám phá cụm nhà lãnh đạo",
        "name": "Cụm nhà làm việc của Đại tướng Lê Đức Anh, Thiếu tướng Nguyễn Thị Định và Thượng tướng Trần Độ",
        "related_architecture_id": "ARCH-04",
        "exploration_goal": "Nhận diện vai trò hiệp đồng của các Phó Tư lệnh, Tham mưu trưởng và Phó Chính ủy Bộ Chỉ huy Miền, đặc biệt là dấu ấn nữ tướng Nguyễn Thị Định.",
        "intro_content": "Rẽ theo đường rừng rợp bóng cây là khu nhà làm việc của Đại tướng Lê Đức Anh (Phó Tư lệnh kiêm Tham mưu trưởng Miền), Thiếu tướng Nguyễn Thị Định (nữ tướng Phó Tư lệnh Miền) và khu vực hoạt động của Thượng tướng Trần Độ (Phó Chính ủy Miền). Các công trình đặt cách nhau hàng chục đến hàng trăm mét để phân tán rủi ro bom pháo.",
        "observation_guide": "Dừng đọc thông tin tiểu sử trước từng căn nhà, quan sát sự đồng bộ về vật liệu gỗ rừng – lá trung quân và các tiện nghi tối giản bên trong.",
        "details_to_notice": [
          "Thiếu tướng Nguyễn Thị Định là nữ tướng duy nhất của Quân đội nhân dân Việt Nam trong kháng chiến chống Mỹ.",
          "Các nhà làm việc giữ khoảng cách an toàn dưới tán rừng nhưng kết nối thông suốt qua đường mòn và giao thông hào."
        ],
        "discovery_questions": [
          "Việc đặt nơi ở của các lãnh đạo tách biệt nhau 50–200 m có ý nghĩa sống còn gì trong chiến tranh?"
        ],
        "estimated_duration_note": "Ước tính 10–15 phút di chuyển và tìm hiểu tại các cụm nhà.",
        "next_stop_id": "STOP-04",
        "practical_notes": "Giữ trật tự, đi đúng lối mòn tránh giẫm lên rễ cây non và hệ thực vật bảo vệ rừng.",
        "look_closer": {
          "observe": "Cách bài trí bàn làm việc, võng/giường dã chiến và lối thoát ra giao thông hào.",
          "compare": "So sánh quy mô các căn nhà trong cụm lãnh đạo để thấy tính thống nhất dã chiến.",
          "find": "Thông tin chức vụ của từng đồng chí tại Bộ Chỉ huy Miền giai đoạn 1973–1975.",
          "think": "Dấu ấn của nữ tướng Nguyễn Thị Định trong đội ngũ Bộ Chỉ huy Miền mang lại bài học gì cho thế hệ trẻ hôm nay?"
        },
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-02",
          "SRC-09",
          "SRC-11",
          "SRC-17"
        ]
      },
      {
        "stop_id": "STOP-04",
        "order": 4,
        "stage": "Khám phá quyết sách lịch sử",
        "name": "Hội trường Bộ Chỉ huy Miền và Hầm giao ban chiến lược",
        "related_architecture_id": "ARCH-05",
        "exploration_goal": "Tái hiện bối cảnh các cuộc họp lịch sử tháng 04/1975 thành lập Bộ Chỉ huy Chiến dịch Hồ Chí Minh.",
        "intro_content": "Đây là công trình trọng tâm nhất về mặt sự kiện lịch sử: Hội trường Bộ Chỉ huy Miền và Hầm giao ban chiến lược. Thiết kế đào âm xuống lòng đất với kèo gỗ dày và mái lá trung quân nhiều lớp, nơi đây ngày 08/04/1975 đã công bố Nghị quyết thành lập Bộ Chỉ huy Chiến dịch giải phóng Sài Gòn – Gia Định và ngày 14/04/1975 đón nhận điện mật đổi tên thành Chiến dịch Hồ Chí Minh.",
        "observation_guide": "Bước chậm quan sát độ sâu nền đất của hội trường/hầm giao ban và hình dung các buổi họp bàn kế hoạch của 5 cánh quân tiến về Sài Gòn.",
        "details_to_notice": [
          "Ba mốc tháng 04/1975: 03/04 (quán triệt chỉ thị), 08/04 (thành lập Bộ Chỉ huy Chiến dịch), 14/04 (đổi tên thành Chiến dịch Hồ Chí Minh).",
          "Kết cấu bán âm giúp che lọt ánh sáng đèn họp ban đêm và tránh mảnh bom pháo."
        ],
        "discovery_questions": [
          "Sự kiện nào diễn ra tại Hội trường này vào ngày 08/04/1975 và ai là người thay mặt Bộ Chính trị phổ biến Nghị quyết?"
        ],
        "estimated_duration_note": "Ước tính 10–12 phút quan sát và nghe thuyết minh lịch sử.",
        "next_stop_id": "STOP-05",
        "practical_notes": "Giữ im lặng tôn nghiêm, chú ý bậc bước xuống nền hầm bán âm khi trời ẩm ướt.",
        "look_closer": {
          "observe": "Hệ kèo gỗ chịu lực và độ chênh cao giữa nền hội trường với mặt đất tự nhiên bên ngoài.",
          "compare": "So sánh kích thước của Hội trường họp chung với nhà làm việc cá nhân ở các chặng trước.",
          "find": "Tư liệu nhắc tới bức điện mật số 37/TK ngày 14/04/1975.",
          "think": "Khi đứng tại nơi từng phát đi mệnh lệnh Chiến dịch Hồ Chí Minh, em thấy lịch sử trong sách giáo khoa thay đổi như thế nào?"
        },
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-09",
          "SRC-10",
          "SRC-11",
          "SRC-12"
        ]
      },
      {
        "stop_id": "STOP-05",
        "order": 5,
        "stage": "Khám phá sáng tạo hậu cần",
        "name": "Bếp Hoàng Cầm (Đại Táo)",
        "related_architecture_id": "ARCH-06",
        "exploration_goal": "Hiểu nguyên lý khoa học 'nấu không khói' của Bếp Hoàng Cầm và vai trò bảo mật hậu cần cho toàn căn cứ.",
        "intro_content": "Rời khu vực hội họp, điểm dừng thứ năm đưa bạn đến Bếp Hoàng Cầm (Đại Táo) — công trình có diện tích xây dựng 109,2 m² và tổng phạm vi kèm giao thông hào lên tới 990 m². Với hệ thống lò đào âm nối các đường rãnh dẫn khói đi xa qua đất ẩm, khói bếp được làm nguội và tản mỏng sát mặt đất, thực hiện triệt để nguyên tắc 'đi không dấu, nấu không khói'.",
        "observation_guide": "Quan sát miệng lò đun và lần theo dấu vết các đường rãnh tỏa ra xung quanh khu bếp để hiểu cách dẫn và làm loãng khói.",
        "details_to_notice": [
          "Cấu trúc rãnh dẫn khói ngầm nối từ bếp đun ra các điểm thoát phân tán.",
          "Phạm vi 990 m² tính cả hệ thống giao thông hào bảo vệ khu Đại Táo."
        ],
        "discovery_questions": [
          "Nếu áp dụng kiến thức Khoa học tự nhiên lớp 10, nguyên lý vật lý nào giúp Bếp Hoàng Cầm giấu được cột khói?"
        ],
        "estimated_duration_note": "Ước tính 8–10 phút quan sát cấu trúc bếp và rãnh khói.",
        "next_stop_id": "STOP-06",
        "practical_notes": "Không bước xuống lòng rãnh thoát khói hoặc đốt lửa thử nghiệm dưới bất kỳ hình thức nào trong rừng di tích.",
        "look_closer": {
          "observe": "Cấu tạo cửa lò âm dưới mặt đất và mạng lưới rãnh tỏa nhánh.",
          "compare": "So sánh bếp Hoàng Cầm với bếp củi truyền thống ở nông thôn.",
          "find": "Các cửa thoát khí nhỏ ở cuối đường rãnh xa khu bếp chính.",
          "think": "Vì sao một phát minh hậu cần đơn giản như Bếp Hoàng Cầm lại có giá trị chiến lược ngang hàng với công sự chiến đấu?"
        },
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-02",
          "SRC-08",
          "SRC-11"
        ]
      },
      {
        "stop_id": "STOP-06",
        "order": 6,
        "stage": "Tri ân & Tổng kết",
        "name": "Đền tưởng niệm, Đài tưởng niệm và Nhà truyền thống – Phòng trưng bày",
        "related_architecture_id": "ARCH-07",
        "exploration_goal": "Dâng hương tưởng niệm anh hùng liệt sĩ, đối chiếu tư liệu gốc tại Nhà truyền thống và hoàn thành phần Quiz trải nghiệm.",
        "intro_content": "Chặng cuối cùng đưa bạn tới khu vực Đền tưởng niệm, Đài tưởng niệm (hoàn thành tôn tạo giai đoạn 2017–2019) và Nhà truyền thống – Phòng trưng bày lưu niệm. Sau khi đã đi qua không gian rừng và hầm hào dã chiến, hãy dành phút tĩnh lặng tri ân các thế hệ đi trước, xem lại bản đồ và hiện vật gốc trong Nhà truyền thống rồi hoàn thành thử thách Quiz.",
        "observation_guide": "Dâng hương trang nghiêm tại Đền/Đài tưởng niệm, sau đó tham quan các tủ tư liệu, bản đồ Chiến dịch Hồ Chí Minh tại Nhà truyền thống.",
        "details_to_notice": [
          "Phân biệt các công trình tôn tạo 2017–2019 (Đền, Đài tưởng niệm, Nhà truyền thống) với các chứng tích phục dựng giai đoạn 1973–1975.",
          "Bản đồ và tư liệu số hóa về Căn cứ Tà Thiết trong phòng trưng bày."
        ],
        "discovery_questions": [
          "Hành trình từ khu lán trại lá trung quân đến Đền tưởng niệm và Nhà truyền thống giúp em hiểu trọn vẹn điều gì về trách nhiệm bảo tồn di sản hôm nay?"
        ],
        "estimated_duration_note": "Ước tính 12–15 phút dâng hương, xem phòng trưng bày và làm Quiz.",
        "next_stop_id": null,
        "practical_notes": "Giữ im lặng trang nghiêm trong Đền tưởng niệm; tuân thủ quy định chụp ảnh tại phòng trưng bày hiện vật.",
        "look_closer": {
          "observe": "Kiến trúc trang nghiêm của Đền tưởng niệm và hệ thống tủ trưng bày tư liệu tại Nhà truyền thống.",
          "compare": "So sánh không khí của khu tưởng niệm hiện đại (2017–2019) với khu rừng lán trại kháng chiến (1973–1975).",
          "find": "Tư liệu nhắc đến Quyết định 2367/QĐ-TTg ngày 23/12/2015 công nhận Di tích Quốc gia đặc biệt.",
          "think": "Là học sinh lớp 10 thực hiện dự án Di sản số, em có thể góp phần lan tỏa câu chuyện Căn cứ Tà Thiết bằng cách nào?"
        },
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-03",
          "SRC-08",
          "SRC-15",
          "SRC-16"
        ]
      }
    ]
  },
  "audio_guides": {
    "overview_scripts": {
      "short_30_45s": {
        "duration_estimate_seconds": "35-45",
        "word_count": 137,
        "transcript": "Chào mừng bạn đến với Di tích Quốc gia đặc biệt Căn cứ Tà Thiết, tại xã Lộc Thành, thành phố Đồng Nai. Đầu năm 1973, sau Hiệp định Paris, Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam đã chuyển đại bản doanh từ Tây Ninh về khu rừng già ven suối Khơlay này. Tại đây, dưới những mái lá trung quân khó bắt lửa, các đồng chí Phạm Hùng, Trần Văn Trà, Lê Đức Anh, Nguyễn Thị Định và Trần Độ đã chỉ đạo chiến trường miền Nam, tổ chức hội nghị thành lập Bộ Chỉ huy Chiến dịch Hồ Chí Minh vào tháng Tư năm 1975. Hãy theo chân hành trình số hóa để khám phá các nhà làm việc bán âm, Hội trường, Bếp Hoàng Cầm và Đền tưởng niệm trang nghiêm.",
        "pause_cues": "Ngắt 0,5 giây sau 'thành phố Đồng Nai' và sau các mốc '1973', 'tháng Tư năm 1975'; đọc rõ, trang trọng chuỗi tên các đồng chí lãnh đạo.",
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-05",
          "SRC-06",
          "SRC-09"
        ]
      },
      "medium_60_90s": {
        "duration_estimate_seconds": "75-90",
        "word_count": 253,
        "transcript": "Đứng giữa cánh rừng già yên tĩnh tại xã Lộc Thành, thành phố Đồng Nai hôm nay, thật khó hình dung hơn nửa thế kỷ trước nơi đây từng là 'trái tim' của cuộc kháng chiến chống Mỹ ở miền Nam. Sau khi Lộc Ninh được giải phóng ngày bảy tháng Tư năm 1972 và Hiệp định Paris được ký kết đầu năm 1973, Trung ương Cục và Bộ Tư lệnh Miền quyết định chuyển cơ quan đầu não từ Sóc Con Trăng, Tây Ninh về khu rừng sóc Tà Thiết. Gần điểm cuối tuyến đường Trường Sơn và có dòng suối Khơlay chảy qua, Tà Thiết trở thành 'Rừng Chính phủ' — đại bản doanh của các đồng chí Phạm Hùng, Trần Văn Trà, Lê Đức Anh, Nguyễn Thị Định, Trần Độ. Toàn bộ nhà làm việc, hầm giao ban và hội trường được dựng nửa chìm nửa nổi bằng cây rừng, lợp lá trung quân bền và khó bắt lửa, nối với hầm chữ A qua hệ thống giao thông hào và giấu khói bằng Bếp Hoàng Cầm. Đỉnh cao tháng Tư năm 1975, tại Hội trường Tà Thiết đã diễn ra cuộc họp phổ biến Nghị quyết thành lập Bộ Chỉ huy Chiến dịch giải phóng Sài Gòn – Gia Định và tiếp nhận điện mật đổi tên thành Chiến dịch Hồ Chí Minh. Được xếp hạng Di tích Quốc gia đặc biệt năm 2015, nơi đây mãi là địa chỉ đỏ giáo dục truyền thống cho thế hệ trẻ.",
        "pause_cues": "Ngắt nhịp rõ ở đoạn chuyển từ cấu trúc lán trại sang các sự kiện tháng Tư năm 1975; nhấn nhẹ cụm 'Rừng Chính phủ' và 'Chiến dịch Hồ Chí Minh'.",
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-03",
          "SRC-09",
          "SRC-10",
          "SRC-12"
        ]
      },
      "long_2_3m": {
        "duration_estimate_seconds": "150-180",
        "word_count": 472,
        "transcript": "Xin chào các bạn học sinh và quý khách đang có mặt tại Khu di tích lịch sử Quốc gia đặc biệt Căn cứ Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam — thường gọi thân thuộc là Căn cứ Tà Thiết, thuộc xã Lộc Thành, thành phố Đồng Nai. Để hiểu vì sao khu rừng này được mệnh danh là 'Rừng Chính phủ', chúng ta hãy quay về bối cảnh những năm 1972 đến 1975.\n\nNgày bảy tháng Tư năm 1972, Lộc Ninh trở thành huyện giải phóng đầu tiên của miền Nam. Đầu năm 1973, ngay sau Hiệp định Paris, Bộ Chỉ huy Miền quyết định dời cơ quan đầu não từ vùng biên giới Tây Ninh về khu rừng nguyên sinh quanh sóc Tà Thiết, dọc hai bờ suối Khơlay. Vị trí này vừa kín đáo dưới nhiều tầng tán cây cổ thụ và bụi le dày đặc, vừa nằm sát điểm cuối đường Trường Sơn để tiếp nhận lực lượng, vũ khí từ hậu phương miền Bắc. Tại khu vực vòng trong, các cơ quan Bộ Tư lệnh, Tham mưu, Chính trị, Hậu cần cùng nơi ở và làm việc của các đồng chí Phạm Hùng, Thượng tướng Trần Văn Trà, Đại tướng Lê Đức Anh, Thiếu tướng Nguyễn Thị Định và Thượng tướng Trần Độ được bố trí phân tán cách nhau từ năm mươi đến hai trăm mét.\n\nĐiểm kỳ diệu trong kiến trúc Tà Thiết nằm ở tính thích nghi chiến tranh: mọi công trình đều làm theo lối bán âm, cột cây rừng, mái lợp lá trung quân — loại lá dày, dai và rất khó bắt lửa — nối liền với hầm chữ A qua mạng lưới giao thông hào. Để máy bay trinh sát không phát hiện khói nấu ăn, quân ta đào Bếp Hoàng Cầm âm dưới đất với hệ thống rãnh dẫn khói tản ra xa. Bước ngoặt vĩ đại nhất diễn ra vào tháng Tư năm 1975: ngày ba tháng Tư, đồng chí Phạm Hùng cùng đoàn Đại tướng Văn Tiến Dũng quán triệt chỉ thị của Bộ Chính trị; ngày tám tháng Tư, đồng chí Lê Đức Thọ phổ biến Nghị quyết thành lập Bộ Chỉ huy Chiến dịch giải phóng Sài Gòn – Gia Định ngay tại Hội trường Tà Thiết; và ngày mười bốn tháng Tư, chiến dịch chính thức mang tên Chiến dịch Hồ Chí Minh lịch sử.\n\nĐược xếp hạng Di tích Quốc gia năm 1988 và Di tích Quốc gia đặc biệt theo Quyết định số 2367 ngày hai mươi ba tháng mười hai năm 2015, khu căn cứ ngày nay đã được tôn tạo thêm Đền tưởng niệm, Đài tưởng niệm và Nhà truyền thống. Chúc bạn một hành trình về nguồn sâu sắc và nhiều khám phá ý nghĩa.",
        "pause_cues": "Chia 4 đoạn rõ ràng: Mở đầu định vị -> Chuyển căn cứ 1972–1973 -> Kiến trúc rừng & sự kiện tháng 04/1975 -> Xếp hạng & tôn tạo hiện nay; nghỉ 1 giây giữa các đoạn.",
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-03",
          "SRC-04",
          "SRC-05",
          "SRC-06",
          "SRC-09",
          "SRC-10",
          "SRC-12"
        ]
      }
    },
    "stop_scripts": [
      {
        "stop_id": "STOP-01",
        "title": "Cổng chào, Không gian rừng Tà Thiết và Giao thông hào – Hầm chữ A",
        "short_script": "Bạn đang đứng tại ngưỡng cửa khu rừng Căn cứ Tà Thiết ở xã Lộc Thành, thành phố Đồng Nai. Hãy nhìn tán rừng già và hệ thống giao thông hào nối tới hầm chữ A — chính lớp vỏ sinh thái và công sự ngầm này đã bảo vệ an toàn cho Bộ Chỉ huy Miền suốt giai đoạn 1973–1975.",
        "long_script": "Chào mừng bạn đến với điểm dừng đầu tiên của hành trình khám phá Căn cứ Tà Thiết, thuộc xã Lộc Thành, thành phố Đồng Nai. Trước ngày một tháng Bảy năm 2025, nơi đây là xã Lộc Thành, huyện Lộc Ninh, tỉnh Bình Phước; qua hai đợt sắp xếp đơn vị hành chính năm 2025 và tháng Tư năm 2026, địa bàn nay thuộc xã Lộc Thành, thành phố Đồng Nai. Khi bước vào khu vực vòng trong ven suối Khơlay, điều đầu tiên bạn nhận ra là không có tòa nhà đồ sộ nào lộ thiên, mà toàn bộ lán trại được bố trí phân tán dưới tán rừng nguyên sinh và bụi le dày đặc. Hãy quan sát các rãnh giao thông hào đào sâu nối với hầm chữ A gia cố bằng khung gỗ rừng: khi có báo động không kích, chỉ vài bước chân là cán bộ chỉ huy có thể xuống hầm trú ẩn an toàn.",
        "transcript": "Chào mừng bạn đến với điểm dừng đầu tiên của hành trình khám phá Căn cứ Tà Thiết, thuộc xã Lộc Thành, thành phố Đồng Nai. Trước ngày một tháng Bảy năm 2025, nơi đây là xã Lộc Thành, huyện Lộc Ninh, tỉnh Bình Phước; qua hai đợt sắp xếp đơn vị hành chính năm 2025 và tháng Tư năm 2026, địa bàn nay thuộc xã Lộc Thành, thành phố Đồng Nai. Khi bước vào khu vực vòng trong ven suối Khơlay, điều đầu tiên bạn nhận ra là không có tòa nhà đồ sộ nào lộ thiên, mà toàn bộ lán trại được bố trí phân tán dưới tán rừng nguyên sinh và bụi le dày đặc. Hãy quan sát các rãnh giao thông hào đào sâu nối với hầm chữ A gia cố bằng khung gỗ rừng: khi có báo động không kích, chỉ vài bước chân là cán bộ chỉ huy có thể xuống hầm trú ẩn an toàn.",
        "pause_cues": "Dừng nhẹ 0,5 giây sau phần giới thiệu địa danh hành chính mới để người nghe định vị không gian.",
        "pronunciation_guides": [
          {
            "term": "Tà Thiết",
            "reading_note": "Đọc rõ thanh huyền ở 'Tà' và thanh sắc ở 'Thiết'."
          },
          {
            "term": "Suối Khơlay",
            "reading_note": "Đọc liền mạch 'Khơ-lay', nhấn nhẹ âm tiết sau."
          }
        ],
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-02",
          "SRC-05",
          "SRC-06",
          "SRC-08"
        ]
      },
      {
        "stop_id": "STOP-02",
        "title": "Nhà ở và làm việc của Đồng chí Phạm Hùng và Thượng tướng Trần Văn Trà",
        "short_script": "Trước mắt bạn là khu nhà ở và làm việc của Chính ủy Phạm Hùng và Tư lệnh Trần Văn Trà. Được dựng theo lối bán âm bằng gỗ rừng và lợp lá trung quân khó bắt lửa, hai ngôi nhà mộc mạc này từng là nơi điều hành cao nhất của chiến trường B2.",
        "long_script": "Điểm dừng thứ hai đưa bạn vào khu nhà ở và làm việc của hai vị lãnh đạo cao nhất tại Bộ Tư lệnh Miền: đồng chí Phạm Hùng — Bí thư Trung ương Cục miền Nam, Chính ủy Miền — và Thượng tướng Trần Văn Trà — Tư lệnh Miền. Ngôi nhà của đồng chí Phạm Hùng dựng theo kiểu nhà trệt hai mái hai chái, nối trực tiếp với hầm chữ A; còn ngôi nhà của Thượng tướng Trần Văn Trà có kiến trúc năm nóc bốn mái, khéo léo đặt gần khu rẫy để đánh lừa máy bay trinh sát địch như chòi nương rẫy của đồng bào địa phương. Điểm chung dễ thấy là phần mái lợp dày bằng lá trung quân — loại lá rừng đặc biệt dai, bền và khó bén lửa, giúp che chắn an toàn trước bom đạn và thời tiết khắc nghiệt miền Đông.",
        "transcript": "Điểm dừng thứ hai đưa bạn vào khu nhà ở và làm việc của hai vị lãnh đạo cao nhất tại Bộ Tư lệnh Miền: đồng chí Phạm Hùng — Bí thư Trung ương Cục miền Nam, Chính ủy Miền — và Thượng tướng Trần Văn Trà — Tư lệnh Miền. Ngôi nhà của đồng chí Phạm Hùng dựng theo kiểu nhà trệt hai mái hai chái, nối trực tiếp với hầm chữ A; còn ngôi nhà của Thượng tướng Trần Văn Trà có kiến trúc năm nóc bốn mái, khéo léo đặt gần khu rẫy để đánh lừa máy bay trinh sát địch như chòi nương rẫy của đồng bào địa phương. Điểm chung dễ thấy là phần mái lợp dày bằng lá trung quân — loại lá rừng đặc biệt dai, bền và khó bén lửa, giúp che chắn an toàn trước bom đạn và thời tiết khắc nghiệt miền Đông.",
        "pause_cues": "Đọc chậm rõ đoạn so sánh hai mái hai chái với năm nóc bốn mái và phần giải thích công dụng của lá trung quân.",
        "pronunciation_guides": [
          {
            "term": "Lá trung quân",
            "reading_note": "Đọc rõ 'trung quân', giải thích nhanh là loại lá rừng bền và khó bắt lửa."
          }
        ],
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-02",
          "SRC-09",
          "SRC-11"
        ]
      },
      {
        "stop_id": "STOP-03",
        "title": "Cụm nhà làm việc của Đại tướng Lê Đức Anh, Thiếu tướng Nguyễn Thị Định và Thượng tướng Trần Độ",
        "short_script": "Dưới tán rừng này là khu nhà làm việc của Đại tướng Lê Đức Anh, Thiếu tướng Nguyễn Thị Định và Thượng tướng Trần Độ. Bố trí cách nhau hàng chục mét để giữ an toàn, từng căn nhà đều mang dấu ấn sống và chiến đấu giản dị của tập thể Bộ Tư lệnh Miền.",
        "long_script": "Tiếp tục men theo lối rừng, chúng ta đến cụm nhà làm việc của các đồng chí lãnh đạo chủ chốt khác trong Bộ Chỉ huy Miền: Đại tướng Lê Đức Anh — khi ấy là Phó Tư lệnh kiêm Tham mưu trưởng Miền; Thiếu tướng Nguyễn Thị Định — nữ tướng Phó Tư lệnh Miền; và Thượng tướng Trần Độ — Phó Chính ủy kiêm Phó Bí thư Quân ủy Miền. Mỗi ngôi nhà chỉ rộng vài chục mét vuông, đồ đạc bên trong rất đơn sơ với bàn ghế gỗ rừng, bản đồ và chiếc võng dã chiến. Đặc biệt, sự hiện diện của khu nhà làm việc của cô Ba Định — nữ tướng duy nhất của Quân đội nhân dân Việt Nam trong kháng chiến chống Mỹ — ngay tại đại bản doanh Tà Thiết là minh chứng đầy tự hào cho bản lĩnh và trí tuệ của phụ nữ Việt Nam.",
        "transcript": "Tiếp tục men theo lối rừng, chúng ta đến cụm nhà làm việc của các đồng chí lãnh đạo chủ chốt khác trong Bộ Chỉ huy Miền: Đại tướng Lê Đức Anh — khi ấy là Phó Tư lệnh kiêm Tham mưu trưởng Miền; Thiếu tướng Nguyễn Thị Định — nữ tướng Phó Tư lệnh Miền; và Thượng tướng Trần Độ — Phó Chính ủy kiêm Phó Bí thư Quân ủy Miền. Mỗi ngôi nhà chỉ rộng vài chục mét vuông, đồ đạc bên trong rất đơn sơ với bàn ghế gỗ rừng, bản đồ và chiếc võng dã chiến. Đặc biệt, sự hiện diện của khu nhà làm việc của cô Ba Định — nữ tướng duy nhất của Quân đội nhân dân Việt Nam trong kháng chiến chống Mỹ — ngay tại đại bản doanh Tà Thiết là minh chứng đầy tự hào cho bản lĩnh và trí tuệ của phụ nữ Việt Nam.",
        "pause_cues": "Nhấn nhẹ giọng trân trọng khi nhắc đến nữ tướng Nguyễn Thị Định (cô Ba Định).",
        "pronunciation_guides": [
          {
            "term": "Cô Ba Định",
            "reading_note": "Tên gọi thân mật của Thiếu tướng Nguyễn Thị Định tại chiến trường miền Nam."
          }
        ],
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-02",
          "SRC-09",
          "SRC-11",
          "SRC-17"
        ]
      },
      {
        "stop_id": "STOP-04",
        "title": "Hội trường Bộ Chỉ huy Miền và Hầm giao ban chiến lược",
        "short_script": "Đây là Hội trường và Hầm giao ban — nơi ra đời những quyết định lịch sử tháng Tư năm 1975. Chính tại không gian đào âm dưới tán rừng này, Bộ Chỉ huy Chiến dịch giải phóng Sài Gòn – Gia Định được thành lập và đổi tên thành Chiến dịch Hồ Chí Minh.",
        "long_script": "Chúng ta đang đứng tại điểm dừng mang ý nghĩa lịch sử đặc biệt nhất trong toàn căn cứ: Hội trường Bộ Chỉ huy Miền và Hầm giao ban chiến lược. Công trình được đào âm một phần xuống lòng đất, gia cố bằng những thân gỗ rừng chắc chắn và phủ nhiều lớp lá trung quân ở mái để che ánh sáng đèn họp ban đêm cũng như giảm sức công phá của bom pháo. Vào tháng Tư năm 1975 lịch sử, tại đây đã diễn ra ba sự kiện nối tiếp nhau: ngày ba tháng Tư quán triệt chỉ thị của Bộ Chính trị; ngày tám tháng Tư đồng chí Lê Đức Thọ phổ biến Nghị quyết thành lập Bộ Chỉ huy Chiến dịch giải phóng Sài Gòn – Gia Định; và ngày mười bốn tháng Tư tiếp nhận điện mật số 37 đổi tên thành Chiến dịch Hồ Chí Minh, mở đầu cuộc tổng tiến công thống nhất non sông.",
        "transcript": "Chúng ta đang đứng tại điểm dừng mang ý nghĩa lịch sử đặc biệt nhất trong toàn căn cứ: Hội trường Bộ Chỉ huy Miền và Hầm giao ban chiến lược. Công trình được đào âm một phần xuống lòng đất, gia cố bằng những thân gỗ rừng chắc chắn và phủ nhiều lớp lá trung quân ở mái để che ánh sáng đèn họp ban đêm cũng như giảm sức công phá của bom pháo. Vào tháng Tư năm 1975 lịch sử, tại đây đã diễn ra ba sự kiện nối tiếp nhau: ngày ba tháng Tư quán triệt chỉ thị của Bộ Chính trị; ngày tám tháng Tư đồng chí Lê Đức Thọ phổ biến Nghị quyết thành lập Bộ Chỉ huy Chiến dịch giải phóng Sài Gòn – Gia Định; và ngày mười bốn tháng Tư tiếp nhận điện mật số 37 đổi tên thành Chiến dịch Hồ Chí Minh, mở đầu cuộc tổng tiến công thống nhất non sông.",
        "pause_cues": "Đọc chậm rõ từng mốc ngày 03/04, 08/04 và 14/04/1975 để người nghe theo dõi mạch lịch sử.",
        "pronunciation_guides": [
          {
            "term": "Hầm giao ban",
            "reading_note": "Đọc rõ từng tiếng, nhấn nhẹ 'giao ban' — nơi họp bàn chỉ huy hàng ngày."
          }
        ],
        "verification_status": "verified",
        "source_ids": [
          "SRC-09",
          "SRC-10",
          "SRC-11",
          "SRC-12"
        ]
      },
      {
        "stop_id": "STOP-05",
        "title": "Bếp Hoàng Cầm (Đại Táo)",
        "short_script": "Đây là Bếp Hoàng Cầm, hay còn gọi là Đại Táo — khu bếp dã chiến rộng hơn một trăm mét vuông nhưng không để lộ một làn khói lên trời nhờ hệ thống rãnh dẫn khói đào âm dưới lòng đất.",
        "long_script": "Một câu hỏi thú vị khi tham quan căn cứ giữa rừng: hàng trăm cán bộ, chiến sĩ ăn uống mỗi ngày mà làm sao máy bay trinh sát địch không nhìn thấy khói bếp? Câu trả lời nằm ngay tại Bếp Hoàng Cầm, hay Đại Táo, trước mặt bạn. Theo hồ sơ di sản, khu bếp có diện tích xây dựng khoảng một trăm lẻ chín mét vuông và mở rộng tới chín trăm chín mươi mét vuông nếu tính cả giao thông hào bao quanh. Thay vì để khói bay thẳng lên cao, người ta đào những đường rãnh hầm dài tỏa ra từ bếp đun qua lớp đất ẩm. Khói đi qua các rãnh này sẽ nguội dần và thoát mỏng sát mặt đất dưới tán cây bụi, giữ bí mật tuyệt đối cho cơ quan đầu não.",
        "transcript": "Một câu hỏi thú vị khi tham quan căn cứ giữa rừng: hàng trăm cán bộ, chiến sĩ ăn uống mỗi ngày mà làm sao máy bay trinh sát địch không nhìn thấy khói bếp? Câu trả lời nằm ngay tại Bếp Hoàng Cầm, hay Đại Táo, trước mặt bạn. Theo hồ sơ di sản, khu bếp có diện tích xây dựng khoảng một trăm lẻ chín mét vuông và mở rộng tới chín trăm chín mươi mét vuông nếu tính cả giao thông hào bao quanh. Thay vì để khói bay thẳng lên cao, người ta đào những đường rãnh hầm dài tỏa ra từ bếp đun qua lớp đất ẩm. Khói đi qua các rãnh này sẽ nguội dần và thoát mỏng sát mặt đất dưới tán cây bụi, giữ bí mật tuyệt đối cho cơ quan đầu não.",
        "pause_cues": "Dừng 0,5 giây sau câu hỏi mở đầu để kích thích sự tò mò của học sinh.",
        "pronunciation_guides": [
          {
            "term": "Đại Táo",
            "reading_note": "Tên gọi của khu bếp lớn (Táo nghĩa là bếp), đọc thanh sắc ở cả hai tiếng."
          }
        ],
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-08",
          "SRC-11"
        ]
      },
      {
        "stop_id": "STOP-06",
        "title": "Đền tưởng niệm, Đài tưởng niệm và Nhà truyền thống – Phòng trưng bày",
        "short_script": "Hành trình khép lại tại Đền tưởng niệm, Đài tưởng niệm và Nhà truyền thống. Đây là không gian trang nghiêm hoàn thành tôn tạo giai đoạn 2017–2019 để tri ân anh hùng liệt sĩ và lưu giữ hàng nghìn tư liệu, hiện vật về Căn cứ Tà Thiết.",
        "long_script": "Chúng ta khép lại chuyến về nguồn tại cụm Đền tưởng niệm, Đài tưởng niệm và Nhà truyền thống – Phòng trưng bày lưu niệm. Sau khi Căn cứ Tà Thiết được Thủ tướng Chính phủ công nhận là Di tích Quốc gia đặc biệt vào ngày hai mươi ba tháng mười hai năm 2015, các công trình tưởng niệm và trưng bày này đã được xây dựng khang trang trong giai đoạn 2017 đến 2019, tách biệt hợp lý với vùng lán trại trong rừng. Tại Đền tưởng niệm, bạn có thể dâng hương tưởng nhớ Chủ tịch Hồ Chí Minh và các anh hùng liệt sĩ đã ngã xuống. Sau đó, hãy ghé Nhà truyền thống để quan sát trực tiếp bản đồ Chiến dịch Hồ Chí Minh cùng nhiều kỷ vật gốc, rồi hoàn thành bộ câu hỏi Quiz để lưu lại dấu ấn công dân số thành phố Đồng Nai.",
        "transcript": "Chúng ta khép lại chuyến về nguồn tại cụm Đền tưởng niệm, Đài tưởng niệm và Nhà truyền thống – Phòng trưng bày lưu niệm. Sau khi Căn cứ Tà Thiết được Thủ tướng Chính phủ công nhận là Di tích Quốc gia đặc biệt vào ngày hai mươi ba tháng mười hai năm 2015, các công trình tưởng niệm và trưng bày này đã được xây dựng khang trang trong giai đoạn 2017 đến 2019, tách biệt hợp lý với vùng lán trại trong rừng. Tại Đền tưởng niệm, bạn có thể dâng hương tưởng nhớ Chủ tịch Hồ Chí Minh và các anh hùng liệt sĩ đã ngã xuống. Sau đó, hãy ghé Nhà truyền thống để quan sát trực tiếp bản đồ Chiến dịch Hồ Chí Minh cùng nhiều kỷ vật gốc, rồi hoàn thành bộ câu hỏi Quiz để lưu lại dấu ấn công dân số thành phố Đồng Nai.",
        "pause_cues": "Giữ âm điệu trang nghiêm, sâu lắng ở đoạn nhắc tới Đền tưởng niệm và kết thúc nhẹ nhàng khích lệ làm Quiz.",
        "pronunciation_guides": [
          {
            "term": "2367/QĐ-TTg",
            "reading_note": "Đọc gọn là Quyết định số hai ba sáu bảy của Thủ tướng Chính phủ."
          }
        ],
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-03",
          "SRC-08",
          "SRC-15",
          "SRC-16"
        ]
      }
    ]
  },
  "gallery": [
    {
      "id": "IMG-01",
      "category": "Ảnh toàn cảnh",
      "title": "Toàn cảnh Tượng đài, Khu tưởng niệm và rừng tự nhiên Căn cứ Tà Thiết nhìn từ trên cao",
      "description": "Góc nhìn từ trên cao bao quát khu vực Tượng đài, Đền tưởng niệm và thảm rừng tự nhiên xanh thẳm bao quanh Khu di tích Quốc gia đặc biệt Căn cứ Tà Thiết.",
      "related_architecture_ids": [
        "ARCH-01",
        "ARCH-07"
      ],
      "image_content": "Toàn cảnh Khu tưởng niệm, Tượng đài và rừng tự nhiên Căn cứ Tà Thiết nhìn từ trên cao.",
      "url": "https://ditichtathiet.vn/api/media/file/4.jpg",
      "source_name": "Cổng thông tin Khu di tích Căn cứ Tà Thiết (ditichtathiet.vn)",
      "source_url": "https://ditichtathiet.vn/diem-tham-quan/khu-tuong-niem",
      "author": null,
      "license": "Cổng thông tin chính thức Khu di tích Quốc gia đặc biệt Chỉ huy Miền Tà Thiết / ghi nguồn khi sử dụng",
      "resolution": "3840x2160",
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh độ phân giải cao từ cổng thông tin chính thức của Khu di tích (ditichtathiet.vn); ghi rõ nguồn khi sử dụng cho mục đích giáo dục.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-03"
      ]
    },
    {
      "id": "IMG-02",
      "category": "Ảnh toàn cảnh",
      "title": "Cổng chào Khu di tích Quốc gia đặc biệt Căn cứ Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam",
      "description": "Cổng chào chính dẫn vào Khu di tích lịch sử Quốc gia đặc biệt Căn cứ Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam (Căn cứ Tà Thiết) dưới tán rừng tự nhiên.",
      "related_architecture_ids": [
        "ARCH-01"
      ],
      "image_content": "Cổng chào Khu di tích Quốc gia đặc biệt Căn cứ Tà Thiết và lối vào giữa rừng cây.",
      "url": "https://52hz.vn/wp-content/uploads/2023/06/cong-vao-khu-can-cu-ta-thiet.jpg",
      "source_name": "52hz.vn",
      "source_url": "https://52hz.vn/khu-can-cu-ta-thiet/",
      "author": null,
      "license": "Tư liệu tham khảo trên 52hz.vn / ghi nguồn khi sử dụng",
      "resolution": null,
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh tư liệu tham khảo từ chuyên trang du lịch 52hz.vn; ghi rõ nguồn khi trích dẫn.",
      "verification_status": "corroborated",
      "source_ids": [
        "SRC-19"
      ]
    },
    {
      "id": "IMG-03",
      "category": "Ảnh từng công trình",
      "title": "Nhà làm việc và nơi ở của đồng chí Phạm Hùng – Chính ủy Bộ Chỉ huy Miền (1973–1975)",
      "description": "Ngôi nhà bán âm lợp lá trung quân gắn với thời gian làm việc của đồng chí Phạm Hùng – Bí thư Trung ương Cục, Chính ủy Bộ Chỉ huy Miền tại Căn cứ Tà Thiết.",
      "related_architecture_ids": [
        "ARCH-02"
      ],
      "image_content": "Kiến trúc nhà làm việc và nơi ở của đồng chí Phạm Hùng giữa rừng Tà Thiết.",
      "url": "https://ditichtathiet.vn/api/media/file/nha%20Dc%20Pham%20Hung%20(2).png",
      "source_name": "Cổng thông tin Khu di tích Căn cứ Tà Thiết (ditichtathiet.vn)",
      "source_url": "https://ditichtathiet.vn/diem-tham-quan/nha-chinh-uy-pham-hung",
      "author": null,
      "license": "Cổng thông tin chính thức Khu di tích Quốc gia đặc biệt Chỉ huy Miền Tà Thiết / ghi nguồn khi sử dụng",
      "resolution": "1653x951",
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh công trình phục dựng từ cổng thông tin chính thức ditichtathiet.vn; ghi rõ nguồn khi sử dụng.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-03"
      ]
    },
    {
      "id": "IMG-04",
      "category": "Ảnh từng công trình",
      "title": "Nhà làm việc và nơi ở của Thượng tướng Trần Văn Trà – Tư lệnh Bộ Chỉ huy Miền (1973–1975)",
      "description": "Công trình nhà sàn lợp lá trung quân kết hợp hầm trú ẩn bên dưới, nơi ở và làm việc của Thượng tướng Trần Văn Trà trong giai đoạn chuẩn bị Tổng tiến công và nổi dậy mùa Xuân 1975.",
      "related_architecture_ids": [
        "ARCH-03"
      ],
      "image_content": "Nhà sàn lợp lá trung quân và hầm trú ẩn bên dưới của Tư lệnh Trần Văn Trà.",
      "url": "https://ditichtathiet.vn/api/media/file/nha%20dc%20Tran%20Van%20Tra2.png",
      "source_name": "Cổng thông tin Khu di tích Căn cứ Tà Thiết (ditichtathiet.vn)",
      "source_url": "https://ditichtathiet.vn/diem-tham-quan/nha-tu-lenh-tran-van-tra",
      "author": null,
      "license": "Cổng thông tin chính thức Khu di tích Quốc gia đặc biệt Chỉ huy Miền Tà Thiết / ghi nguồn khi sử dụng",
      "resolution": null,
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh công trình từ cổng thông tin chính thức ditichtathiet.vn; ghi rõ nguồn khi sử dụng.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-03"
      ]
    },
    {
      "id": "IMG-05",
      "category": "Ảnh từng công trình",
      "title": "Nhà làm việc và nơi ở của Thiếu tướng Nguyễn Thị Định – Phó Tư lệnh Bộ Chỉ huy Miền (1973–1975)",
      "description": "Ngôi nhà có kiến trúc nửa chìm nửa nổi giữa rừng Tà Thiết, gắn với thời gian công tác của Thiếu tướng Nguyễn Thị Định trên cương vị Phó Tư lệnh Bộ Chỉ huy Miền.",
      "related_architecture_ids": [
        "ARCH-04"
      ],
      "image_content": "Nhà làm việc nửa chìm nửa nổi của Thiếu tướng Nguyễn Thị Định dưới tán rừng Tà Thiết.",
      "url": "https://ditichtathiet.vn/api/media/file/Nha%20dc%20Nguyen%20Thi%20Dinh%20(2).png",
      "source_name": "Cổng thông tin Khu di tích Căn cứ Tà Thiết (ditichtathiet.vn)",
      "source_url": "https://ditichtathiet.vn/diem-tham-quan/nha-pho-tu-lenh-nguyen-thi-dinh",
      "author": null,
      "license": "Cổng thông tin chính thức Khu di tích Quốc gia đặc biệt Chỉ huy Miền Tà Thiết / ghi nguồn khi sử dụng",
      "resolution": "1672x941",
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh công trình từ cổng thông tin chính thức ditichtathiet.vn; ghi rõ nguồn khi sử dụng.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-03"
      ]
    },
    {
      "id": "IMG-06",
      "category": "Ảnh từng công trình",
      "title": "Hội trường Bộ Chỉ huy Miền tại Căn cứ Tà Thiết",
      "description": "Hội trường dã chiến nơi tổ chức các hội nghị chiến lược quan trọng và tiếp đón phái đoàn chuẩn bị cho Chiến dịch Hồ Chí Minh lịch sử tháng 04/1975.",
      "related_architecture_ids": [
        "ARCH-05"
      ],
      "image_content": "Ngoại thất và không gian Hội trường Bộ Chỉ huy Miền lợp lá trung quân.",
      "url": "https://ditichtathiet.vn/api/media/file/hoi%20truong.png",
      "source_name": "Cổng thông tin Khu di tích Căn cứ Tà Thiết (ditichtathiet.vn)",
      "source_url": "https://ditichtathiet.vn/diem-tham-quan/hoi-truong-bo-chi-huy-mien",
      "author": null,
      "license": "Cổng thông tin chính thức Khu di tích Quốc gia đặc biệt Chỉ huy Miền Tà Thiết / ghi nguồn khi sử dụng",
      "resolution": null,
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh công trình từ cổng thông tin chính thức ditichtathiet.vn; ghi rõ nguồn khi sử dụng.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-03"
      ]
    },
    {
      "id": "IMG-07",
      "category": "Ảnh từng công trình",
      "title": "Hầm giao ban Bộ Chỉ huy Miền giữa tán rừng Tà Thiết",
      "description": "Công trình hầm bán kiên cố âm dưới lòng đất, ngụy trang kín đáo dưới tán rừng già, nơi diễn ra các cuộc họp giao ban chiến lược của Bộ Chỉ huy Miền.",
      "related_architecture_ids": [
        "ARCH-05"
      ],
      "image_content": "Hầm giao ban bán âm dưới tán rừng Căn cứ Tà Thiết.",
      "url": "https://ditichtathiet.vn/api/media/file/ham%20giao%20ban%202.png",
      "source_name": "Cổng thông tin Khu di tích Căn cứ Tà Thiết (ditichtathiet.vn)",
      "source_url": "https://ditichtathiet.vn/diem-tham-quan/ham-giao-ban",
      "author": null,
      "license": "Cổng thông tin chính thức Khu di tích Quốc gia đặc biệt Chỉ huy Miền Tà Thiết / ghi nguồn khi sử dụng",
      "resolution": "1672x941",
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh công trình từ cổng thông tin chính thức ditichtathiet.vn; ghi rõ nguồn khi sử dụng.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-03"
      ]
    },
    {
      "id": "IMG-08",
      "category": "Ảnh chi tiết kiến trúc",
      "title": "Hầm chữ A và hệ thống giao thông hào tại Căn cứ Tà Thiết",
      "description": "Cấu trúc hầm chữ A truyền thống kết hợp giao thông hào phòng tránh bom pháo, thể hiện rõ cửa hầm ngoài trời và hệ kèo gỗ chữ A chịu lực bên trong.",
      "related_architecture_ids": [
        "ARCH-01"
      ],
      "image_content": "Cửa hầm chữ A, giao thông hào và kết cấu kèo chữ A bên trong hầm.",
      "url": "https://ditichtathiet.vn/api/media/file/ham%20chu%20A.png",
      "source_name": "Cổng thông tin Khu di tích Căn cứ Tà Thiết (ditichtathiet.vn)",
      "source_url": "https://ditichtathiet.vn/diem-tham-quan/ham-chu-a",
      "author": null,
      "license": "Cổng thông tin chính thức Khu di tích Quốc gia đặc biệt Chỉ huy Miền Tà Thiết / ghi nguồn khi sử dụng",
      "resolution": null,
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh chi tiết kết cấu hầm chữ A từ cổng thông tin chính thức ditichtathiet.vn; ghi rõ nguồn khi sử dụng.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-03"
      ]
    },
    {
      "id": "IMG-09",
      "category": "Ảnh chi tiết kiến trúc",
      "title": "Bếp Hoàng Cầm tại Căn cứ Tà Thiết",
      "description": "Bếp dã chiến với hệ thống lò đào âm và rãnh dẫn khói tản nhánh dưới mặt đất giúp giấu khói tuyệt đối, phục vụ hậu cần cho Bộ Chỉ huy Miền giai đoạn 1973–1975.",
      "related_architecture_ids": [
        "ARCH-06"
      ],
      "image_content": "Khu vực Bếp Hoàng Cầm với mái che dã chiến và hệ thống tản khói ngầm.",
      "url": "https://ditichtathiet.vn/api/media/file/bep%20hoang%20cam%20(2).png",
      "source_name": "Cổng thông tin Khu di tích Căn cứ Tà Thiết (ditichtathiet.vn)",
      "source_url": "https://ditichtathiet.vn/diem-tham-quan/bep-hoang-cam",
      "author": null,
      "license": "Cổng thông tin chính thức Khu di tích Quốc gia đặc biệt Chỉ huy Miền Tà Thiết / ghi nguồn khi sử dụng",
      "resolution": "1670x942",
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh minh họa công trình hậu cần phục vụ học sinh phân tích nguyên lý tản khói STEM/STEAM; nguồn ditichtathiet.vn.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-03"
      ]
    },
    {
      "id": "IMG-10",
      "category": "Ảnh hiện vật",
      "title": "Nhà Trưng bày tư liệu, hiện vật về Căn cứ và Bộ Chỉ huy Miền (1960–1975)",
      "description": "Không gian Nhà Trưng bày lưu giữ hình ảnh, bản đồ tác chiến và hiện vật lịch sử gắn liền với quá trình hình thành, hoạt động của Bộ Chỉ huy Miền (1960–1975).",
      "related_architecture_ids": [
        "ARCH-08"
      ],
      "image_content": "Công trình Nhà Trưng bày tư liệu, hiện vật tại Khu di tích Căn cứ Tà Thiết.",
      "url": "https://ditichtathiet.vn/api/media/file/nha%20trung%20bay.png",
      "source_name": "Cổng thông tin Khu di tích Căn cứ Tà Thiết (ditichtathiet.vn)",
      "source_url": "https://ditichtathiet.vn/diem-tham-quan/nha-trung-bay-bo-sung",
      "author": null,
      "license": "Cổng thông tin chính thức Khu di tích Quốc gia đặc biệt Chỉ huy Miền Tà Thiết / ghi nguồn khi sử dụng",
      "resolution": "2843x1622",
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh từ cổng thông tin chính thức ditichtathiet.vn; ghi rõ nguồn khi sử dụng.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-03"
      ]
    },
    {
      "id": "IMG-REQ-01",
      "category": "Ảnh từng công trình",
      "title": "Ảnh nhà làm việc của Đại tướng Lê Đức Anh và Thượng tướng Trần Độ",
      "description": "Cần bổ sung ảnh chụp thực địa riêng từng khu nhà làm việc của Đại tướng Lê Đức Anh và Thượng tướng Trần Độ kèm bảng tên di tích tại chỗ.",
      "related_architecture_ids": [
        "ARCH-04"
      ],
      "image_content": "Nhà làm việc của Đại tướng Lê Đức Anh và Thượng tướng Trần Độ cùng bảng giới thiệu tại di tích.",
      "url": null,
      "source_name": null,
      "source_url": null,
      "author": null,
      "license": null,
      "resolution": null,
      "accessed_date": null,
      "usage_notes": "image_required — Đã có ảnh nhà làm việc Thiếu tướng Nguyễn Thị Định (IMG-05); cần chụp bổ sung riêng hai căn còn lại khi khảo sát thực địa.",
      "verification_status": "field_verification_required",
      "source_ids": []
    },
    {
      "id": "IMG-REQ-02",
      "category": "Ảnh hiện vật",
      "title": "Ảnh cận cảnh Đền tưởng niệm, Khu nhà bia và tư liệu trưng bày bên trong Nhà truyền thống",
      "description": "Cần bổ sung ảnh cận cảnh Đền tưởng niệm, Khu nhà bia và ảnh chụp được phép các bản đồ, hiện vật trưng bày bên trong Nhà truyền thống.",
      "related_architecture_ids": [
        "ARCH-07",
        "ARCH-08"
      ],
      "image_content": "Không gian bên trong Đền tưởng niệm, Khu nhà bia và tủ trưng bày tư liệu Chiến dịch Hồ Chí Minh.",
      "url": null,
      "source_name": null,
      "source_url": null,
      "author": null,
      "license": null,
      "resolution": null,
      "accessed_date": null,
      "usage_notes": "image_required — Cần xin phép Ban quản lý khu di tích trước khi chụp bên trong Đền tưởng niệm và tủ hiện vật Nhà truyền thống.",
      "verification_status": "field_verification_required",
      "source_ids": []
    }
  ],
  "quiz": {
    "title": "Bộ câu hỏi khám phá Căn cứ Tà Thiết (Căn cứ Bộ Chỉ huy Miền)",
    "total_questions": 16,
    "levels": [
      "level_1_remember",
      "level_2_understand",
      "level_3_analyze",
      "level_4_field_observation"
    ],
    "questions": [
      {
        "id": "Q-01",
        "topic": "Lịch sử chuyển căn cứ",
        "level": "level_1_remember",
        "question_type": "multiple_choice",
        "question": "Sau Hiệp định Paris đầu năm 1973, Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam đã chuyển cơ quan đầu não từ vùng căn cứ nào về xây dựng Căn cứ Tà Thiết?",
        "options": {
          "A": "Từ Chiến khu Đ (tỉnh Đồng Nai cũ)",
          "B": "Từ khu vực Sóc Con Trăng (tỉnh Tây Ninh)",
          "C": "Từ Căn cứ Rừng Sác (Cần Giờ)",
          "D": "Từ U Minh Thượng (Kiên Giang)"
        },
        "correct_answer": "B",
        "explanation": "Sau khi huyện Lộc Ninh được giải phóng (07/04/1972) và Hiệp định Paris được ký kết (1973), Trung ương Cục và Bộ Tư lệnh Miền dời cơ quan đầu não từ khu vực Sóc Con Trăng (Tây Ninh) về khu rừng Tà Thiết, xã Lộc Thành.",
        "points": 10,
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-10"
        ]
      },
      {
        "id": "Q-02",
        "topic": "Địa giới hành chính hiện hành",
        "level": "level_1_remember",
        "question_type": "multiple_choice",
        "question": "Theo Nghị quyết số 1662/NQ-UBTVQH15 (từ 01/07/2025) và Nghị quyết số 30/2026/QH16 cùng Nghị quyết số 237/NQ-UBTVQH16 (từ 30/04/2026), Căn cứ Tà Thiết hiện nay thuộc đơn vị hành chính nào?",
        "options": {
          "A": "Xã Lộc Thành, huyện Lộc Ninh, tỉnh Bình Phước",
          "B": "Phường Lộc Ninh, thành phố Đồng Nai",
          "C": "Xã Lộc Thành, thành phố Đồng Nai",
          "D": "Xã Lộc Thịnh, tỉnh Đồng Nai"
        },
        "correct_answer": "C",
        "explanation": "Từ 01/07/2025 (NQ 1662/NQ-UBTVQH15), xã Lộc Thành (cũ) và xã Lộc Thịnh hợp nhất thành xã Lộc Thành mới thuộc tỉnh Đồng Nai (bỏ cấp huyện). Từ 30/04/2026 (NQ 30/2026/QH16 và NQ 237/NQ-UBTVQH16), xã Lộc Ninh được nâng lên phường Lộc Ninh, còn xã Lộc Thành giữ nguyên là xã trực thuộc thành phố Đồng Nai.",
        "points": 10,
        "verification_status": "verified",
        "source_ids": [
          "SRC-05",
          "SRC-06",
          "SRC-07"
        ]
      },
      {
        "id": "Q-03",
        "topic": "Pháp lý xếp hạng di tích",
        "level": "level_1_remember",
        "question_type": "multiple_choice",
        "question": "Căn cứ Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam (Căn cứ Tà Thiết) được Thủ tướng Chính phủ xếp hạng Di tích Quốc gia đặc biệt vào ngày nào và theo quyết định số bao nhiêu?",
        "options": {
          "A": "Ngày 16/11/1988 theo Quyết định số 1288/VH-QĐ",
          "B": "Ngày 23/12/2015 theo Quyết định số 2367/QĐ-TTg",
          "C": "Ngày 08/04/1975 theo Điện mật số 37/TK",
          "D": "Ngày 18/08/2016 theo Quyết định số 2894/QĐ-BVHTTDL"
        },
        "correct_answer": "B",
        "explanation": "Ngày 23/12/2015, Thủ tướng Chính phủ ký Quyết định số 2367/QĐ-TTg xếp hạng Căn cứ Tà Thiết là Di tích Quốc gia đặc biệt (trước đó di tích được Bộ Văn hóa xếp hạng Di tích lịch sử cấp Quốc gia ngày 16/11/1988 theo Quyết định 1288/VH-QĐ).",
        "points": 10,
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-03",
          "SRC-04"
        ]
      },
      {
        "id": "Q-04",
        "topic": "Sự kiện Chiến dịch Hồ Chí Minh",
        "level": "level_1_remember",
        "question_type": "multiple_choice",
        "question": "Sự kiện trọng đại nào đã diễn ra tại Hội trường Căn cứ Tà Thiết vào ngày 08/04/1975?",
        "options": {
          "A": "Ký kết Hiệp định Paris chấm dứt chiến tranh",
          "B": "Giải phóng hoàn toàn huyện Lộc Ninh",
          "C": "Đồng chí Lê Đức Thọ phổ biến Nghị quyết thành lập Bộ Chỉ huy Chiến dịch giải phóng Sài Gòn – Gia Định",
          "D": "Khánh thành Đền tưởng niệm và Đài tưởng niệm của khu di tích"
        },
        "correct_answer": "C",
        "explanation": "Ngày 08/04/1975 tại Hội trường Bộ Chỉ huy Miền ở Tà Thiết, đồng chí Lê Đức Thọ thay mặt Bộ Chính trị phổ biến Nghị quyết thành lập Bộ Chỉ huy Chiến dịch giải phóng Sài Gòn – Gia Định (đến ngày 14/04/1975 đổi tên thành Chiến dịch Hồ Chí Minh).",
        "points": 10,
        "verification_status": "verified",
        "source_ids": [
          "SRC-09",
          "SRC-10",
          "SRC-12"
        ]
      },
      {
        "id": "Q-05",
        "topic": "Nhân vật lịch sử tại căn cứ",
        "level": "level_1_remember",
        "question_type": "multiple_choice",
        "question": "Nữ tướng nào từng là Phó Tư lệnh Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam và có nhà ở, làm việc được bảo tồn tại Căn cứ Tà Thiết?",
        "options": {
          "A": "Nguyễn Thị Bình",
          "B": "Nguyễn Thị Định",
          "C": "Võ Thị Sáu",
          "D": "Nguyễn Thị Minh Khai"
        },
        "correct_answer": "B",
        "explanation": "Thiếu tướng Nguyễn Thị Định (cô Ba Định) giữ chức Phó Tư lệnh Quân giải phóng miền Nam Việt Nam; khu nhà ở và làm việc của bà tại Căn cứ Tà Thiết được bảo tồn cùng với nhà làm việc của Phạm Hùng, Trần Văn Trà, Lê Đức Anh và Trần Độ.",
        "points": 10,
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-09",
          "SRC-11"
        ]
      },
      {
        "id": "Q-06",
        "topic": "Lợi thế địa chiến lược",
        "level": "level_2_understand",
        "question_type": "multiple_choice",
        "question": "Vì sao khu rừng Tà Thiết (Lộc Thành, Lộc Ninh) được chọn làm đại bản doanh cuối cùng của Bộ Chỉ huy Miền giai đoạn 1973–1975?",
        "options": {
          "A": "Vì nằm ngay cạnh cảng biển nước sâu dễ đón tàu chở hàng",
          "B": "Vì nằm trong vùng giải phóng Lộc Ninh rộng lớn, sát điểm cuối đường Trường Sơn và có rừng già, suối Khơlay che chở kín đáo",
          "C": "Vì khu vực này có nhiều tòa nhà kiên cố do Pháp xây dựng từ trước",
          "D": "Vì nằm ở trung tâm đô thị Sài Gòn để tiện liên lạc"
        },
        "correct_answer": "B",
        "explanation": "Lộc Ninh là huyện giải phóng đầu tiên của miền Nam (07/04/1972) và là điểm cuối tuyến đường Trường Sơn (559), vừa thuận lợi tiếp nhận chi viện từ miền Bắc, vừa có rừng già và suối Khơlay đảm bảo bí mật cho cơ quan đầu não.",
        "points": 15,
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-09",
          "SRC-10"
        ]
      },
      {
        "id": "Q-07",
        "topic": "Vật liệu kiến trúc rừng",
        "level": "level_2_understand",
        "question_type": "multiple_choice",
        "question": "Loại lá rừng nào được dùng phổ biến nhất để lợp mái các nhà làm việc, hội trường và hầm giao ban tại Căn cứ Tà Thiết và vì sao?",
        "options": {
          "A": "Lá chuối rừng vì dễ hái và mềm",
          "B": "Lá trung quân vì có độ bền cao, dai và đặc biệt khó bắt lửa",
          "C": "Lá thông vì tạo mùi thơm chống côn trùng",
          "D": "Lá sen khô vì chống thấm tuyệt đối"
        },
        "correct_answer": "B",
        "explanation": "Các công trình ở Tà Thiết lợp bằng lá trung quân — loại lá rừng miền Đông bền nhiều năm và rất khó bén lửa, giúp hạn chế cháy nổ trước bom pháo địch.",
        "points": 15,
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-11"
        ]
      },
      {
        "id": "Q-08",
        "topic": "Kỹ thuật Bếp Hoàng Cầm",
        "level": "level_2_understand",
        "question_type": "multiple_choice",
        "question": "Mục đích chính của hệ thống đường rãnh đào âm dưới lòng đất tại Bếp Hoàng Cầm (Đại Táo) ở Căn cứ Tà Thiết là gì?",
        "options": {
          "A": "Dùng để dẫn nước mưa vào làm sạch tro bếp",
          "B": "Làm nguội và tản loãng khói sát mặt đất, tránh bốc thành cột khói lộ vị trí cho máy bay địch",
          "C": "Làm đường hầm bí mật cho xe tải chở lương thực đi qua",
          "D": "Dùng để dự trữ thực phẩm khô mùa mưa"
        },
        "correct_answer": "B",
        "explanation": "Khói từ bếp âm được dẫn qua mạng lưới rãnh hầm dài dưới lớp đất ẩm, giúp hạ nhiệt và phân tán mỏng dưới tán cây bụi, giữ bí mật tuyệt đối ('nấu không khói').",
        "points": 15,
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-08",
          "SRC-11"
        ]
      },
      {
        "id": "Q-09",
        "topic": "Lãnh đạo Bộ Chỉ huy Miền",
        "level": "level_2_understand",
        "question_type": "multiple_choice",
        "question": "Cặp ghép nào dưới đây ĐÚNG về cương vị tại Bộ Chỉ huy Miền của các đồng chí gắn liền với Căn cứ Tà Thiết giai đoạn 1973–1975?",
        "options": {
          "A": "Phạm Hùng – Chính ủy Miền; Trần Văn Trà – Tư lệnh Miền; Lê Đức Anh – Phó Tư lệnh kiêm Tham mưu trưởng Miền",
          "B": "Phạm Hùng – Tham mưu trưởng; Trần Văn Trà – Phó Chính ủy; Lê Đức Anh – Bộ trưởng Ngoại giao",
          "C": "Trần Độ – Tư lệnh Miền; Nguyễn Thị Định – Chính ủy Miền",
          "D": "Lê Đức Thọ – Tư lệnh Chiến dịch; Trần Văn Trà – Bí thư Trung ương Cục"
        },
        "correct_answer": "A",
        "explanation": "Giai đoạn 1973–1975 tại Tà Thiết, đồng chí Phạm Hùng là Bí thư Trung ương Cục, Chính ủy Miền; Thượng tướng Trần Văn Trà là Tư lệnh Miền; Đại tướng Lê Đức Anh là Phó Tư lệnh kiêm Tham mưu trưởng Miền; Thiếu tướng Nguyễn Thị Định là Phó Tư lệnh Miền; Thượng tướng Trần Độ là Phó Chính ủy Miền.",
        "points": 15,
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-09",
          "SRC-17"
        ]
      },
      {
        "id": "Q-10",
        "topic": "Phân biệt công trình gốc và tôn tạo",
        "level": "level_2_understand",
        "question_type": "multiple_choice",
        "question": "Thông tin nào sau đây ĐÚNG về Đền tưởng niệm và Đài tưởng niệm trong Khu di tích Căn cứ Tà Thiết?",
        "options": {
          "A": "Là các hạng mục được xây dựng ngay từ năm 1973 bằng bê tông cốt thép",
          "B": "Là các hạng mục tôn tạo được xây dựng khang trang trong giai đoạn 2017–2019 sau khi di tích được xếp hạng Quốc gia đặc biệt năm 2015",
          "C": "Là nhà làm việc cũ của đồng chí Lê Đức Thọ cải tạo lại",
          "D": "Được xây dựng bằng lá trung quân từ năm 1988"
        },
        "correct_answer": "B",
        "explanation": "Sau khi Thủ tướng Chính phủ công nhận Căn cứ Tà Thiết là Di tích Quốc gia đặc biệt (23/12/2015), dự án tôn tạo đã xây dựng Đài tưởng niệm (khánh thành tháng 09/2017), Đền tưởng niệm và Nhà truyền thống (hoàn thành tháng 03/2019) để tri ân anh hùng liệt sĩ.",
        "points": 15,
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-08",
          "SRC-16"
        ]
      },
      {
        "id": "Q-11",
        "topic": "Phân tích chiến thuật ngụy trang",
        "level": "level_3_analyze",
        "question_type": "multiple_choice",
        "question": "Việc bố trí các nhà làm việc cách nhau 50–200 m, làm bán âm, lợp lá trung quân và thậm chí đặt nhà Tư lệnh Trần Văn Trà gần khu rẫy dân cư phản ánh nguyên tắc tổ chức căn cứ nào?",
        "options": {
          "A": "Ưu tiên sự tiện nghi và phô trương quy mô cơ quan đầu não",
          "B": "Kết hợp phân tán rủi ro, ngụy trang hòa vào tự nhiên – đời sống bản địa và bảo vệ công trình bằng địa hình bán âm",
          "C": "Tách biệt hoàn toàn Bộ Chỉ huy khỏi đồng bào địa phương",
          "D": "Thử nghiệm vật liệu xây dựng đô thị trong rừng sâu"
        },
        "correct_answer": "B",
        "explanation": "Mọi thiết kế tại Tà Thiết đều tối ưu hóa khả năng che giấu trước máy bay trinh sát và giảm thiểu thiệt hại nếu bị đánh phá: phân tán khoảng cách, hạ thấp cao độ (bán âm), dùng lá trung quân khó cháy và hòa lẫn vào nếp sinh hoạt nương rẫy bản địa.",
        "points": 20,
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-02",
          "SRC-09",
          "SRC-11"
        ]
      },
      {
        "id": "Q-12",
        "topic": "Phân tích tiến trình Chiến dịch Hồ Chí Minh",
        "level": "level_3_analyze",
        "question_type": "multiple_choice",
        "question": "Chuỗi mốc 03/04/1975 -> 08/04/1975 -> 14/04/1975 tại Căn cứ Tà Thiết cho thấy mối quan hệ giữa Bộ Chính trị Trung ương Đảng với Bộ Chỉ huy Miền diễn ra như thế nào?",
        "options": {
          "A": "Hoàn toàn tách rời, mỗi nơi tự ý hành động riêng rẽ",
          "B": "Có sự chỉ đạo trực tiếp, khẩn trương và thống nhất từ Trung ương tới chiến trường để chớp thời cơ chiến lược trong 11 ngày then chốt",
          "C": "Chỉ dừng lại ở trao đổi thư từ ngoại giao sau chiến tranh",
          "D": "Phải chờ đến tháng 12/1975 mới bắt đầu lập kế hoạch tiến công"
        },
        "correct_answer": "B",
        "explanation": "Chỉ trong vòng chưa đầy hai tuần (03/04 đến 14/04/1975), lãnh đạo Bộ Chính trị và Bộ Tổng Tham mưu (Văn Tiến Dũng, Lê Đức Thọ) đã trực tiếp vào Tà Thiết phối hợp với Bộ Chỉ huy Miền quán triệt chỉ thị, lập Bộ Chỉ huy Chiến dịch và thống nhất đổi tên thành Chiến dịch Hồ Chí Minh.",
        "points": 20,
        "verification_status": "verified",
        "source_ids": [
          "SRC-09",
          "SRC-10",
          "SRC-12"
        ]
      },
      {
        "id": "Q-13",
        "topic": "Phân tích biến đổi đơn vị hành chính 2025–2026",
        "level": "level_3_analyze",
        "question_type": "multiple_choice",
        "question": "Vì sao khi tìm hiểu Căn cứ Tà Thiết giai đoạn từ 30/04/2026, không được tự suy đoán địa chỉ là 'phường Lộc Ninh, thành phố Đồng Nai' dù trước đây di tích thuộc huyện Lộc Ninh?",
        "options": {
          "A": "Vì toàn bộ khu rừng Tà Thiết đã chuyển sang tỉnh Tây Ninh",
          "B": "Vì theo NQ 1662/NQ-UBTVQH15 (2025), xã Lộc Thành hợp nhất với xã Lộc Thịnh thành xã Lộc Thành; còn phường Lộc Ninh theo NQ 237/NQ-UBTVQH16 (2026) chỉ nâng cấp nguyên trạng từ xã Lộc Ninh (nơi hợp nhất thị trấn Lộc Ninh, Lộc Thái, Lộc Thuận) và giáp ranh xã Lộc Thành",
          "C": "Vì Thành phố Đồng Nai vẫn giữ cấp huyện Lộc Ninh như trước năm 2025",
          "D": "Vì xã Lộc Thành không thuộc Thành phố Đồng Nai"
        },
        "correct_answer": "B",
        "explanation": "Nghị quyết 1662/NQ-UBTVQH15 tách rõ xã Lộc Thành mới (từ Lộc Thành cũ + Lộc Thịnh) với xã Lộc Ninh mới (từ thị trấn Lộc Ninh + Lộc Thái + Lộc Thuận). Khi Nghị quyết 237/NQ-UBTVQH16 nâng cấp xã Lộc Ninh lên phường Lộc Ninh (giáp xã Lộc Thành), Căn cứ Tà Thiết vẫn nằm trên địa bàn xã Lộc Thành, thành phố Đồng Nai.",
        "points": 20,
        "verification_status": "verified",
        "source_ids": [
          "SRC-05",
          "SRC-06",
          "SRC-07"
        ]
      },
      {
        "id": "Q-14",
        "topic": "Quan sát thực địa kiến trúc rừng",
        "level": "level_4_field_observation",
        "question_type": "open_field_observation",
        "question": "Khi đứng quan sát bên ngoài một căn nhà làm việc trong cụm vòng trong (như nhà đồng chí Phạm Hùng hoặc Thượng tướng Trần Văn Trà), hãy chỉ ra ít nhất 3 giải pháp kỹ thuật giúp ngôi nhà vừa mát mẻ, khó cháy vừa giúp người bên trong thoát hiểm nhanh khi có báo động?",
        "options": null,
        "correct_answer": null,
        "suggested_reflection": "Học sinh quan sát trực tiếp tại hiện trường và nêu được: (1) Thiết kế bán âm (hạ nền) giữ mát và tránh mảnh bom bay ngang; (2) Mái lợp dày bằng lá trung quân dai, cách nhiệt tốt và khó bắt lửa; (3) Nằm dưới tán cây cổ thụ – bụi le che nắng và che tầm nhìn trên không; (4) Có giao thông hào nối thẳng từ cạnh nhà tới hầm chữ A để trú ẩn tức thời.",
        "explanation": "Câu hỏi giúp học sinh kết nối trực tiếp quan sát kiến trúc thực địa với bối cảnh sinh tồn thời chiến.",
        "points": 20,
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-08",
          "SRC-11"
        ]
      },
      {
        "id": "Q-15",
        "topic": "Quan sát thực địa STEM – Bếp Hoàng Cầm",
        "level": "level_4_field_observation",
        "question_type": "open_field_observation",
        "question": "Tại khu vực Bếp Hoàng Cầm (Đại Táo), hãy quan sát từ lối đi cho phép vị trí miệng lò đốt và hướng đi của các đường rãnh dẫn khói: theo em, yếu tố nào của đất rừng và độ dài rãnh đóng vai trò quyết định để làm loãng khói?",
        "options": null,
        "correct_answer": null,
        "suggested_reflection": "Học sinh nhận diện được đường rãnh dẫn khói đi ngang dưới lớp đất ẩm dài ra xa miệng lò: nhiệt lượng khói truyền vào đất ẩm khiến khói nguội nhanh, giảm lực đẩy nổi do đối lưu, hơi nước ngưng tụ bớt và luồng khói còn lại thoát ra qua nhiều nhánh nhỏ dưới tán cây bụi nên loãng hẳn trước khi gặp không khí.",
        "explanation": "Gắn trải nghiệm thực địa di sản với tư duy khoa học tự nhiên (STEM/STEAM) cho học sinh lớp 10.",
        "points": 20,
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-02",
          "SRC-08",
          "SRC-11"
        ]
      },
      {
        "id": "Q-16",
        "topic": "Quan sát thực địa & Kiểm chứng hồ sơ",
        "level": "level_4_field_observation",
        "question_type": "open_field_observation",
        "question": "Trong chuyến tham quan thực tế, hãy kiểm tra bảng tên/nội quy tại cổng khu di tích và khu vực Nhà truyền thống: đơn vị quản lý niêm yết trên biển hiệu hiện tại là cơ quan nào, và chi tiết/hiện vật nào trong Nhà truyền thống giúp em hiểu rõ nhất về sự kiện tháng 04/1975?",
        "options": null,
        "correct_answer": null,
        "suggested_reflection": "Học sinh ghi chép trung thực tên cơ quan quản lý niêm yết trên biển hiệu sau sắp xếp hành chính 2025–2026 (đối chiếu giữa UBND xã Lộc Thành và đơn vị chuyên môn thuộc Sở VHTTDL thành phố Đồng Nai) và mô tả được ít nhất một hiện vật hoặc tấm bản đồ Chiến dịch Hồ Chí Minh quan sát tại Nhà truyền thống.",
        "explanation": "Rèn luyện kỹ năng thu thập chứng cứ thực địa và đối chiếu hồ sơ di sản số cho học sinh.",
        "points": 20,
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-03",
          "SRC-14",
          "SRC-15"
        ]
      }
    ]
  },
  "visitor_information": {
    "opening_hours": {
      "value": "Đón khách tham quan ban ngày trong khung giờ hành chính (các nguồn du lịch thường ghi nhận từ khoảng 07:00–08:00 sáng đến buổi chiều); khu di tích chưa công bố khung giờ cố định trên cổng trực tuyến, cần liên hệ trước Ban quản lý qua số 0271 3 707 868.",
      "verification_status": "field_verification_required",
      "field_verification_required": true,
      "source_ids": [
        "SRC-03",
        "SRC-18"
      ]
    },
    "operating_days": {
      "value": "Mở cửa các ngày trong tuần phục vụ khách tham quan và đoàn về nguồn (nên đặt lịch trước nếu đi theo đoàn học sinh hoặc vào ngày lễ, cuối tuần cần thuyết minh viên).",
      "verification_status": "field_verification_required",
      "source_ids": [
        "SRC-03",
        "SRC-18"
      ]
    },
    "admission_fee": {
      "value": "Các nguồn ghi nhận vé vào cổng tham quan cơ bản miễn phí (một số nguồn lữ hành nhắc mức phí tham khảo khoảng 20.000 VNĐ hoặc phí dịch vụ bổ trợ như thuê xe điện xuyên rừng, thuyết minh viên theo đoàn); cần xác minh bảng giá niêm yết mới nhất tại quầy đón tiếp.",
      "verification_status": "conflicting_sources",
      "field_verification_required": true,
      "source_ids": [
        "SRC-03",
        "SRC-18"
      ]
    },
    "management_contact": {
      "managing_unit": "Ban quản lý Khu di tích lịch sử Quốc gia đặc biệt Căn cứ Tà Thiết / UBND xã Lộc Thành",
      "phone": "0271 3 707 868",
      "email": "info@ditichtathiet.vn",
      "official_website": "https://ditichtathiet.vn",
      "verification_status": "corroborated",
      "note": "Thông tin liên hệ được ghi nhận từ cổng ditichtathiet.vn; cần kiểm chứng lại đầu số/số liên hệ cập nhật sau khi sắp xếp hành chính năm 2025–2026.",
      "source_ids": [
        "SRC-03",
        "SRC-14"
      ]
    },
    "facilities_and_accessibility": {
      "parking": {
        "status": "Có khu vực đón tiếp, bãi đỗ xe và dịch vụ xe điện phục vụ di chuyển trong khu di tích rộng lớn, nhưng sức chứa và biểu phí cụ thể cần khảo sát thực địa.",
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-03",
          "SRC-16"
        ]
      },
      "restrooms": {
        "status": "Có hạ tầng nhà đón tiếp, nhà khách và khu dịch vụ phục vụ khách tham quan; vị trí nhà vệ sinh dọc tuyến rừng cần xác minh tại chỗ.",
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-16"
        ]
      },
      "wheelchair_accessibility": {
        "status": "Các tuyến đường trục chính có thể di chuyển bằng xe điện, nhưng lối vào các lán trại, giao thông hào và hầm bán âm có bậc đất/gỗ và nền rừng tự nhiên chưa có khảo sát tiếp cận xe lăn.",
        "verification_status": "field_verification_required",
        "source_ids": []
      },
      "elderly_support": {
        "status": "Có dịch vụ xe điện hỗ trợ di chuyển giữa các cụm điểm dừng trong rừng (cần kiểm chứng lịch chạy xe điện và điểm dừng nghỉ có mái che).",
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-16",
          "SRC-18"
        ]
      }
    },
    "photography_and_worship_rules": {
      "summary": "Khu vực ngoài trời và các lán trại rừng cho phép tham quan, chụp ảnh phục vụ học tập; riêng khu vực Đền tưởng niệm và tủ hiện vật Nhà truyền thống cần giữ trật tự trang nghiêm và tuân thủ biển hướng dẫn chụp ảnh của Ban quản lý.",
      "verification_status": "field_verification_required",
      "source_ids": []
    }
  },
  "visitor_etiquette": {
    "distinction_note": "Phân tách rõ giữa yêu cầu bảo vệ di tích cách mạng – rừng phòng hộ (cần đối chiếu nguyên văn bảng nội quy tại cổng di tích) và khuyến nghị ứng xử văn minh dành cho học sinh do nhóm biên soạn dự án đề xuất.",
    "official_site_rules": {
      "verification_status": "field_verification_required",
      "summary": "Căn cứ Tà Thiết là Di tích lịch sử Quốc gia đặc biệt gắn với không gian Đền tưởng niệm linh thiêng và hệ sinh thái rừng tự nhiên bảo vệ di tích; khách tham quan bắt buộc giữ trang phục nghiêm túc, phòng chống cháy rừng và không xâm hại hiện vật; nguyên văn bảng nội quy cần chụp đối chiếu tại cổng.",
      "items": [
        "Tuyệt đối không mang chất dễ cháy nổ, không hút thuốc hoặc đốt lửa trong toàn bộ khuôn viên rừng bảo vệ di tích.",
        "Mặc trang phục kín đáo, lịch sự khi vào dâng hương tại Đền tưởng niệm và Đài tưởng niệm các anh hùng liệt sĩ.",
        "Không bẻ cành, hái lá (đặc biệt là cây trung quân, bụi le bảo vệ di tích), không săn bắt hoặc làm tổn hại hệ sinh thái rừng.",
        "Không viết vẽ, leo trèo lên mái lá trung quân, nắp hầm chữ A, thành giao thông hào hoặc tự ý chạm vào hiện vật trưng bày."
      ],
      "source_ids": [
        "SRC-02",
        "SRC-03",
        "SRC-16"
      ]
    },
    "editorial_recommendations": {
      "verification_status": "verified",
      "summary": "Khuyến nghị ứng xử văn minh dành cho học sinh lớp 10 và khách tham quan tự khám phá:",
      "items": [
        "Bảo vệ môi trường rừng di tích: Không xả rác, chai nhựa hay bao bì dọc đường mòn rừng và quanh suối Khơlay; chủ động mang rác cá nhân ra điểm tập kết.",
        "Tôn trọng không gian tưởng niệm: Chuyển điện thoại sang chế độ im lặng khi vào Đền tưởng niệm và Nhà truyền thống; sử dụng tai nghe khi nghe audio guide tại các điểm dừng.",
        "An toàn di chuyển thực địa: Đi theo đường mòn quy định, chú ý trơn trượt tại bậc xuống hầm bán âm và giao thông hào khi trời mưa; đi theo nhóm giữ liên lạc với giáo viên/trưởng đoàn.",
        "Giữ gìn công trình phục dựng vật liệu tự nhiên: Mái lá trung quân và khung gỗ rừng dễ hư hại nếu tác động lực; chỉ quan sát bằng mắt từ khoảng cách an toàn.",
        "Chụp ảnh học tập văn minh: Không dùng đèn flash mạnh vào tư liệu giấy trong Nhà truyền thống, không cản trở các đoàn cựu chiến binh và thân nhân liệt sĩ đang làm lễ dâng hương."
      ],
      "source_ids": []
    }
  },
  "sources": [
    {
      "source_id": "SRC-01",
      "title": "Quy ước chuẩn hóa tên dự án và đơn vị hành chính (LUU-Y-DON-VI-HANH-CHINH.md) & Cấu trúc schema v2.0 (tran-bien-heritage-v2.json)",
      "author_or_agency": "Nhóm dự án Di sản số và văn hóa số Đồng Nai",
      "source_type": "Tài liệu quy chuẩn nội bộ dự án",
      "url": null,
      "url_note": "Tệp cục bộ trong workspace dự án (LUU-Y-DON-VI-HANH-CHINH.md và data/di-tich/tran-bien-heritage-v2.json).",
      "published_date": "2026",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Tên dự án Di sản số và văn hóa số",
        "Đối tượng học sinh lớp 10",
        "Chuỗi quy chuẩn 3 mốc đơn vị hành chính Thành phố Đồng Nai",
        "Cấu trúc JSON schema v2.0"
      ],
      "reliability_level": "medium_requires_external_verification",
      "notes": "Chỉ dùng cho quy ước dự án và cấu trúc schema; mọi thông tin lịch sử, pháp lý và địa giới của Căn cứ Tà Thiết đều đã được kiểm chứng từ nguồn ngoài."
    },
    {
      "source_id": "SRC-02",
      "title": "Hồ sơ Di tích lịch sử Căn cứ Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam trên Cổng thông tin Cục Di sản văn hóa",
      "author_or_agency": "Cục Di sản văn hóa — Bộ Văn hóa, Thể thao và Du lịch",
      "source_type": "Cơ quan quản lý nhà nước chuyên ngành di sản",
      "url": "https://dsvh.gov.vn",
      "url_note": "Cổng thông tin chính thức của Cục Di sản văn hóa (dsvh.gov.vn).",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Quyết định số 2367/QĐ-TTg ngày 23/12/2015 xếp hạng Di tích quốc gia đặc biệt",
        "Phân khu vòng trong ven suối Khơlay và vòng ngoài giáp các xã lân cận",
        "Danh sách lãnh đạo cấp cao tại căn cứ (Phạm Hùng, Trần Văn Trà, Lê Đức Anh, Nguyễn Thị Định, Trần Độ)",
        "Thông số diện tích Bếp Hoàng Cầm (109,2 m² / 990 m²) và nhà làm việc (65,8 m² / 254,8 m²)"
      ],
      "reliability_level": "high",
      "notes": "Nguồn nhà nước có độ tin cậy cao nhất về hồ sơ di tích."
    },
    {
      "source_id": "SRC-03",
      "title": "Cổng thông tin điện tử Khu di tích Quốc gia đặc biệt Căn cứ Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam (Căn cứ Tà Thiết)",
      "author_or_agency": "Ban Quản lý Khu di tích Căn cứ Tà Thiết",
      "source_type": "Trang thông tin chính thức của di tích",
      "url": "https://ditichtathiet.vn",
      "url_note": "Website chính thức ditichtathiet.vn.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Địa chỉ cập nhật: Xã Lộc Thành, Thành phố Đồng Nai",
        "Thông tin liên hệ: điện thoại 0271 3 707 868, email info@ditichtathiet.vn",
        "Các hạng mục tham quan: Nhà làm việc lãnh đạo, Bếp Hoàng Cầm, Nhà truyền thống trưng bày hiện vật"
      ],
      "reliability_level": "high",
      "notes": "Xác nhận thông tin liên hệ và tên địa danh cập nhật."
    },
    {
      "source_id": "SRC-04",
      "title": "Thông tin xếp hạng Di tích lịch sử cấp Quốc gia ngày 16/11/1988 (Quyết định số 1288/VH-QĐ)",
      "author_or_agency": "Bộ Văn hóa / Dữ liệu lưu trữ di tích (được dẫn qua Thư viện Lê Đức Anh, Cổng du lịch VN, Báo Bình Phước)",
      "source_type": "Văn bản pháp lý nhà nước (trích dẫn qua cổng thông tin và báo chí chính thống)",
      "url": "https://thuvienleducanh.vn",
      "url_note": "Ghi nhận trên thuvienleducanh.vn, dulichvn.org.vn và baobinhphuoc.com.vn.",
      "published_date": "1988-11-16",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Ngày xếp hạng Di tích lịch sử cấp Quốc gia: 16/11/1988",
        "Số hiệu Quyết định 1288/VH-QĐ (hoặc 1288-VH/QĐ)"
      ],
      "reliability_level": "high",
      "notes": "Quyết định 1288-VH/QĐ ngày 16/11/1988 là quyết định xếp hạng chung cho nhiều di tích lịch sử – văn hóa trong cùng đợt."
    },
    {
      "source_id": "SRC-05",
      "title": "Nghị quyết số 1662/NQ-UBTVQH15 về việc sắp xếp các đơn vị hành chính cấp xã của tỉnh Đồng Nai năm 2025",
      "author_or_agency": "Ủy ban Thường vụ Quốc hội khóa XV",
      "source_type": "Văn bản pháp luật",
      "url": "https://chinhphu.vn",
      "url_note": "Khoản 43 và khoản 44 Điều 1; đăng tải trên Cổng TTĐT Chính phủ và Thư viện Pháp luật.",
      "published_date": "2025-06-16",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Khoản 43 Điều 1: Sắp xếp xã Lộc Thịnh và xã Lộc Thành (cũ) thành xã Lộc Thành mới",
        "Khoản 44 Điều 1: Sắp xếp thị trấn Lộc Ninh, xã Lộc Thái, xã Lộc Thuận thành xã Lộc Ninh mới",
        "Hiệu lực vận hành từ 01/07/2025, bỏ cấp huyện, sáp nhập tỉnh Bình Phước vào tỉnh Đồng Nai"
      ],
      "reliability_level": "high",
      "notes": "Cơ sở pháp lý then chốt tách bạch xã Lộc Thành với xã Lộc Ninh."
    },
    {
      "source_id": "SRC-06",
      "title": "Nghị quyết số 30/2026/QH16 về việc thành lập thành phố Đồng Nai trực thuộc Trung ương",
      "author_or_agency": "Quốc hội khóa XVI",
      "source_type": "Văn bản pháp luật",
      "url": "https://chinhphu.vn",
      "url_note": "Thông qua ngày 24/04/2026, hiệu lực từ 30/04/2026.",
      "published_date": "2026-04-24",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Thành lập Thành phố Đồng Nai trực thuộc Trung ương trên cơ sở toàn bộ tỉnh Đồng Nai trước đó",
        "Mô hình chính quyền địa phương 2 cấp: Thành phố -> Xã/Phường"
      ],
      "reliability_level": "high",
      "notes": "Xác lập cấp hành chính Thành phố Đồng Nai từ 30/04/2026."
    },
    {
      "source_id": "SRC-07",
      "title": "Nghị quyết số 237/NQ-UBTVQH16 về việc thành lập 10 phường thuộc tỉnh/thành phố Đồng Nai",
      "author_or_agency": "Ủy ban Thường vụ Quốc hội khóa XVI",
      "source_type": "Văn bản pháp luật",
      "url": "https://chinhphu.vn",
      "url_note": "Ban hành ngày 14/04/2026, hiệu lực từ 30/04/2026; đăng tải trên chinhphu.vn, dongnai.gov.vn và thuvienphapluat.vn.",
      "published_date": "2026-04-14",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Thành lập phường Lộc Ninh trên cơ sở nguyên trạng xã Lộc Ninh",
        "Ranh giới phường Lộc Ninh giáp các xã Lộc Hưng, Lộc Quang, Lộc Tấn và Lộc Thành",
        "Xác nhận xã Lộc Thành vẫn là đơn vị hành chính cấp xã thuộc thành phố Đồng Nai"
      ],
      "reliability_level": "high",
      "notes": "Bằng chứng pháp lý trực tiếp khẳng định Căn cứ Tà Thiết thuộc xã Lộc Thành (không thuộc phường Lộc Ninh)."
    },
    {
      "source_id": "SRC-08",
      "title": "Hệ thống bài viết về kiến trúc, diện tích và tôn tạo Căn cứ Tà Thiết trên Cục Du lịch Quốc gia & Báo Tin tức / QĐND",
      "author_or_agency": "Cục Du lịch Quốc gia Việt Nam (vietnamtourism.gov.vn), Báo Tin tức (TTXVN), Báo Quân đội Nhân dân",
      "source_type": "Cơ quan quản lý nhà nước & Báo chí chính thống",
      "url": "https://vietnamtourism.gov.vn",
      "url_note": "Đối chiếu từ vietnamtourism.gov.vn, baotintuc.vn và qdnd.vn.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Diện tích bảo tồn khoảng 3.500 ha (có nguồn ghi 3.000–3.500 ha hoặc 16 km²)",
        "Cấu trúc bán âm, mái lá trung quân khó bắt lửa, khoảng cách 50–200 m",
        "Các mốc tôn tạo 2017–2019 (Đài tưởng niệm 09/2017, hoàn thành dự án 03/2019)"
      ],
      "reliability_level": "high",
      "notes": "Xác nhận chéo thông số quy mô và quá trình tôn tạo sau năm 2015."
    },
    {
      "source_id": "SRC-09",
      "title": "Tư liệu về Bộ Chỉ huy Miền và Căn cứ Tà Thiết trên Báo Quân đội Nhân dân & Thư viện Đại tướng Lê Đức Anh",
      "author_or_agency": "Báo Quân đội Nhân dân (qdnd.vn) & Thư viện Đại tướng Lê Đức Anh",
      "source_type": "Báo chí quân đội & Thư viện nhân vật lịch sử",
      "url": "https://www.qdnd.vn",
      "url_note": "Đối chiếu qdnd.vn và thuvienleducanh.vn.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Lộc Ninh giải phóng ngày 07/04/1972",
        "Chuyển căn cứ từ đầu năm 1973 sau Hiệp định Paris",
        "Các mốc tháng 04/1975 (03/04, 08/04, 14/04) và vai trò của Phạm Hùng, Trần Văn Trà, Lê Đức Anh, Nguyễn Thị Định, Trần Độ"
      ],
      "reliability_level": "high",
      "notes": "Nguồn quân sử đáng tin cậy."
    },
    {
      "source_id": "SRC-10",
      "title": "Hành trình từ Sóc Con Trăng (Tây Ninh) về Tà Thiết (Lộc Ninh) và Chiến dịch Hồ Chí Minh",
      "author_or_agency": "Báo Bình Phước, Cổng TTĐT Tây Ninh & Báo Nhân Dân",
      "source_type": "Báo chí địa phương & Trung ương",
      "url": "https://nhandan.vn",
      "url_note": "Đối chiếu nhandan.vn, baobinhphuoc.com.vn và tayninh.gov.vn.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Quá trình chuyển cơ quan Bộ Chỉ huy Miền từ Sóc Con Trăng (Tây Ninh) về Tà Thiết đầu năm 1973",
        "Vai trò điểm cuối đường Hồ Chí Minh (đường 559)"
      ],
      "reliability_level": "high",
      "notes": "Xác nhận bối cảnh di dời căn cứ giai đoạn 1972–1973."
    },
    {
      "source_id": "SRC-11",
      "title": "Mô tả chi tiết kiến trúc các nhà làm việc lãnh đạo, Hội trường ngầm và lá trung quân tại Tà Thiết",
      "author_or_agency": "Báo Bình Phước, Tạp chí Văn hóa và Phát triển, Hội Liên hiệp Phụ nữ Việt Nam",
      "source_type": "Báo chí & Tổ chức chính trị – xã hội",
      "url": "https://baobinhphuoc.com.vn",
      "url_note": "Đối chiếu baobinhphuoc.com.vn, vanhoavaphattrien.vn và hoilhpn.org.vn.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Nhà Thượng tướng Trần Văn Trà kiểu năm nóc, bốn mái, đặt gần khu rẫy để ngụy trang",
        "Nhà đồng chí Phạm Hùng kiểu nhà trệt hai mái, hai chái nối hầm chữ A",
        "Vai trò của Thiếu tướng Nguyễn Thị Định và đặc tính chống cháy của lá trung quân"
      ],
      "reliability_level": "medium_corroborated",
      "notes": "Các nguồn báo chí độc lập thống nhất mô tả kiến trúc từng ngôi nhà."
    },
    {
      "source_id": "SRC-12",
      "title": "Tư liệu sự kiện ngày 08/04/1975 và Điện mật 37/TK ngày 14/04/1975 tại Tà Thiết",
      "author_or_agency": "Báo Sài Gòn Giải Phóng (sggp.org.vn) & Học viện Chính trị Quốc gia Hồ Chí Minh (hcma.vn)",
      "source_type": "Báo chí chính thống & Cơ quan nghiên cứu lịch sử Đảng",
      "url": "https://www.sggp.org.vn",
      "url_note": "Đối chiếu sggp.org.vn và hcma.vn.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Ngày 08/04/1975 đồng chí Lê Đức Thọ phổ biến Nghị quyết thành lập Bộ Chỉ huy Chiến dịch giải phóng Sài Gòn – Gia Định tại Tà Thiết",
        "Ngày 14/04/1975 nhận điện mật số 37/TK của Tổng Bí thư Lê Duẩn đổi tên thành Chiến dịch Hồ Chí Minh"
      ],
      "reliability_level": "high",
      "notes": "Nguồn chính thống xác minh chuỗi ngày tháng 04/1975."
    },
    {
      "source_id": "SRC-13",
      "title": "Thông tin ấp Cần Dực, xã Lộc Thành và công tác quản lý di tích trước sáp nhập",
      "author_or_agency": "Báo Đồng Nai (baodongnai.com.vn) & Báo Bình Phước",
      "source_type": "Báo chí chính thống địa phương",
      "url": "https://baodongnai.com.vn",
      "url_note": "Cổng Báo Đồng Nai.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Vị trí di tích tại ấp Cần Dực, xã Lộc Thành",
        "Quá trình sáp nhập Ban Quản lý di tích vào Bảo tàng tỉnh Bình Phước trước năm 2025"
      ],
      "reliability_level": "high",
      "notes": "Xác nhận vị trí ấp Cần Dực và lịch sử đơn vị quản lý."
    },
    {
      "source_id": "SRC-14",
      "title": "Tin tức công tác quản lý, bảo tồn Căn cứ Tà Thiết của UBND xã Lộc Thành năm 2026",
      "author_or_agency": "Cổng Thông tin điện tử Đồng Nai (dongnai.gov.vn) & Báo Lao Động (laodong.vn)",
      "source_type": "Cơ quan chính quyền địa phương & Báo chí chính thống",
      "url": "https://dongnai.gov.vn",
      "url_note": "Ghi nhận các bài viết tháng 08/2026 và tháng 11/2026 về UBND xã Lộc Thành quản lý, tôn tạo Căn cứ Tà Thiết.",
      "published_date": "2026",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "UBND xã Lộc Thành trực tiếp được giao quản lý, bảo tồn và khai thác Căn cứ Tà Thiết sau sắp xếp ĐVHC",
        "Tổ chức Tuần Văn hóa – Đại đoàn kết xã Lộc Thành 2026 tại Căn cứ Tà Thiết"
      ],
      "reliability_level": "high",
      "notes": "Bằng chứng thực tiễn vận hành hành chính mới năm 2026."
    },
    {
      "source_id": "SRC-15",
      "title": "Thông tin triển lãm tư liệu và hoạt động giáo dục truyền thống tại Căn cứ Tà Thiết",
      "author_or_agency": "Cổng TTĐT Đồng Nai & Ban Quản lý Khu di tích Căn cứ Tà Thiết",
      "source_type": "Cơ quan quản lý địa phương & Di tích",
      "url": "https://ditichtathiet.vn",
      "url_note": "Thông tin hoạt động về nguồn và trưng bày 'Tà Thiết – Dấu ấn lịch sử'.",
      "published_date": "2026",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Hoạt động trưng bày tư liệu số hóa và triển lãm ảnh tại Nhà truyền thống",
        "Điểm đến giáo dục truyền thống cách mạng của học sinh và lực lượng vũ trang"
      ],
      "reliability_level": "high",
      "notes": "Hỗ trợ nội dung giá trị giáo dục và Phòng trưng bày."
    },
    {
      "source_id": "SRC-16",
      "title": "Tiến độ xây dựng, khánh thành Đài tưởng niệm (2017) và dự án tôn tạo Căn cứ Tà Thiết (2019)",
      "author_or_agency": "Báo Lao Động (laodong.vn), Báo Tin tức (baotintuc.vn) & Báo Quân đội Nhân dân",
      "source_type": "Báo chí chính thống",
      "url": "https://baotintuc.vn",
      "url_note": "Các bài viết đưa tin khánh thành giai đoạn 1 (03/2017), Đài tưởng niệm (09/2017) và toàn bộ dự án tôn tạo (03/2019).",
      "published_date": "2019-03",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Khánh thành giai đoạn 1 dự án tôn tạo vào tháng 03/2017",
        "Khánh thành Đài tưởng niệm tháng 09/2017",
        "Hoàn thành dự án tôn tạo (Đền thờ, Nhà truyền thống, hạ tầng xe điện) tháng 03/2019"
      ],
      "reliability_level": "high",
      "notes": "Nguồn báo chí xác nhận các mốc tôn tạo sau năm 2015."
    },
    {
      "source_id": "SRC-17",
      "title": "Tư liệu về Thượng tướng Trần Độ (bí danh Chín Vinh) trên cương vị Phó Chính ủy Bộ Chỉ huy Miền",
      "author_or_agency": "Hệ thống tư liệu lịch sử quân sự & Báo Quân đội Nhân dân",
      "source_type": "Báo chí chính thống & Tư liệu lịch sử",
      "url": "https://www.qdnd.vn",
      "url_note": "Ghi nhận chức vụ Phó Chính ủy kiêm Phó Bí thư Quân ủy Miền và khu nhà làm việc gắn với tên Thượng tướng Trần Độ tại Tà Thiết.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Vai trò Phó Chính ủy Bộ Chỉ huy Quân giải phóng miền Nam Việt Nam của Thượng tướng Trần Độ",
        "Sự hiện diện của khu nhà làm việc gắn với tên ông tại Căn cứ Tà Thiết"
      ],
      "reliability_level": "medium_corroborated",
      "notes": "Cần đối chiếu bảng chỉ dẫn trực tiếp tại thực địa về vị trí nhà làm việc riêng của ông."
    },
    {
      "source_id": "SRC-18",
      "title": "Thông tin tham khảo về giờ mở cửa, giá vé và dịch vụ xe điện tại Căn cứ Tà Thiết",
      "author_or_agency": "Các cổng thông tin du lịch (gody.vn, mgmtravel.vn, intour.vn, luhanhvietnam.com.vn)",
      "source_type": "Nguồn thứ cấp du lịch",
      "url": null,
      "url_note": "Tổng hợp nhiều trang hướng dẫn du lịch độc lập.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Khung giờ tham quan ban ngày từ khoảng 07:00–08:00 sáng",
        "Miễn phí vé vào cổng cơ bản (một số nguồn nhắc mức phí 20.000 VNĐ hoặc phí dịch vụ xe điện xuyên rừng)"
      ],
      "reliability_level": "low_secondary_requires_field_check",
      "notes": "Các nguồn có chênh lệch về vé vào cổng và không có giờ đóng/mở cửa cố định; đã gắn nhãn field_verification_required / conflicting_sources."
    },
    {
      "source_id": "SRC-19",
      "title": "Tư liệu ảnh cổng chào Khu di tích lịch sử Căn cứ Tà Thiết trên chuyên trang 52hz.vn",
      "author_or_agency": "52hz.vn",
      "source_type": "Nguồn tham khảo hình ảnh trực tuyến",
      "url": "https://52hz.vn/khu-can-cu-ta-thiet/",
      "url_note": "Cung cấp ảnh chụp thực tế cổng vào Khu di tích Quốc gia đặc biệt Căn cứ Tà Thiết không watermark.",
      "published_date": "2023-06",
      "accessed_date": "2026-12-06",
      "supported_claims": [
        "Hình ảnh Cổng chào Khu di tích Căn cứ Tà Thiết (IMG-02)"
      ],
      "reliability_level": "medium_corroborated",
      "notes": "Sử dụng bổ trợ cho IMG-02 khi Wikimedia Commons chưa có ảnh cổng chào Căn cứ Tà Thiết."
    }
  ],
  "research_notes": {
    "unresolved_or_conflicting_points": [
      {
        "topic": "Quy mô diện tích khu di tích Căn cứ Tà Thiết",
        "conflict_detail": "Các nguồn nhà nước và báo chí nêu các con số khác nhau tùy phạm vi: khoảng 3.500 ha (phổ biến nhất trên Cục Du lịch Quốc gia và các bài giới thiệu), khoảng 3.000–3.500 ha, hoặc nêu khu vực lâm phần – căn cứ lõi khoảng 16 km² (1.600 ha).",
        "status": "conflicting_sources",
        "resolution_guidance": "Trình bày song song diện tích quy hoạch bảo tồn (~3.500 ha) với số liệu khu căn cứ lịch sử (~16 km²) và đối chiếu bản đồ khoanh vùng bảo vệ khu vực I, II tại Ban quản lý di tích."
      },
      {
        "topic": "Vé tham quan và phí dịch vụ nội khu",
        "conflict_detail": "Phần lớn nguồn ghi nhận miễn phí vé vào cổng cho khách tham quan/đoàn về nguồn, nhưng một số trang du lịch nêu mức vé khoảng 20.000 VNĐ hoặc đề cập tách riêng phí thuê xe điện di chuyển xuyên rừng.",
        "status": "conflicting_sources",
        "resolution_guidance": "Kiểm tra trực tiếp bảng giá niêm yết tại quầy đón tiếp của Ban quản lý di tích."
      },
      {
        "topic": "Giờ mở cửa chính thức",
        "conflict_detail": "Các nguồn cho biết di tích đón khách trong giờ hành chính ban ngày (khoảng 07:00–08:00 trở đi), chưa có bảng giờ đóng/mở cửa cố định công bố công khai trên cổng trực tuyến.",
        "status": "field_verification_required",
        "resolution_guidance": "Liên hệ số 0271 3 707 868 hoặc chụp trực tiếp bảng giờ mở cửa tại cổng di tích."
      },
      {
        "topic": "Cơ chế phối hợp quản lý sau 30/04/2026",
        "conflict_detail": "Tài liệu năm 2026 trên Cổng TTĐT Đồng Nai ghi nhận UBND xã Lộc Thành được giao trực tiếp quản lý, bảo tồn và khai thác di tích, trong khi nghiệp vụ Di tích Quốc gia đặc biệt cần phối hợp với Sở VHTTDL / Bảo tàng thành phố Đồng Nai.",
        "status": "field_verification_required",
        "resolution_guidance": "Kiểm chứng tên cơ quan chủ quản niêm yết trên biển hiệu hiện hành tại khu di tích."
      },
      {
        "topic": "Vị trí tách biệt giữa Hội trường và Hầm giao ban cùng nhà làm việc Thượng tướng Trần Độ",
        "conflict_detail": "Một số bài viết gộp 'Hội trường ngầm' và 'Hầm giao ban', và có bài chỉ liệt kê 4 nhà làm việc chính (Phạm Hùng, Trần Văn Trà, Lê Đức Anh, Nguyễn Thị Định) trong khi nguồn khác nhắc thêm khu nhà làm việc của Thượng tướng Trần Độ.",
        "status": "field_verification_required",
        "resolution_guidance": "Khảo sát thực địa sơ đồ tuyến tham quan và biển tên từng công trình tại vòng trong."
      },
      {
        "topic": "Thiếu ảnh xác thực trên Wikimedia Commons",
        "conflict_detail": "Tìm kiếm trên Wikimedia Commons không có tệp ảnh nào xác thực chụp Căn cứ Tà Thiết (File:Loc_Ninh,_Binh_Phuoc.jpg chỉ chụp cảnh quan chung tại Lộc Ninh, không phải di tích Tà Thiết).",
        "status": "verified",
        "resolution_guidance": "Đã tích hợp 10 ảnh xác thực từ cổng thông tin chính thức của Khu di tích (ditichtathiet.vn) và chuyên trang 52hz.vn vào IMG-01..10; giữ 2 mục IMG-REQ-01..02 cho các góc chụp thực địa bổ sung."
      }
    ],
    "changes_from_input_file": [
      "Xây dựng mới toàn bộ hồ sơ Di sản số Căn cứ Tà Thiết chuẩn JSON schema v2.0 (100% tương thích khóa với tran-bien-heritage-v2.json).",
      "Xác minh 2 cấp xếp hạng pháp lý: Di tích lịch sử cấp Quốc gia (QĐ 1288/VH-QĐ ngày 16/11/1988) và Di tích Quốc gia đặc biệt (QĐ 2367/QĐ-TTg ngày 23/12/2015).",
      "Chuẩn hóa chuỗi đơn vị hành chính 3 mốc: xã Lộc Thành, huyện Lộc Ninh, tỉnh Bình Phước (trước 01/07/2025) -> xã Lộc Thành, tỉnh Đồng Nai theo NQ 1662/NQ-UBTVQH15 (từ 01/07/2025) -> xã Lộc Thành, thành phố Đồng Nai theo NQ 30/2026/QH16 & NQ 237/NQ-UBTVQH16 (từ 30/04/2026).",
      "Bổ sung đầy đủ 8 hạng mục kiến trúc, lộ trình 6 điểm dừng khớp 100% với 6 audio stop_scripts và 3 bản overview_scripts, 16 câu quiz 4 cấp độ cùng 18 nguồn đối chiếu."
    ]
  },
  "field_verification_checklist": [
    {
      "id": "FVC-01",
      "priority": "high",
      "target": "Bản đồ tuyến tham quan, khoảng cách và tọa độ GPS từng lán trại",
      "action": "Đo khoảng cách thực tế giữa cổng chào, các nhà làm việc (Phạm Hùng, Trần Văn Trà, Lê Đức Anh, Nguyễn Thị Định, Trần Độ), Hội trường, Hầm giao ban, Bếp Hoàng Cầm và Đền tưởng niệm để phục vụ bản đồ tương tác và gắn thẻ NFC/QR."
    },
    {
      "id": "FVC-02",
      "priority": "high",
      "target": "Giờ mở cửa, vé tham quan, phí xe điện và đơn vị quản lý cập nhật",
      "action": "Xác minh trực tiếp tại cổng đón tiếp giờ mở/đóng cửa, giá vé vào cổng, giá thuê xe điện nội khu và tên đầy đủ của đơn vị quản lý trực tiếp sau mốc 30/04/2026."
    },
    {
      "id": "FVC-03",
      "priority": "high",
      "target": "Chụp bổ sung ảnh thực địa cho 2 mục IMG-REQ-01..02",
      "action": "Chụp bổ sung ảnh riêng nhà làm việc Đại tướng Lê Đức Anh, Thượng tướng Trần Độ, cận cảnh bên trong Đền tưởng niệm, Khu nhà bia và hiện vật Nhà truyền thống."
    },
    {
      "id": "FVC-04",
      "priority": "medium",
      "target": "Bảng nội quy chính thức và quy định phòng cháy chữa cháy rừng",
      "action": "Chụp nguyên văn bảng nội quy tại cổng khu di tích và khu vực Đền tưởng niệm để cập nhật đầy đủ mục official_site_rules."
    },
    {
      "id": "FVC-05",
      "priority": "medium",
      "target": "Đối chiếu tên gọi các hạng mục tại hiện trường",
      "action": "Kiểm tra biển tên thực tế của khu nhà Thượng tướng Trần Độ, sự tách biệt giữa Hội trường và Hầm giao ban, tên gọi chính thức của Đền tưởng niệm/Đền thờ và các rãnh khói Bếp Hoàng Cầm."
    },
    {
      "id": "FVC-06",
      "priority": "medium",
      "target": "Khảo sát khả năng tiếp cận xe lăn và tiện ích dọc tuyến rừng",
      "action": "Ghi nhận vị trí nhà vệ sinh, trạm dừng nghỉ có mái che, điểm đón xe điện và độ dốc lối vào các hầm bán âm."
    }
  ]
};
