/* Dữ liệu nhúng sẵn – TỰ SINH từ data/di-tich/tran-bien-heritage-v2.json bằng tools/build-fallback.mjs. Đừng sửa tay. */
window.FALLBACK_HERITAGE_DATA = {
  "schema_version": "2.0",
  "id": "van-mieu-tran-bien",
  "metadata": {
    "title": "Hồ sơ Di sản số Văn Miếu Trấn Biên",
    "project_name": "Di sản số và văn hóa số",
    "target_audience": [
      "Học sinh THPT (đặc biệt học sinh lớp 10 thực hiện dự án STEM/STEAM)",
      "Học sinh tham gia hoạt động giáo dục di sản",
      "Khách tham quan phổ thông",
      "Người tìm hiểu lịch sử và văn hóa Đồng Nai"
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
      "source_description": "Dữ liệu nền đọc từ EMBEDDED_DATA trong app.js (tương ứng cấu trúc data/tran-bien.json trước đây; tại thời điểm kiểm tra không còn tệp data/tran-bien.json độc lập trong thư mục data/).",
      "audit_summary": "Đã giữ lại thông tin hành chính 2025-2026 và 5 ảnh Wikimedia Commons hợp lệ; bổ sung số quyết định xếp hạng năm 2016, quyết định chuyển giao quản lý năm 2022, Vườn tượng danh nhân năm 2015, các nhân vật lịch sử liên quan năm 1715 và 1794, làm rõ mâu thuẫn nguồn và tách bạch các thông tin cần khảo sát thực địa."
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
    "official_name": "Văn Miếu Trấn Biên",
    "common_names": [
      "Văn Miếu Trấn Biên",
      "Văn miếu Biên Hòa"
    ],
    "historical_names": [
      "Văn miếu Trấn Biên (gắn với dinh Trấn Biên thời chúa Nguyễn)"
    ],
    "historical_location": {
      "at_founding_1715": {
        "text": "Thôn Tân Lại, tổng Phước Dinh (một số tài liệu chép là tổng Phước Vĩnh), huyện Phước Chánh, dinh Trấn Biên",
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-06",
          "SRC-07",
          "SRC-10"
        ],
        "note": "Tên tổng có sự khác biệt nhỏ giữa các nguồn thứ cấp dẫn lại địa chí cổ (Phước Dinh vs Phước Vĩnh)."
      },
      "before_2025_07_01": {
        "text": "Phường Bửu Long, thành phố Biên Hòa, tỉnh Đồng Nai",
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-03"
        ]
      }
    },
    "current_location": {
      "ward": "Phường Trấn Biên",
      "city": "Thành phố Đồng Nai",
      "governance_model": "Thành phố trực thuộc Trung ương (mô hình chính quyền 2 cấp: Thành phố -> Xã/Phường, bỏ cấp huyện)",
      "full_address": "Phường Trấn Biên, thành phố Đồng Nai",
      "street_access_note": "Khu vực phường Bửu Long trước đây, cạnh Khu du lịch Bửu Long, tiếp cận qua trục đường Nguyễn Ái Quốc - Huỳnh Văn Nghệ / Chu Văn An; số nhà và tên đường chính thức trước cổng di tích cần đối chiếu thực địa.",
      "street_access_verification_status": "field_verification_required",
      "merged_from_wards_2025": [
        "Phường Bửu Long",
        "Phường Quang Vinh",
        "Phường Trung Dũng",
        "Phường Thống Nhất",
        "Phường Hiệp Hòa",
        "Phường An Bình"
      ],
      "administrative_chain": [
        {
          "period": "Trước ngày 01/07/2025",
          "unit": "Phường Bửu Long, thành phố Biên Hòa, tỉnh Đồng Nai",
          "note": "Địa danh cũ trước khi sáp nhập tỉnh và bỏ cấp huyện.",
          "verification_status": "verified",
          "source_ids": [
            "SRC-02",
            "SRC-03"
          ]
        },
        {
          "period": "Từ ngày 01/07/2025 đến trước ngày 30/04/2026",
          "unit": "Phường Trấn Biên, tỉnh Đồng Nai",
          "legal_basis": "Nghị quyết số 1662/NQ-UBTVQH15 ngày 16/06/2025 của Ủy ban Thường vụ Quốc hội (hiệu lực thi hành bộ máy mới từ 01/07/2025), hợp nhất 6 phường cũ của TP. Biên Hòa trước đây thành phường Trấn Biên và bỏ cấp huyện.",
          "verification_status": "verified",
          "source_ids": [
            "SRC-04"
          ]
        },
        {
          "period": "Từ ngày 30/04/2026 đến nay",
          "unit": "Phường Trấn Biên, thành phố Đồng Nai",
          "legal_basis": "Nghị quyết số 30/2026/QH16 của Quốc hội khóa XVI thông qua ngày 24/04/2026 (hiệu lực từ 30/04/2026) thành lập thành phố Đồng Nai trực thuộc Trung ương; cùng Nghị quyết số 237/NQ-UBTVQH16 ngày 14/04/2026 (hiệu lực từ 30/04/2026).",
          "verification_status": "verified",
          "source_ids": [
            "SRC-05"
          ]
        }
      ],
      "verified_at": "2026-12-01"
    },
    "heritage_classification": {
      "type": "Di tích lịch sử",
      "level": "Di tích cấp Quốc gia",
      "ranking_year": 2016,
      "ranking_date": "2016-08-18",
      "legal_decision": "Quyết định số 2894/QĐ-BVHTTDL ngày 18/08/2016 của Bộ trưởng Bộ Văn hóa, Thể thao và Du lịch",
      "verification_status": "verified",
      "source_ids": [
        "SRC-02",
        "SRC-03"
      ]
    },
    "managing_agency": {
      "name": "Bảo tàng Đồng Nai (đơn vị trực thuộc Sở Văn hóa, Thể thao và Du lịch)",
      "legal_basis": "Quyết định số 1798/QĐ-UBND ngày 14/07/2022 và Quyết định số 2838/QĐ-UBND ngày 18/10/2022 của UBND tỉnh Đồng Nai về việc chuyển giao nhiệm vụ quản lý, đầu tư và khai thác từ Công ty TNHH MTV Đầu tư phát triển Bửu Long (Chi nhánh Trung tâm Văn miếu Trấn Biên) về Bảo tàng Đồng Nai.",
      "verification_status": "verified",
      "post_2026_restructuring_note": "Cần kiểm chứng thêm tên gọi hành chính cập nhật của cơ quan chủ quản sau khi thành lập thành phố Đồng Nai từ 30/04/2026.",
      "post_2026_verification_status": "field_verification_required",
      "source_ids": [
        "SRC-08",
        "SRC-09"
      ]
    },
    "area_and_scale": {
      "summary": "Khu vực trung tâm di tích rộng khoảng 2 ha; diện tích khuôn viên được các nguồn ghi nhận khác nhau tùy giai đoạn mở rộng (gần 5 ha, hơn 9 ha hoặc quy hoạch toàn khu gần 15 ha bao gồm Vườn tượng danh nhân 2-3 ha).",
      "verification_status": "conflicting_sources",
      "source_ids": [
        "SRC-06",
        "SRC-08",
        "SRC-10",
        "SRC-11"
      ]
    },
    "introductions": {
      "ultra_short": {
        "text": "Khởi dựng năm 1715 theo lệnh chúa Nguyễn Phúc Chu, Văn Miếu Trấn Biên là văn miếu đầu tiên ở Đàng Trong. Dù bị phá hủy năm 1861, di tích được phục dựng giai đoạn 1998–2002 tại phường Trấn Biên, thành phố Đồng Nai và xếp hạng Di tích lịch sử cấp Quốc gia năm 2016.",
        "word_count": 56,
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-04",
          "SRC-05",
          "SRC-06"
        ]
      },
      "website_intro": {
        "text": "Văn Miếu Trấn Biên tọa lạc tại phường Trấn Biên, thành phố Đồng Nai (trước ngày 01/07/2025 là phường Bửu Long, thành phố Biên Hòa, tỉnh Đồng Nai). Ra đời năm 1715, sau cuộc kinh lược năm 1698 của Lễ Thành Hầu Nguyễn Hữu Cảnh, công trình đánh dấu bước chuyển từ khai mở hành chính sang xây dựng nền học vấn và văn hiến Việt trên vùng đất mới. Sau hai lần trùng tu năm 1794 và 1852, ngôi miếu cổ bị thực dân Pháp phá hủy hoàn toàn năm 1861. Nhân kỷ niệm 300 năm Biên Hòa – Đồng Nai, di tích được phục dựng từ 1998 đến 2002 theo trục đối xứng truyền thống kết hợp ngói lưu ly xanh ngọc, tôn vinh danh nhân dân tộc, Chủ tịch Hồ Chí Minh và truyền thống hiếu học phương Nam.",
        "word_count": 142,
        "verification_status": "verified",
        "source_ids": [
          "SRC-04",
          "SRC-05",
          "SRC-06",
          "SRC-08",
          "SRC-11"
        ]
      },
      "in_depth": {
        "text": "Trong tiến trình mở cõi về phương Nam, việc chúa Nguyễn Phúc Chu sai Trấn thủ Nguyễn Phan Long và Ký lục Phạm Khánh Đức xây dựng Văn Miếu Trấn Biên năm Ất Mùi 1715 tại thôn Tân Lại, huyện Phước Chánh mang ý nghĩa vượt khỏi một thiết chế thờ tự thông thường. Công trình xuất hiện trước cả các văn miếu ở Vĩnh Long, Gia Định hay kinh đô Huế, trở thành trung tâm khuyến học và khẳng định bản sắc văn hiến Đại Việt ở xứ Đàng Trong. Qua các lần đại trùng tu dưới thời chúa Nguyễn Ánh năm 1794 và triều vua Tự Đức năm 1852, nơi đây từng quy tụ đầy đủ các hạng mục điển chế như điện Đại Thành, gác Khuê Văn, nhà Sùng Văn, nhà Duy Lễ. Biến cố năm 1861 khi thực dân Pháp đánh chiếm Biên Hòa đã xóa sổ ngôi miếu cổ suốt 137 năm, để lại ký ức văn hóa chỉ còn lưu trong các bộ địa chí như Gia Định thành thông chí và Đại Nam nhất thống chí.\n\nKhởi công phục dựng ngày 09/12/1998 và khánh thành ngày 14/02/2002 (mùng 3 Tết Nhâm Ngọ), Văn Miếu Trấn Biên hôm nay được kiến thiết trên nền đất cũ theo bố cục trục thần đạo Bắc – Nam, tiếp thu quy chuẩn Văn Miếu – Quốc Tử Giám Hà Nội cùng mỹ thuật cung đình Huế và chất liệu gốm, đá xanh Bửu Long địa phương. Từ Văn Miếu Môn, Nhà bia truyền thống khắc bài phú của Giáo sư Vũ Khiêu, Khuê Văn Các đến Nhà thờ chính và Vườn tượng danh nhân hoàn thành năm 2015, quần thể dung hợp tinh thần tôn sư trọng đạo truyền thống với tri ân cội nguồn dân tộc. Được xếp hạng Di tích lịch sử cấp Quốc gia theo Quyết định số 2894/QĐ-BVHTTDL ngày 18/08/2016, di tích hiện do Bảo tàng Đồng Nai trực tiếp quản lý, phục vụ nghiên cứu, sinh hoạt văn hóa và học tập trải nghiệm cho học sinh.",
        "word_count": 345,
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-06",
          "SRC-08",
          "SRC-09",
          "SRC-10",
          "SRC-11",
          "SRC-12",
          "SRC-13"
        ]
      }
    },
    "key_highlights": [
      "Văn miếu đầu tiên được xây dựng ở xứ Đàng Trong (năm 1715), trước các văn miếu tại Gia Định, Vĩnh Long và Huế.",
      "Tư liệu lịch sử về công trình gốc được ghi chép trong Gia Định thành thông chí của Trịnh Hoài Đức và Đại Nam nhất thống chí.",
      "Phục dựng giai đoạn 1998–2002 kết hợp bố cục trục thần đạo truyền thống với mái ngói lưu ly xanh ngọc và tượng đá xanh Bửu Long.",
      "Không gian thờ tự mở rộng từ đạo học truyền thống sang tôn vinh Chủ tịch Hồ Chí Minh, cội nguồn Hùng Vương và các danh nhân văn hóa cả nước lẫn Nam Bộ.",
      "Vườn tượng danh nhân khánh thành ngày 22/09/2015 có sự đóng góp từ phong trào Kế hoạch nhỏ của học sinh, thiếu nhi địa phương."
    ],
    "why_worth_exploring": [
      "Giúp học sinh nhìn thấy trực tiếp quá trình chuyển hóa của một thiết chế giáo dục cổ truyền thành không gian lịch sử - văn hóa đương đại.",
      "Cung cấp góc nhìn đa tầng: từ lịch sử khai phá Nam Bộ thế kỷ XVII–XVIII, tác động của chiến tranh năm 1861 đến nghệ thuật phục dựng di sản cuối thế kỷ XX.",
      "Các công trình đối xứng theo trục chính rất thuận lợi cho hoạt động quan sát kiến trúc, giải mã biểu tượng và học tập gắn thẻ NFC/QR."
    ],
    "before_you_visit": [
      "Lựa chọn trang phục kín đáo, lịch sự vì khu vực Nhà thờ chính và Khu vực Khổng Tử là không gian thờ tự trang nghiêm.",
      "Giữ trật tự, không chạm tay vào tượng đá, văn bia, hoành phi và tuân thủ chỉ dẫn an toàn phòng cháy chữa cháy tại khu vực dâng hương.",
      "Thông tin giờ mở cửa 07:00–17:00 và miễn phí vé được ghi nhận từ nguồn du lịch, nên kiểm tra lại trực tiếp tại cổng bảo vệ nếu đi theo đoàn đông hoặc vào dịp lễ.",
      "Hồ sơ số này chưa tích hợp bản đồ định vị mét thực địa; khi di chuyển trong khuôn viên cần quan sát bảng chỉ dẫn tại chỗ."
    ]
  },
  "historical_timeline": [
    {
      "id": "HIST-01",
      "year_or_period": "1698",
      "exact_date": null,
      "title": "Bối cảnh tiền đề: Thiết lập dinh Trấn Biên",
      "content": "Chúa Nguyễn Phúc Chu sai Thống suất Nguyễn Hữu Cảnh vào kinh lược vùng đất phương Nam, lập phủ Gia Định gồm hai dinh Trấn Biên (vùng Đồng Nai – Biên Hòa) và Phiên Trấn.",
      "historical_context": "Sau thời gian lưu dân Việt đến khai khẩn vùng Đồng Nai – Bến Nghé, bộ máy hành chính chính quy lần đầu được xác lập, tạo nền tảng an cư và nhu cầu phát triển giáo dục, lễ nghi.",
      "significance": "Tạo tiền đề chính trị – xã hội để 17 năm sau triều đình cho xây dựng văn miếu đầu tiên tại Đàng Trong ngay trên đất Trấn Biên.",
      "impact_on_site": "Xác định vị thế trung tâm văn hóa – hành chính sớm nhất của vùng Trấn Biên trong lịch sử Nam Bộ.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-06",
        "SRC-11"
      ]
    },
    {
      "id": "HIST-02",
      "year_or_period": "1715",
      "exact_date": null,
      "title": "Khởi dựng Văn Miếu Trấn Biên (năm Ất Mùi)",
      "content": "Theo lệnh chúa Nguyễn Phúc Chu, Trấn thủ Nguyễn Phan Long và Ký lục Phạm Khánh Đức tổ chức xây dựng Văn Miếu Trấn Biên tại thôn Tân Lại, tổng Phước Dinh, huyện Phước Chánh.",
      "historical_context": "Khi đời sống kinh tế – xã hội tại dinh Trấn Biên ổn định, chính quyền Đàng Trong chú trọng đặt thiết chế Nho học để đào tạo nhân tài và truyền bá lễ giáo.",
      "significance": "Là văn miếu đầu tiên được xây dựng ở xứ Đàng Trong, ra đời trước các văn miếu ở Vĩnh Long, Gia Định và kinh đô Huế; khẳng định chủ quyền văn hóa Việt ở phương Nam.",
      "impact_on_site": "Hình thành nền móng vật chất và tinh thần ban đầu của di tích trên bờ sông Đồng Nai.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-06",
        "SRC-07",
        "SRC-10",
        "SRC-11"
      ]
    },
    {
      "id": "HIST-03",
      "year_or_period": "1794",
      "exact_date": null,
      "title": "Đại trùng tu lần thứ nhất dưới thời chúa Nguyễn Ánh (năm Giáp Dần)",
      "content": "Chúa Nguyễn Ánh sai Lễ bộ Nguyễn Hồng Đô (một số tư liệu chép Nguyễn Đô) làm Giám đốc việc trùng tu, mở rộng điện Đại Thành, cửa Đại Thành, Thần miếu, Dục Thánh từ, gác Khuê Văn, nhà Sùng Văn, nhà Duy Lễ và tường thành bao quanh.",
      "historical_context": "Giai đoạn Gia Định – Biên Hòa trở thành hậu phương quan trọng của Nguyễn Ánh cuối thế kỷ XVIII, nhiều trí thức phương Nam như nhóm Võ Trường Toản, Trịnh Hoài Đức trưởng thành trong môi trường học thuật Nam Bộ.",
      "significance": "Nâng cấp công trình từ quy mô ban đầu thành một quần thể văn miếu hoàn chỉnh với đầy đủ thiết chế điển lễ, được Gia Định thành thông chí ghi chép chi tiết.",
      "impact_on_site": "Tạo cơ sở tư liệu quy hoạch cho công cuộc phục dựng hai thế kỷ sau.",
      "verification_status": "corroborated",
      "source_ids": [
        "SRC-06",
        "SRC-10",
        "SRC-14"
      ]
    },
    {
      "id": "HIST-04",
      "year_or_period": "1852",
      "exact_date": null,
      "title": "Trùng tu quy mô dưới triều vua Tự Đức",
      "content": "Triều đình nhà Nguyễn tiến hành tu bổ, mở rộng Văn Miếu Trấn Biên lần thứ hai với quy mô lớn hơn nhằm duy trì sinh hoạt văn hóa, khoa cử tại vùng Biên Hòa – Nam Bộ.",
      "historical_context": "Giữa thế kỷ XIX, triều Nguyễn củng cố hệ thống văn miếu ở các tỉnh Nam Kỳ trong bối cảnh đối mặt nhiều biến động lịch sử trước khi thực dân Pháp nổ súng xâm lược.",
      "significance": "Thể hiện sự quan tâm liên tục của triều đình đối với trung tâm đạo học lâu đời nhất phương Nam.",
      "impact_on_site": "Giúp công trình duy trì diện mạo khang trang trước biến cố năm 1861.",
      "verification_status": "corroborated",
      "source_ids": [
        "SRC-06",
        "SRC-12",
        "SRC-13"
      ]
    },
    {
      "id": "HIST-05",
      "year_or_period": "1861",
      "exact_date": null,
      "title": "Bị thực dân Pháp phá hủy hoàn toàn",
      "content": "Khi đánh chiếm vùng Biên Hòa năm 1861, thực dân Pháp đã đốt phá và san phẳng hoàn toàn Văn Miếu Trấn Biên.",
      "historical_context": "Nằm trong chiến dịch bình định Nam Kỳ, chính quyền thực dân tìm cách triệt tiêu các biểu trưng văn hóa, sĩ khí và truyền thống học vấn bản địa.",
      "significance": "Khép lại sự tồn tại vật chất của ngôi văn miếu cổ suốt 137 năm (1861–1998), nhưng hình ảnh công trình vẫn tồn tại trong ký ức dân gian và sử sách.",
      "impact_on_site": "Kiến trúc gốc thế kỷ XVIII–XIX bị xóa sổ; toàn bộ hạng mục hiện nay đều là công trình phục dựng từ cuối thế kỷ XX trở về sau.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-06",
        "SRC-08",
        "SRC-12"
      ]
    },
    {
      "id": "HIST-06",
      "year_or_period": "1998",
      "exact_date": "1998-12-09",
      "title": "Khởi công phục dựng nhân kỷ niệm 300 năm Biên Hòa – Đồng Nai",
      "content": "Đảng bộ, chính quyền và nhân dân tỉnh Đồng Nai chính thức khởi công phục dựng Văn Miếu Trấn Biên ngay trên nền đất cũ tại phường Bửu Long (nay là phường Trấn Biên).",
      "historical_context": "Nhân sự kiện 300 năm hình thành và phát triển vùng đất Biên Hòa – Đồng Nai (1698–1998), nhu cầu tái tạo một biểu tượng văn hóa – giáo dục lịch sử của địa phương được đặt ra cấp thiết.",
      "significance": "Đánh dấu sự hồi sinh của di tích sau 137 năm gián đoạn, dựa trên tư liệu từ Gia Định thành thông chí và Đại Nam nhất thống chí.",
      "impact_on_site": "Bắt đầu quá trình tái thiết quần thể kiến trúc theo trục thần đạo Bắc – Nam.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-06",
        "SRC-08",
        "SRC-10"
      ]
    },
    {
      "id": "HIST-07",
      "year_or_period": "2002",
      "exact_date": "2002-02-14",
      "title": "Khánh thành quần thể phục dựng (Mùng 3 Tết Nhâm Ngọ)",
      "content": "Công trình phục dựng giai đoạn chính hoàn thành và khánh thành; đồng thời đặt tấm bia lớn khắc bài văn bia 'Trấn Biên – Đồng Nai rạng rỡ ngàn năm văn hiến' do Giáo sư, Anh hùng Lao động Vũ Khiêu biên soạn năm 2002.",
      "historical_context": "Công trình đi vào hoạt động với định hướng vừa giữ gìn lễ nghi văn miếu cổ, vừa mở rộng thờ Chủ tịch Hồ Chí Minh và các danh nhân văn hóa dân tộc.",
      "significance": "Trả lại cho Đồng Nai và Nam Bộ một không gian văn hóa, tuyên dương hiền tài và giáo dục truyền thống quy mô lớn.",
      "impact_on_site": "Hình thành các hạng mục lõi hiện hữu như Văn Miếu Môn, Nhà bia, Khuê Văn Các, Đại Thành Môn, Nhà thờ chính, Tả vu – Hữu vu.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-06",
        "SRC-08",
        "SRC-11",
        "SRC-15"
      ]
    },
    {
      "id": "HIST-08",
      "year_or_period": "2014–2015",
      "exact_date": "2015-09-22",
      "title": "Xây dựng và khánh thành Vườn tượng danh nhân văn hóa",
      "content": "Khởi công từ tháng 04/2014 và khánh thành ngày 22/09/2015, khu vườn tượng hoàn thiện 13 bức tượng đá xanh nguyên khối Bửu Long gồm tượng Vua Lý Thái Tổ ở trung tâm và 12 danh nhân văn hóa tiêu biểu.",
      "historical_context": "Công trình được thực hiện bằng nguồn vốn xã hội hóa, có sự tham gia đóng góp của doanh nghiệp, nhân dân và phong trào 'Kế hoạch nhỏ' của học sinh, thiếu nhi trong tỉnh, chào mừng Đại hội Đảng bộ tỉnh Đồng Nai lần thứ X.",
      "significance": "Bổ sung không gian trực quan ngoài trời giúp học sinh và người dân tiếp cận trực tiếp chân dung các bậc tiền nhân.",
      "impact_on_site": "Mở rộng quy mô khuôn viên thêm khoảng 2–3 ha về phía không gian cảnh quan văn hóa.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-08",
        "SRC-16",
        "SRC-17"
      ]
    },
    {
      "id": "HIST-09",
      "year_or_period": "2016",
      "exact_date": "2016-08-18",
      "title": "Xếp hạng Di tích lịch sử cấp Quốc gia",
      "content": "Bộ trưởng Bộ Văn hóa, Thể thao và Du lịch Nguyễn Ngọc Thiện ký Quyết định số 2894/QĐ-BVHTTDL xếp hạng Di tích lịch sử Văn miếu Trấn Biên là Di tích cấp Quốc gia.",
      "historical_context": "Ghi nhận giá trị đặc biệt của di tích lịch sử văn hóa gắn liền với quá trình mở cõi và truyền thống hiếu học phương Nam.",
      "significance": "Xác lập khung bảo vệ pháp lý cấp Quốc gia đối với khu di tích theo Luật Di sản văn hóa.",
      "impact_on_site": "Nâng cao trách nhiệm bảo tồn, tu bổ và phát huy giá trị giáo dục di sản.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-02",
        "SRC-03"
      ]
    },
    {
      "id": "HIST-10",
      "year_or_period": "2022",
      "exact_date": "2022-10-18",
      "title": "Chuyển giao quản lý di tích về Bảo tàng Đồng Nai",
      "content": "Theo Quyết định số 1798/QĐ-UBND (14/07/2022) và Quyết định số 2838/QĐ-UBND (18/10/2022) của UBND tỉnh Đồng Nai, nhiệm vụ quản lý, bảo tồn và khai thác Khu di tích Văn miếu Trấn Biên được chuyển giao về Bảo tàng Đồng Nai (trực thuộc Sở Văn hóa, Thể thao và Du lịch).",
      "historical_context": "Chuẩn hóa mô hình quản lý di tích quốc gia từ doanh nghiệp đầu tư phát triển về đơn vị sự nghiệp văn hóa chuyên môn.",
      "significance": "Tăng cường tính chuyên nghiệp trong bảo quản hiện vật, cảnh quan và tổ chức hoạt động giáo dục di sản.",
      "impact_on_site": "Thống nhất đầu mối quản lý chuyên môn và bảo tồn di tích.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-09"
      ]
    },
    {
      "id": "HIST-11",
      "year_or_period": "2025–2026",
      "exact_date": "2026-04-30",
      "title": "Cập nhật đơn vị hành chính sang Phường Trấn Biên, Thành phố Đồng Nai",
      "content": "Từ 01/07/2025, theo Nghị quyết số 1662/NQ-UBTVQH15 (16/06/2025), phường Bửu Long cùng 5 phường cũ hợp nhất thành Phường Trấn Biên và bỏ cấp huyện. Từ 30/04/2026, theo Nghị quyết số 30/2026/QH16 (24/04/2026), Thành phố Đồng Nai trực thuộc Trung ương được thành lập.",
      "historical_context": "Nằm trong cuộc cải cách sắp xếp đơn vị hành chính hai cấp (Thành phố -> Xã/Phường) và nâng cấp Đồng Nai thành thành phố trực thuộc Trung ương.",
      "significance": "Tên gọi 'Trấn Biên' — vốn gắn với dinh Trấn Biên năm 1715 và tên Văn Miếu Trấn Biên — được đặt cho phường hành chính mới ngay tại trung tâm đô thị.",
      "impact_on_site": "Thay đổi địa danh hành chính hiện hành của di tích trên hồ sơ số từ phường Bửu Long, TP. Biên Hòa, tỉnh Đồng Nai sang phường Trấn Biên, thành phố Đồng Nai.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-04",
        "SRC-05"
      ]
    }
  ],
  "heritage_values": [
    {
      "id": "VAL-01",
      "category": "Giá trị lịch sử",
      "title": "Cột mốc văn hóa đầu tiên của xứ Đàng Trong",
      "argument": "Được xây dựng năm 1715, chỉ 17 năm sau cuộc kinh lược của Nguyễn Hữu Cảnh năm 1698, Văn Miếu Trấn Biên chứng minh người Việt tại vùng đất mới không chỉ tổ chức hành chính – quân sự mà còn nhanh chóng thiết lập nền tảng học thuật và lễ giáo. Việc công trình ra đời trước cả các văn miếu ở Gia Định, Vĩnh Long và kinh đô Huế cho thấy vai trò tiên phong của vùng Trấn Biên trong lịch sử Nam Bộ. Hai đợt trùng tu năm 1794 và 1852 cùng biến cố bị phá hủy năm 1861 phản ánh trực tiếp số phận lịch sử của vùng đất trước và trong thời kỳ chống thực dân Pháp.",
      "observable_evidence": [
        "Tư liệu khắc trên văn bia truyền thống Trấn Biên – Đồng Nai",
        "Địa danh lịch sử dinh Trấn Biên nay trở thành tên phường Trấn Biên"
      ],
      "verification_status": "verified",
      "source_ids": [
        "SRC-06",
        "SRC-08",
        "SRC-10"
      ]
    },
    {
      "id": "VAL-02",
      "category": "Giá trị kiến trúc",
      "title": "Sự giao thoa quy chuẩn Bắc Bộ, mỹ thuật Huế và vật liệu Đồng Nai",
      "argument": "Quần thể phục dựng giai đoạn 1998–2002 không sao chép nguyên xi một công trình đơn lẻ mà tổ chức theo trục thần đạo đối xứng kiểu Văn Miếu – Quốc Tử Giám Hà Nội (Tam quan, Khuê Văn Các, Hồ nước, Đại Thành Môn, Điện thờ chính, Tả – Hữu vu), đồng thời vận dụng đường nét mái cong cung đình Huế. Dấu ấn bản địa Đồng Nai thể hiện rõ qua hệ mái lợp ngói lưu ly tráng men màu xanh ngọc, gạch tàu lát nền và đặc biệt là chất liệu đá xanh Bửu Long trong Vườn tượng danh nhân.",
      "observable_evidence": [
        "Mái ngói lưu ly xanh ngọc đồng bộ trên các công trình chính",
        "Cấu trúc lầu gác cửa sổ tròn sao Khuê ở Khuê Văn Các",
        "13 tượng điêu khắc từ đá xanh nguyên khối Bửu Long"
      ],
      "verification_status": "corroborated",
      "source_ids": [
        "SRC-06",
        "SRC-08",
        "SRC-11",
        "SRC-16"
      ]
    },
    {
      "id": "VAL-03",
      "category": "Giá trị văn hóa",
      "title": "Hội tụ truyền thống Nho học và bản sắc văn hiến Việt Nam hiện đại",
      "argument": "Khác với văn miếu phong kiến thuần túy thờ Khổng Tử và các bậc Nho học, Văn Miếu Trấn Biên sau phục dựng thực hiện sự tiếp nối văn hóa dân tộc rộng mở: vẫn giữ khu vực tôn vinh Khổng Tử ('Vạn thế sư biểu') nhưng đặt Chủ tịch Hồ Chí Minh cùng biểu tượng Trống đồng và Quốc Tổ Hùng Vương ở vị trí trung tâm Nhà thờ chính, hai bên thờ song hành các danh nhân văn hóa toàn quốc (Chu Văn An, Nguyễn Trãi, Nguyễn Bỉnh Khiêm, Lê Quý Đôn, Nguyễn Du) và các danh nhân phương Nam (Võ Trường Toản, Trịnh Hoài Đức, Ngô Nhân Tịnh, Lê Quang Định, Đặng Đức Thuật, Bùi Hữu Nghĩa, Nguyễn Đình Chiểu, Nguyễn Thông).",
      "observable_evidence": [
        "Bố cục 3 gian thờ tự tại Nhà thờ chính",
        "Phù điêu Trống đồng và hiện vật đất, nước Đền Hùng tại gian giữa",
        "Văn vật khố trưng bày sản phẩm làng nghề truyền thống Biên Hòa – Đồng Nai"
      ],
      "verification_status": "corroborated",
      "source_ids": [
        "SRC-08",
        "SRC-11",
        "SRC-18"
      ]
    },
    {
      "id": "VAL-04",
      "category": "Giá trị giáo dục",
      "title": "Không gian học tập trải nghiệm và tôn vinh hiếu học",
      "argument": "Từ mục tiêu ban đầu năm 1715 là đào tạo nhân tài cho xứ Đàng Trong đến nay, giá trị giáo dục của Văn Miếu Trấn Biên được thể hiện qua các hoạt động thực tế: nơi đây thường xuyên tổ chức lễ báo công, tuyên dương học sinh giỏi, sinh viên tiêu biểu của Đồng Nai; lưu giữ Thư khố và Nhà Đề danh giới thiệu tiểu sử hiền tài; và là đối tượng nghiên cứu trực tiếp cho các dự án học tập STEM/STEAM của học sinh THPT như xây dựng thẻ di sản số NFC/QR.",
      "observable_evidence": [
        "Sân hành lễ rộng dùng cho các buổi lễ tuyên dương và sinh hoạt truyền thống",
        "Thư khố, Nhà Đề danh và Vườn tượng danh nhân phục vụ tìm hiểu tiểu sử nhân vật lịch sử"
      ],
      "verification_status": "corroborated",
      "source_ids": [
        "SRC-08",
        "SRC-11",
        "SRC-15"
      ]
    },
    {
      "id": "VAL-05",
      "category": "Giá trị xã hội và cộng đồng",
      "title": "Công trình kết tinh đồng thuận của nhiều thế hệ người dân địa phương",
      "argument": "Sự hồi sinh của di tích năm 1998–2002 và đặc biệt việc hoàn thành Vườn tượng danh nhân năm 2015 cho thấy mối gắn kết chặt chẽ giữa di sản và cộng đồng. Vườn tượng 13 danh nhân không chỉ sử dụng ngân sách mà huy động nguồn xã hội hóa của doanh nghiệp, nhân dân và phong trào 'Kế hoạch nhỏ' của chính học sinh, thiếu nhi Đồng Nai. Qua đó, thế hệ trẻ không chỉ là người thụ hưởng mà từng trực tiếp góp phần kiến tạo không gian di sản.",
      "observable_evidence": [
        "Vườn tượng 13 danh nhân bằng đá xanh Bửu Long khánh thành năm 2015"
      ],
      "verification_status": "verified",
      "source_ids": [
        "SRC-16",
        "SRC-17"
      ]
    },
    {
      "id": "VAL-06",
      "category": "Giá trị biểu tượng và bản sắc địa danh",
      "title": "Ký ức văn hiến gắn với tên gọi Trấn Biên ngày nay",
      "argument": "Khi phường Bửu Long cùng 5 phường lịch sử khác hợp nhất thành Phường Trấn Biên vào ngày 01/07/2025 và trực thuộc Thành phố Đồng Nai từ 30/04/2026, Văn Miếu Trấn Biên trở thành điểm neo ký ức giải thích cội nguồn tên gọi 'Trấn Biên' từ thế kỷ XVII–XVIII cho cư dân đô thị hiện đại.",
      "observable_evidence": [
        "Tên phường mới Trấn Biên trùng với tên gọi di tích quốc gia tọa lạc trên địa bàn"
      ],
      "verification_status": "verified",
      "source_ids": [
        "SRC-04",
        "SRC-05"
      ]
    }
  ],
  "architecture": [
    {
      "id": "ARCH-01",
      "name": "Văn Miếu Môn",
      "other_names": [
        "Cổng Tam quan"
      ],
      "relative_position_on_axis": "Điểm mở đầu ngoài cùng trên trục thần đạo nhìn từ phía trước khuôn viên.",
      "role_in_complex": "Cổng chính phân tách không gian sinh hoạt bên ngoài với không gian trang nghiêm của đạo học và văn hóa bên trong.",
      "architectural_form": "Kiến trúc cổng tam quan truyền thống với lối đi chính ở giữa lớn hơn hai lối bên.",
      "structure_and_materials": "Kết cấu cột trụ vững chắc kết hợp hệ mái lợp ngói lưu ly màu xanh ngọc.",
      "roof_columns_doors_decor": "Mái cong truyền thống lợp ngói lưu ly xanh ngọc; tỷ lệ bậc thềm, số lượng tầng mái cụ thể và văn tự đại tự trên cổng cần kiểm chứng ảnh thực địa tại Văn Miếu Trấn Biên.",
      "identifying_features": [
        "Cổng tam quan nằm ở đầu trục chính",
        "Mái ngói tráng men xanh ngọc đồng bộ với toàn quần thể"
      ],
      "core_description": "Văn Miếu Môn là công trình mở đầu hành trình bước vào Văn Miếu Trấn Biên. Được tạo hình theo kiểu cổng tam quan truyền thống, công trình đánh dấu ranh giới tâm lý và không gian giữa nhịp sống đô thị bên ngoài với khu vực tôn vinh tri thức bên trong. Mái cổng uốn cong nhẹ và lợp ngói lưu ly xanh ngọc tạo dấu ấn thị giác đặc trưng của Văn Miếu Trấn Biên ngay từ điểm tiếp cận đầu tiên.",
      "extended_description": "Trong bố cục văn miếu cổ truyền Việt Nam, cổng ngoài không chỉ mang chức năng kiểm soát lối ra vào mà còn là nghi thức chuyển tiếp tinh thần: người học trò hay khách viếng khi bước qua cổng được nhắc nhở giữ sự trang nghiêm, cung kính đối với đạo học và bậc tiền nhân. Tại Văn Miếu Trấn Biên, Văn Miếu Môn nằm ở vị trí khởi đầu trục đối xứng dẫn thẳng vào Nhà bia truyền thống và Khuê Văn Các. Hệ ngói lưu ly xanh ngọc trên mái cổng gợi nhắc nghệ thuật gốm mỹ nghệ truyền thống vùng Biên Hòa – Đồng Nai kết hợp đường nét kiến trúc cổ điển.",
      "values": {
        "architectural": "Định hình trục nhìn đối xứng và nhận diện màu ngói xanh ngọc đặc trưng ngay từ mặt tiền.",
        "historical": "Tái hiện chức năng nghi môn trong quy chuẩn văn miếu truyền thống Việt Nam.",
        "cultural_symbolic": "Biểu thị ngưỡng cửa bước vào thế giới của lễ nghĩa, tri thức và tôn sư trọng đạo."
      },
      "construction_and_restoration_context": "Xây dựng trong giai đoạn phục dựng 1998–2002 trên trục tổng thể mới.",
      "what_to_observe": [
        "Quan sát tỷ lệ ba lối đi của cổng tam quan: lối giữa rộng và cao hơn hai lối hai bên.",
        "Chú ý màu sắc và chất liệu men bóng của ngói lưu ly xanh ngọc trên mái cổng.",
        "Nhìn xuyên qua lối cổng chính để thấy sự thẳng hàng theo trục thần đạo hướng vào bên trong."
      ],
      "easily_overlooked_details": [
        "Mối liên kết thị giác giữa độ mở của cổng với các công trình nằm sâu phía sau trên cùng một trục thẳng."
      ],
      "discovery_questions": [
        "Vì sao kiến trúc văn miếu truyền thống thường xây cổng có ba lối đi thay vì chỉ một cửa đơn?",
        "Màu ngói xanh ngọc ở cổng gợi liên tưởng gì đến nghề thủ công truyền thống của vùng Biên Hòa – Đồng Nai?"
      ],
      "look_closer": {
        "observe": "Hệ mái cong và lớp ngói ống tráng men xanh ngọc trên phần thượng tầng của cổng.",
        "compare": "So sánh độ rộng và chiều cao của cửa giữa với hai cửa phụ hai bên.",
        "find": "Vị trí điểm nhìn thẳng hàng từ ngưỡng cổng hướng về công trình kế tiếp trên trục chính.",
        "think": "Việc thiết kế một khoảng chuyển tiếp trang nghiêm ngay từ cổng vào giúp người tham quan thay đổi tâm thế như thế nào trước khi vào khu thờ tự?"
      },
      "verification_status": "corroborated",
      "field_verification_notes": "Cần chụp ảnh riêng Văn Miếu Môn tại Văn Miếu Trấn Biên (tránh dùng nhầm ảnh Văn Miếu Môn ở Hà Nội), ghi nhận hoành phi/chữ đề trên cổng và số tầng mái chính xác.",
      "source_ids": [
        "SRC-06",
        "SRC-08",
        "SRC-11"
      ]
    },
    {
      "id": "ARCH-02",
      "name": "Nhà bia truyền thống Trấn Biên – Đồng Nai",
      "other_names": [
        "Nhà bia truyền thống",
        "Nhà bia Văn Miếu Trấn Biên"
      ],
      "relative_position_on_axis": "Nằm sau Văn Miếu Môn và phía trước Khuê Văn Các trên trục trung tâm.",
      "role_in_complex": "Lưu giữ và công bố văn bia tóm lược lịch sử hình thành, truyền thống văn hiến và ý nghĩa phục dựng Văn Miếu Trấn Biên.",
      "architectural_form": "Nhà đình/nhà bia quy mô mở, mái lợp ngói lưu ly xanh ngọc che bảo vệ tấm bia đá lớn ở trung tâm.",
      "structure_and_materials": "Bia đá khắc chữ đặt trên bệ; kết cấu nhà che có mái cong truyền thống.",
      "roof_columns_doors_decor": "Tấm bia lớn khắc bài văn bia thể phú tựa đề 'Trấn Biên – Đồng Nai rạng rỡ ngàn năm văn hiến' do Giáo sư, Anh hùng Lao động Vũ Khiêu biên soạn năm 2002 (gồm 8 phần, mỗi phần 10 câu). Kích thước chính xác của bia và chi tiết rùa/bệ bia cần đối chiếu thực địa.",
      "identifying_features": [
        "Nhà che bốn bề thông thoáng đặt giữa sân sau Văn Miếu Môn",
        "Tấm bia lớn khắc bài phú 8 phần về lịch sử văn hiến Trấn Biên – Đồng Nai"
      ],
      "core_description": "Bước qua Văn Miếu Môn, du khách gặp Nhà bia truyền thống Trấn Biên – Đồng Nai — nơi đặt tấm bia đá lớn khắc bài văn bia 'Trấn Biên – Đồng Nai rạng rỡ ngàn năm văn hiến' do Giáo sư Vũ Khiêu biên soạn năm 2002. Bài văn bia được viết theo thể phú gồm 8 phần, mỗi phần 10 câu, khái quát dòng chảy lịch sử từ buổi đầu các chúa Nguyễn mở cõi, dựng văn miếu năm 1715, trải qua kháng chiến đến công cuộc dựng xây hiện đại.",
      "extended_description": "Trong truyền thống văn miếu Việt Nam, bia đá là phương tiện lưu giữ ký ức bền vững nhất trước thời gian. Nếu các tấm bia tại Văn Miếu Hà Nội ghi danh tiến sĩ qua các khoa thi, thì văn bia tại Nhà bia truyền thống Trấn Biên đóng vai trò như 'bản tự sự lịch sử' của cả vùng đất Đồng Nai – Nam Bộ. Việc đặt nhà bia ngay sau cổng chính giúp khách tham quan nắm được bối cảnh lịch sử cốt lõi trước khi bước sâu vào không gian Khuê Văn Các và Điện thờ chính.",
      "values": {
        "architectural": "Là công trình chuyển nhịp giữa cổng vào và Khuê Văn Các trên trục đối xứng.",
        "historical": "Ghi khắc bằng văn tự các dấu mốc lịch sử từ năm 1715 đến năm 2002 của vùng đất Trấn Biên.",
        "cultural_symbolic": "Thể hiện quan niệm 'bia đá lưu danh', coi văn hiến là mạch nối xuyên suốt các thế hệ."
      },
      "construction_and_restoration_context": "Hoàn thành cùng đợt khánh thành năm 2002 với bài văn bia do GS. Vũ Khiêu soạn năm 2002.",
      "what_to_observe": [
        "Quan sát bố cục chia đoạn của bài văn bia trên mặt đá (8 phần nội dung lịch sử).",
        "Quan sát kết cấu mái che bốn mặt thoáng giúp bảo vệ bia khỏi nắng mưa mà vẫn lấy đủ ánh sáng tự nhiên để đọc chữ."
      ],
      "easily_overlooked_details": [
        "Cấu trúc văn học thể phú đối xứng của bài văn bia năm 2002 chứ không phải văn bia cổ thế kỷ XVIII."
      ],
      "discovery_questions": [
        "Vì sao văn bia tại đây lại kể lịch sử cả vùng đất Đồng Nai chứ không chỉ liệt kê tên người đỗ đạt như bia tiến sĩ?",
        "Đọc nhanh một đoạn trên bia, em nhận ra những sự kiện hoặc giai đoạn lịch sử nào?"
      ],
      "look_closer": {
        "observe": "Mặt bia đá và phần bệ nâng đỡ bên dưới trong không gian nhà che thông thoáng.",
        "compare": "So sánh cảm giác tiếp cận thông tin qua văn bia khắc đá tại di tích với việc đọc bảng giới thiệu du lịch thông thường.",
        "find": "Tựa đề bài văn bia và tên tác giả biên soạn được ghi nhận trên bia hoặc bảng chú thích.",
        "think": "Theo em, việc khắc lịch sử địa phương lên bia đá vào năm 2002 có ý nghĩa gì đối với ký ức cộng đồng sau 137 năm di tích bị phá hủy?"
      },
      "verification_status": "corroborated",
      "field_verification_notes": "Cần kiểm chứng trực tiếp tại chỗ xem bệ bia có hình tượng rùa đội bia hoặc họa tiết rồng/hạc/trống hội như một số mô tả thứ cấp hay không, và đo/ghi kích thước, chất liệu đá của bia.",
      "source_ids": [
        "SRC-08",
        "SRC-11",
        "SRC-15"
      ]
    },
    {
      "id": "ARCH-03",
      "name": "Khuê Văn Các",
      "other_names": [
        "Gác Khuê Văn"
      ],
      "relative_position_on_axis": "Nằm sau Nhà bia truyền thống và phía trước khu vực hồ nước trên trục thần đạo.",
      "role_in_complex": "Điểm nhấn kiến trúc biểu tượng cho tri thức, văn chương và khát vọng khoa học – học vấn.",
      "architectural_form": "Lầu gác hai tầng mô phỏng nguyên mẫu Khuê Văn Các tại Văn Miếu – Quốc Tử Giám (Hà Nội), nhiều nguồn mô tả là cấu trúc 2 tầng với 3 tầng mái cong.",
      "structure_and_materials": "Tầng dưới gồm các trụ vuông chịu lực tạo không gian mở bốn phía; tầng trên là lầu gác bằng gỗ (hoặc kết cấu gỗ sơn giả/trang trí gỗ), xung quanh có lan can và bốn mặt mở ô cửa sổ tròn với các con tiện gỗ tỏa ra xung quanh tượng trưng tia sáng sao Khuê; hệ mái lợp ngói lưu ly màu xanh ngọc.",
      "roof_columns_doors_decor": "Ô cửa sổ tròn có con tiện hướng tâm biểu tượng sao Khuê tỏa sáng; các góc mái uốn cong, bờ nóc và bờ chảy trang trí họa tiết truyền thống; toàn bộ mái lợp ngói lưu ly xanh ngọc khác biệt với ngói đất nung đỏ ở nguyên mẫu Hà Nội.",
      "identifying_features": [
        "Kiến trúc hai tầng nổi bật giữa khuôn viên",
        "Ô cửa sổ tròn tỏa tia sáng hình sao Khuê ở tầng trên",
        "Mái cong lợp ngói lưu ly xanh ngọc"
      ],
      "core_description": "Khuê Văn Các tại Văn Miếu Trấn Biên được xây dựng phỏng theo biểu tượng Khuê Văn Các của Văn Miếu – Quốc Tử Giám (Hà Nội), đồng thời điều chỉnh vật liệu phù hợp vùng đất phương Nam. Tầng dưới mở thoáng với hệ trụ vuông vững chãi, nâng đỡ tầng gác trên có lan can bao quanh và các ô cửa sổ tròn chạm con tiện tỏa ra như tia sáng của sao Khuê — ngôi sao tượng trưng cho văn chương và trí tuệ. Toàn bộ hệ mái cong lợp ngói lưu ly màu xanh ngọc giúp công trình hòa hợp với cảnh quan sông nước và cây xanh.",
      "extended_description": "Trong sử liệu Gia Định thành thông chí, ngay từ đợt đại trùng tu năm 1794 dưới thời chúa Nguyễn Ánh, Văn Miếu Trấn Biên xưa đã từng có hạng mục gác Khuê Văn. Vì vậy, việc phục dựng Khuê Văn Các trong quần thể mới năm 1998–2002 vừa kế thừa mô hình biểu trưng văn hiến Thăng Long – Hà Nội, vừa nối tiếp ký ức kiến trúc có thật của Trấn Biên thế kỷ XVIII. Trong quan niệm triết học truyền thống, ô cửa tròn trên lầu gác (tượng trưng cho Trời / Dương) tương ứng hài hòa với mặt hồ vuông bên cạnh (tượng trưng cho Đất / Âm), tạo nên cặp biểu tượng 'Trời tròn – Đất vuông' giàu ý nghĩa giáo dục về sự cân bằng tri thức.",
      "values": {
        "architectural": "Là công trình có cấu trúc tầng cao tạo điểm nhấn thẳng đứng giữa quần thể mái ngang.",
        "historical": "Gợi nhắc hạng mục 'gác Khuê Văn' từng được xây dựng từ lần trùng tu năm 1794.",
        "cultural_symbolic": "Biểu tượng của sao Khuê soi sáng học thuật và triết lý Âm Dương Trời tròn – Đất vuông khi đặt cạnh hồ nước vuông."
      },
      "construction_and_restoration_context": "Gác Khuê Văn cổ được xây trong lần trùng tu 1794; công trình hiện nay thuộc đợt phục dựng 1998–2002.",
      "what_to_observe": [
        "Đếm số tầng gác và quan sát cấu trúc tầng mái cong lợp ngói lưu ly xanh ngọc.",
        "Nhìn lên tầng hai để nhận diện ô cửa sổ hình tròn với các thanh con tiện tỏa ra xung quanh.",
        "Đứng ở sân trước hoặc bên hồ để ngắm sự đối chiếu giữa hình tròn trên cửa Khuê Văn Các và mặt phẳng của hồ nước."
      ],
      "easily_overlooked_details": [
        "Sự khác biệt về vật liệu ngói lưu ly xanh ngọc tại Trấn Biên so với ngói đất nung truyền thống tại Khuê Văn Các Hà Nội.",
        "Chi tiết trụ tầng dưới cần quan sát thực tế để phân biệt phần bê tông sơn giả gỗ hay gỗ tự nhiên."
      ],
      "discovery_questions": [
        "Ô cửa sổ tròn với các thanh gỗ tỏa ra ở tầng trên tượng trưng cho hình ảnh thiên văn nào?",
        "Điểm nào cho thấy Khuê Văn Các ở Trấn Biên vừa học theo Hà Nội vừa mang dấu ấn vật liệu của Đồng Nai?"
      ],
      "look_closer": {
        "observe": "Các ô cửa sổ tròn ở tầng hai của Khuê Văn Các và hệ góc mái cong vút phía trên.",
        "compare": "So sánh cấu trúc trụ vuông tầng dưới (kiến trúc mở, chịu lực) với lầu gỗ nhẹ nhàng ở tầng trên.",
        "find": "Vị trí đặt Khuê Văn Các nằm giữa Nhà bia truyền thống và khu vực hồ nước.",
        "think": "Vì sao người xưa đặt hình tròn của cửa sổ sao Khuê đối diện với hình vuông của hồ nước?"
      },
      "verification_status": "corroborated",
      "field_verification_notes": "Các nguồn báo chí và tài liệu thứ cấp mô tả '2 tầng, 3 tầng mái' và trụ tầng dưới là 'gỗ hoặc bê tông sơn giả gỗ'; cần kiểm chứng trực tiếp tại công trình số tầng mái thực tế và vật liệu cột tầng trệt.",
      "source_ids": [
        "SRC-06",
        "SRC-10",
        "SRC-11",
        "SRC-14"
      ]
    },
    {
      "id": "ARCH-04",
      "name": "Hồ Tịnh Quang / Thiên Quang Tỉnh",
      "other_names": [
        "Hồ Tịnh Quang",
        "Hồ Thiên Quang",
        "Thiên Quang Tỉnh"
      ],
      "relative_position_on_axis": "Nằm ở khu vực trung tâm trục cảnh quan, giữa Khuê Văn Các và khu vực Đại Thành Môn / Nhà thờ chính.",
      "role_in_complex": "Điều hòa vi khí hậu, tạo mặt gương phản chiếu kiến trúc và thể hiện triết lý phong thủy 'giếng trời' thu nhận tinh hoa.",
      "architectural_form": "Hồ nước kè đá bờ vuông vức, trong hồ trồng sen và thả cá cảnh, xung quanh có lối đi và cây xanh.",
      "structure_and_materials": "Thành hồ xây kè đá; mặt nước mở tự nhiên.",
      "roof_columns_doors_decor": "Hình khối vuông vức đối ứng với ô cửa tròn trên Khuê Văn Các.",
      "identifying_features": [
        "Mặt hồ nước rộng phản chiếu khu Nhà thờ chính và mái ngói xanh ngọc",
        "Bờ kè đá gọn gàng, trồng sen trong lòng hồ"
      ],
      "core_description": "Nằm trên trục trung tâm giữa Khuê Văn Các và khu nội tự là hồ nước vuông được biết đến với tên gọi Hồ Tịnh Quang hoặc Thiên Quang Tỉnh ('giếng soi ánh sáng bầu trời'). Ngoài tác dụng điều hòa nhiệt độ và làm dịu không gian tham quan vùng nhiệt đới Nam Bộ, mặt hồ tĩnh lặng còn đóng vai trò như tấm gương tự nhiên phản chiếu bóng dáng các công trình mái xanh ngọc xung quanh.",
      "extended_description": "Trong truyền thống kiến trúc văn miếu Việt Nam, việc bố trí hồ nước vuông sau Khuê Văn Các mang hàm ý triết lý sâu sắc: mặt nước vuông tượng trưng cho Đất, đón ánh sáng từ trên cao và soi chiếu cùng ô cửa tròn của Khuê Văn Các tượng trưng cho Trời. Tuy nhiên, các nguồn tư liệu về Văn Miếu Trấn Biên hiện sử dụng song song hai tên gọi 'Hồ Tịnh Quang' và 'Thiên Quang Tỉnh' (một số bài viết tách riêng hồ cảnh quan bên ngoài và giếng vuông trước cổng Đại Thành). Do đó, tên gọi chính thức trên biển chỉ dẫn thực tế cần được đối chiếu tại di tích.",
      "values": {
        "architectural": "Tạo khoảng lặng thị giác và hiệu ứng phản chiếu trên trục kiến trúc chính.",
        "cultural_symbolic": "Biểu thị sự thanh tịnh, minh triết và triết lý hài hòa Trời – Đất.",
        "ecological": "Làm mát tự nhiên cho khuôn viên mở dưới khí hậu nắng nóng của Đồng Nai."
      },
      "construction_and_restoration_context": "Quy hoạch đồng bộ trong quần thể phục dựng năm 1998–2002.",
      "what_to_observe": [
        "Quan sát hình dáng vuông vức của bờ kè hồ.",
        "Thử đứng ở bờ đối diện nhìn bóng khu Nhà thờ chính in xuống mặt nước như trong bức ảnh tư liệu Wikimedia Commons."
      ],
      "easily_overlooked_details": [
        "Sự khác nhau về tên gọi giữa 'Hồ Tịnh Quang' và 'Thiên Quang Tỉnh' trong các tài liệu hướng dẫn."
      ],
      "discovery_questions": [
        "Theo cách đặt tên 'Thiên Quang Tỉnh' (giếng ánh sáng trời), mặt hồ nước ở đây gợi nhắc phẩm chất nào của người học?",
        "Vì sao kiến trúc truyền thống Việt Nam thường đặt hồ nước trước khu điện thờ chính?"
      ],
      "look_closer": {
        "observe": "Bờ kè đá quanh hồ và hình ảnh phản chiếu của mái ngói xanh ngọc trên mặt nước.",
        "compare": "So sánh góc nhìn thẳng vào Nhà thờ chính qua mặt hồ vào buổi sáng hoặc chiều dịu nắng.",
        "find": "Biển tên chính thức gắn tại khu vực hồ để xác định tên gọi đang được Ban quản lý sử dụng.",
        "think": "Mặt nước tĩnh lặng giữa không gian học tập giúp người tham quan điều chỉnh nhịp độ di chuyển như thế nào?"
      },
      "verification_status": "conflicting_sources",
      "field_verification_notes": "Cần kiểm chứng trực tiếp bảng tên tại di tích xem 'Hồ Tịnh Quang' và 'Thiên Quang Tỉnh' là hai tên gọi của cùng một hồ hay hai hạng mục nước tách biệt.",
      "source_ids": [
        "SRC-06",
        "SRC-11",
        "SRC-18",
        "SRC-19"
      ]
    },
    {
      "id": "ARCH-05",
      "name": "Đại Thành Môn",
      "other_names": [
        "Cổng Đại Thành"
      ],
      "relative_position_on_axis": "Nằm phía sau khu vực hồ nước, ngăn cách khu ngoại viện (Văn Miếu Môn – Khuê Văn Các – Hồ nước) với khu nội tự thờ tự.",
      "role_in_complex": "Cổng vào khu vực nội điện, đánh dấu ranh giới bước vào không gian thờ phụng trang nghiêm nhất.",
      "architectural_form": "Cổng truyền thống có mái cong lợp ngói lưu ly xanh ngọc, bố trí đối xứng trên trục thần đạo.",
      "structure_and_materials": "Thông tin chi tiết về số gian, chất liệu gỗ hay bê tông cốt thép và chữ đề trên cổng cần khảo sát thực địa.",
      "roof_columns_doors_decor": "Mái ngói lưu ly xanh ngọc; kết cấu mở lối dẫn trực tiếp vào khu vực Sân hành lễ và Nhà thờ chính.",
      "identifying_features": [
        "Cổng chuyển tiếp vào khu vực sân hành lễ và điện thờ chính"
      ],
      "core_description": "Đại Thành Môn là lớp cổng thứ hai trên trục thần đạo của Văn Miếu Trấn Biên, nằm phía sau khu vực hồ nước và dẫn trực tiếp vào khu vực thờ tự cốt lõi. Trong quy hoạch văn miếu cổ, đây là ngưỡng chuyển từ khu vực cảnh quan – biểu trưng học thuật sang không gian hành lễ thiêng liêng. Tên gọi 'Đại Thành' kế thừa truyền thống văn miếu xưa — hạng mục từng xuất hiện trong đợt đại trùng tu năm 1794.",
      "extended_description": "Việc bố trí nhiều lớp cổng liên tiếp (từ Văn Miếu Môn ở ngoài vào đến Đại Thành Môn ở bên trong) giúp không gian di tích có chiều sâu phân tầng rõ rệt. Mỗi lớp cổng đóng vai trò như một dấu ngắt nhịp điệu kiến trúc, giảm dần sự ồn ào bên ngoài trước khi khách tham quan tiếp cận Sân hành lễ, khu vực Khổng Tử và Nhà thờ chính.",
      "values": {
        "architectural": "Tạo lớp chuyển tiếp thứ hai trên trục đối xứng, phân tách ngoại viện và nội tự.",
        "historical": "Giữ lại danh xưng 'cửa Đại Thành' từng được ghi nhận từ lần trùng tu năm 1794."
      },
      "construction_and_restoration_context": "Phục dựng giai đoạn 1998–2002 theo bố cục truyền thống được chép trong sử liệu.",
      "what_to_observe": [
        "Quan sát vị trí cổng nằm giữa hai vùng không gian: vùng cảnh quan hồ nước phía trước và sân hành lễ phía sau.",
        "Kiểm tra bảng tên hoặc chữ Hán / chữ Quốc ngữ trên mặt cổng khi đến tham quan."
      ],
      "easily_overlooked_details": [
        "Chức năng phân lớp không gian giữa cổng ngoài (Văn Miếu Môn) và cổng trong (Đại Thành Môn)."
      ],
      "discovery_questions": [
        "Tại sao một quần thể văn miếu lại có hai lớp cổng lớn trên cùng một trục đường đi?"
      ],
      "look_closer": {
        "observe": "Sự thay đổi bầu không khí và độ mở của sân sau khi bước qua Đại Thành Môn.",
        "compare": "So sánh quy mô và vị trí của Đại Thành Môn với Văn Miếu Môn ở phía ngoài.",
        "find": "Trục nhìn thẳng từ giữa Đại Thành Môn vào gian chính giữa của Nhà thờ chính.",
        "think": "Cấu trúc cổng nối cổng giúp định hướng ánh nhìn và hành vi của người viếng thăm như thế nào?"
      },
      "verification_status": "corroborated",
      "field_verification_notes": "Cần chụp ảnh thực địa, xác minh số gian cửa, chất liệu cấu kiện và nội dung hoành phi trên cổng.",
      "source_ids": [
        "SRC-06",
        "SRC-10",
        "SRC-14"
      ]
    },
    {
      "id": "ARCH-06",
      "name": "Khu vực Tượng và Nhà bia Khổng Tử",
      "other_names": [
        "Nhà bia Khổng Tử",
        "Khu tượng Đức Khổng Tử"
      ],
      "relative_position_on_axis": "Nằm trong khu vực nội tự phía sau Đại Thành Môn, trước Sân hành lễ và Nhà thờ chính (theo các nguồn mô tả trục tham quan).",
      "role_in_complex": "Tưởng niệm Đức Khổng Tử — bậc tư tưởng và nhà giáo dục tiêu biểu của Nho học, đặt nền tảng ý niệm tôn sư trọng đạo.",
      "architectural_form": "Không gian nhà bia/bệ thờ ngoài trời hoặc mái che trang trọng trưng bày tượng/hình tượng phù điêu Khổng Tử cùng danh hiệu 'Vạn thế sư biểu'.",
      "structure_and_materials": "Tượng/phù điêu đá hoặc đồng và bia khắc; chi tiết kích thước, chất liệu thực tế và vị trí chính xác so với tấm bia 'Hiền tài là nguyên khí của quốc gia' cần khảo sát trực tiếp.",
      "roof_columns_doors_decor": "Hình tượng Khổng Tử gắn với danh hiệu 'Vạn thế sư biểu' (người thầy muôn đời).",
      "identifying_features": [
        "Khu vực tượng/bia tôn vinh Khổng Tử nằm riêng trước sân hành lễ và Nhà thờ chính"
      ],
      "core_description": "Khác với văn miếu thời phong kiến đặt bài vị Khổng Tử ở điện chính giữa, Văn Miếu Trấn Biên sau phục dựng bố trí không gian tôn vinh Khổng Tử thành một hạng mục trang trọng phía trước khu Nhà thờ chính. Sự sắp đặt này vừa ghi nhận cội nguồn Nho học của Văn Miếu Trấn Biên từ năm 1715 với danh hiệu 'Vạn thế sư biểu', vừa nhường vị trí trung tâm Nhà thờ chính cho Chủ tịch Hồ Chí Minh và các danh nhân văn hóa Việt Nam.",
      "extended_description": "Cách bố trí này phản ánh một lựa chọn văn hóa có chủ đích trong công cuộc phục dựng năm 1998–2002: tôn trọng lịch sử thiết chế văn miếu nguyên thủy nhưng bản địa hóa và dân tộc hóa trọng tâm thờ tự. Một số nguồn thứ cấp cũng nhắc đến tấm bia khắc câu nói nổi tiếng 'Hiền tài là nguyên khí của quốc gia' (vốn xuất phát từ văn bia tiến sĩ năm 1484 do Thân Nhân Trung soạn tại Văn Miếu Hà Nội) được đặt tại khu vực trước Nhà thờ chính; tuy nhiên vị trí chính xác và nội dung bia cụ thể cần khảo sát thực tế tại chỗ.",
      "values": {
        "historical": "Kết nối mạch lịch sử từ năm 1715 khi Văn Miếu được dựng để thờ Khổng Tử và hiền triết.",
        "cultural_symbolic": "Thể hiện tinh thần tôn sư trọng đạo qua danh hiệu 'Vạn thế sư biểu', đồng thời khẳng định vị trí trung tâm của văn hiến Việt trong điện chính."
      },
      "construction_and_restoration_context": "Hình thành trong đợt phục dựng 1998–2002.",
      "what_to_observe": [
        "Quan sát cách đặt khu vực Khổng Tử ở vị trí chuyển tiếp trước khi bước vào Nhà thờ chính.",
        "Tìm đọc dòng chữ và danh hiệu khắc tại khu vực này (đối chiếu thực địa)."
      ],
      "easily_overlooked_details": [
        "Khác biệt quan trọng giữa mô hình Văn Miếu Trấn Biên hôm nay và mô hình văn miếu phong kiến: Khổng Tử được tôn vinh tại khu vực riêng trước sân, còn gian chính Bái đường thờ Chủ tịch Hồ Chí Minh."
      ],
      "discovery_questions": [
        "Việc đặt khu tưởng niệm Khổng Tử tách riêng phía trước Nhà thờ chính thể hiện tư duy tiếp biến văn hóa như thế nào trong đợt phục dựng 1998–2002?"
      ],
      "look_closer": {
        "observe": "Vị trí tương đối của khu vực Khổng Tử so với Đại Thành Môn phía trước và Nhà thờ chính phía sau.",
        "compare": "So sánh đối tượng được tôn vinh tại đây (nhà tư tưởng khởi nguồn Nho học) với đối tượng thờ tự bên trong Nhà thờ chính.",
        "find": "Các văn bia đá nằm gần lối vào Sân hành lễ (kiểm chứng xem có bia 'Hiền tài là nguyên khí của quốc gia' hay không).",
        "think": "Truyền thống 'tôn sư trọng đạo' trong nhà trường ngày nay kế thừa những điểm nào từ tinh thần 'Vạn thế sư biểu'?"
      },
      "verification_status": "corroborated",
      "field_verification_notes": "Cần xác minh thực địa tên gọi chính xác trên biển chỉ dẫn ('Nhà bia Khổng Tử' hay 'Tượng Khổng Tử'), chất liệu tượng/phù điêu và vị trí chính xác của tấm bia 'Hiền tài là nguyên khí của quốc gia'.",
      "source_ids": [
        "SRC-06",
        "SRC-11",
        "SRC-18"
      ]
    },
    {
      "id": "ARCH-07",
      "name": "Nhà thờ chính (Bái đường)",
      "other_names": [
        "Bái đường",
        "Nhà Bái đường",
        "Điện thờ chính"
      ],
      "relative_position_on_axis": "Công trình trung tâm quy mô lớn nhất ở cuối trục thần đạo chính, sau Sân hành lễ.",
      "role_in_complex": "Không gian thờ tự tối cao và thiêng liêng nhất trong toàn bộ Văn Miếu Trấn Biên.",
      "architectural_form": "Kiến trúc nhà cổ truyền thống kiểu ba gian hai chái (tương đương 5 gian không gian), bố trí trang nghiêm trên nền cao.",
      "structure_and_materials": "Hệ cột gỗ vững chắc, nội thất sơn son thếp vàng, nền lát gạch tàu, mái cong lợp ngói lưu ly xanh ngọc.",
      "roof_columns_doors_decor": "Cột gỗ treo câu đối trang trọng; gian giữa đặt bàn thờ Chủ tịch Hồ Chí Minh, phía sau có biểu tượng Trống đồng và Quốc Tổ Hùng Vương, đồng thời lưu giữ 18 kg đất và 18 lít nước lấy từ Đền Hùng (Phú Thọ) tượng trưng 18 đời Vua Hùng. Gian bên trái (từ ngoài nhìn vào) thờ các danh nhân văn hóa tiêu biểu của cả nước (Chu Văn An, Nguyễn Trãi, Nguyễn Bỉnh Khiêm, Lê Quý Đôn, Nguyễn Du...); gian bên phải thờ các danh nhân văn hóa, lịch sử gắn với Nam Bộ và Đồng Nai (Võ Trường Toản, Đặng Đức Thuật, Trịnh Hoài Đức, Ngô Nhân Tịnh, Lê Quang Định, Bùi Hữu Nghĩa, Nguyễn Đình Chiểu, Nguyễn Thông...).",
      "identifying_features": [
        "Tòa nhà lớn nhất ở cuối trục chính với mái ngói lưu ly xanh ngọc nổi bật",
        "Kiến trúc ba gian hai chái sơn son thếp vàng, nền gạch tàu",
        "Gian giữa thờ Chủ tịch Hồ Chí Minh gắn biểu tượng Trống đồng và 18 kg đất, 18 lít nước Đền Hùng"
      ],
      "core_description": "Nhà thờ chính (còn gọi là Bái đường) là công trình trung tâm và đồ sộ nhất của Văn Miếu Trấn Biên. Tòa nhà dựng theo lối kiến trúc truyền thống ba gian hai chái với hệ mái cong lợp ngói lưu ly xanh ngọc, nền lát gạch tàu và nội thất sơn son thếp vàng trang trọng. Gian chính giữa thờ Chủ tịch Hồ Chí Minh trước biểu tượng Trống đồng và Quốc Tổ Hùng Vương, đồng thời trân trọng lưu giữ 18 kg đất và 18 lít nước thỉnh từ Đền Hùng. Hai gian tả – hữu tôn vinh song hành các bậc danh nhân văn hóa dân tộc và hiền tài phương Nam.",
      "extended_description": "Cách sắp đặt thờ tự tại Nhà thờ chính là điểm đặc sắc nhất khiến Văn Miếu Trấn Biên khác biệt với mọi văn miếu cổ khác tại Việt Nam. Bên cạnh Chủ tịch Hồ Chí Minh và dấu ấn cội nguồn Hùng Vương ở trục trung tâm (18 kg đất và 18 lít nước tượng trưng 18 đời Vua Hùng — riêng thời điểm rước hiện vật này về di tích chưa được các tài liệu hiện có ghi rõ năm cụ thể), hai ban thờ hai bên tạo nên bức tranh liền mạch của đạo học Việt từ Bắc vào Nam: từ Chu Văn An, Nguyễn Trãi, Nguyễn Bỉnh Khiêm, Lê Quý Đôn, Nguyễn Du ở gian tả đến Võ Trường Toản, nhóm 'Gia Định tam gia' (Trịnh Hoài Đức, Lê Quang Định, Ngô Nhân Tịnh), Đặng Đức Thuật, Bùi Hữu Nghĩa, Nguyễn Đình Chiểu, Nguyễn Thông ở gian hữu.",
      "values": {
        "architectural": "Điểm tụ thị giác cao nhất của trục thần đạo, thể hiện trọn vẹn nghệ thuật mộc truyền thống và sơn son thếp vàng.",
        "historical": "Kết nối biểu tượng Quốc Tổ Hùng Vương, Chủ tịch Hồ Chí Minh và các thế hệ trí thức – sĩ phu Việt Nam.",
        "cultural_symbolic": "Biểu thị tinh thần đại đoàn kết Bắc – Trung – Nam trong truyền thống trọng dụng hiền tài."
      },
      "construction_and_restoration_context": "Khởi công phục dựng 1998, khánh thành năm 2002.",
      "what_to_observe": [
        "Quan sát kết cấu ba gian hai chái (5 khoảng không gian) và nền gạch tàu truyền thống.",
        "Quan sát từ vị trí được phép phía trước gian giữa để nhận diện bàn thờ Bác Hồ và phù điêu Trống đồng phía sau.",
        "Đọc tên các vị danh nhân ở gian bên trái và gian bên phải để thấy sự phân chia theo chiều dài lịch sử cả nước và vùng đất Nam Bộ."
      ],
      "easily_overlooked_details": [
        "Hiện vật 18 kg đất và 18 lít nước từ Đền Hùng trưng bày tại gian giữa tượng trưng cho 18 đời Vua Hùng (cần phân biệt với sự kiện tương tự tại Đền thờ Vua Hùng Cần Thơ năm 2021).",
        "Thời điểm chính xác thỉnh 18 kg đất và 18 lít nước về Văn Miếu Trấn Biên chưa có tư liệu công bố rõ năm."
      ],
      "discovery_questions": [
        "Việc thờ chung các danh nhân miền Bắc – miền Trung ở gian tả và danh nhân Nam Bộ ở gian hữu gửi gắm thông điệp gì?",
        "Con số 18 kg đất và 18 lít nước từ Đền Hùng mang ý nghĩa biểu tượng nào?"
      ],
      "look_closer": {
        "observe": "Hệ thống cột gỗ sơn son thếp vàng, câu đối treo cột và bố cục ba gian thờ tự (quan sát từ khu vực hành lễ cho phép, không bước vào khu vực cấm).",
        "compare": "So sánh danh sách các nhân vật tôn vinh ở gian bên trái (toàn quốc) với gian bên phải (Nam Bộ – Đồng Nai).",
        "find": "Hình ảnh biểu tượng Trống đồng ở phía sau gian thờ trung tâm.",
        "think": "Vì sao sau khi phục dựng năm 2002, Văn Miếu Trấn Biên không chỉ thờ các nhà Nho mà đặt Chủ tịch Hồ Chí Minh và cội nguồn Hùng Vương ở vị trí trung tâm?"
      },
      "verification_status": "corroborated",
      "field_verification_notes": "Cần kiểm chứng trực tiếp tại chỗ danh sách đầy đủ toàn bộ bài vị/danh nhân ở hai gian tả – hữu và năm rước 18 kg đất, 18 lít nước Đền Hùng (năm rước hiện đang ở trạng thái unverified).",
      "source_ids": [
        "SRC-06",
        "SRC-08",
        "SRC-11",
        "SRC-13",
        "SRC-18"
      ]
    },
    {
      "id": "ARCH-08",
      "name": "Hệ thống Tả vu – Hữu vu (Nhà truyền thống, Nhà Đề danh, Thư khố, Văn vật khố)",
      "other_names": [
        "Tả vu - Hữu vu",
        "Nhà truyền thống",
        "Thư khố - Văn vật khố",
        "Nhà Đề danh"
      ],
      "relative_position_on_axis": "Hai dãy nhà phụ trợ bố trí đối xứng bên trái và bên phải khu vực Sân hành lễ / Nhà thờ chính.",
      "role_in_complex": "Không gian lưu trữ tư liệu, trưng bày hiện vật văn hóa – làng nghề và ghi danh hiền tài phục vụ nghiên cứu, giáo dục.",
      "architectural_form": "Hai dãy nhà ngang đối xứng hai bên trục chính, mái ngói lưu ly xanh ngọc đồng bộ với Nhà thờ chính.",
      "structure_and_materials": "Kiến trúc nhà truyền thống phục vụ trưng bày; nội thất bên trong bố trí tủ trưng bày tư liệu, sách báo và hiện vật thủ công mỹ nghệ.",
      "roof_columns_doors_decor": "Mái ngói xanh ngọc, không gian kín bảo quản tài liệu và hiện vật.",
      "identifying_features": [
        "Hai dãy nhà đối xứng hai bên sân hành lễ",
        "Phân khu chức năng gồm Nhà Đề danh – Nhà truyền thống, Thư khố và Văn vật khố"
      ],
      "core_description": "Nằm đối xứng hai bên sân hành lễ là dãy Tả vu và Hữu vu, đóng vai trò 'bảo tàng thu nhỏ' bên trong Văn Miếu Trấn Biên. Tại đây tích hợp các không gian chuyên đề gồm Nhà Đề danh – Nhà truyền thống (tôn vinh tên tuổi các danh nhân và truyền thống lịch sử Đồng Nai), Thư khố (lưu trữ sách báo, thư tịch nghiên cứu về văn hóa – lịch sử vùng đất) và Văn vật khố (trưng bày sản phẩm làng nghề truyền thống Biên Hòa – Đồng Nai như gốm, mộc, đồng, đá).",
      "extended_description": "Nếu Nhà thờ chính mang tính nghi lễ và tưởng niệm, thì Tả vu – Hữu vu đảm nhận vai trò tri thức và giáo dục trực quan. Việc đưa sản phẩm làng nghề địa phương (gốm, mộc, đồng, đá) vào Văn vật khố bên cạnh thư tịch cổ tại Thư khố cho thấy quan niệm rộng mở về 'văn hiến': văn hóa Trấn Biên không chỉ nằm trên trang sách khoa bảng mà còn kết tinh trong bàn tay sáng tạo của nghệ nhân lao động.",
      "values": {
        "architectural": "Hoàn thiện cấu trúc cân bằng chữ môn/sân bao quanh Nhà thờ chính theo điển chế văn miếu.",
        "educational": "Cung cấp tư liệu đọc, triển lãm và hiện vật làng nghề phục vụ học sinh nghiên cứu lịch sử địa phương.",
        "cultural": "Kết nối truyền thống khoa bảng với di sản nghề thủ công Biên Hòa – Đồng Nai."
      },
      "construction_and_restoration_context": "Xây dựng trong tổng thể phục dựng 1998–2002.",
      "what_to_observe": [
        "Quan sát tính đối xứng của hai dãy nhà hai bên sân trước Nhà thờ chính.",
        "Tìm hiểu các nhóm hiện vật nghề thủ công (gốm, mộc, đồng, đá) và đầu sách nghiên cứu về Đồng Nai nếu khu trưng bày đang mở cửa."
      ],
      "easily_overlooked_details": [
        "Nhiều du khách chỉ đi thẳng vào Nhà thờ chính mà bỏ qua các dãy Tả vu – Hữu vu hai bên."
      ],
      "discovery_questions": [
        "Vì sao trong Văn vật khố của một văn miếu lại trưng bày các sản phẩm nghề gốm, mộc, đồng, đá của Biên Hòa – Đồng Nai?"
      ],
      "look_closer": {
        "observe": "Mặt đứng đối xứng của hai dãy nhà hai bên sân hành lễ và bảng tên từng phòng chuyên đề.",
        "compare": "So sánh chức năng tưởng niệm của Nhà thờ chính với chức năng trưng bày – lưu trữ tư liệu của Tả vu, Hữu vu.",
        "find": "Thông tin giờ mở cửa thực tế của Thư khố và Nhà truyền thống tại chỗ.",
        "think": "Theo em, giữa sách sử và hiện vật thủ công mỹ nghệ, cách nào giúp em hình dung đời sống người Trấn Biên xưa rõ nét hơn?"
      },
      "verification_status": "corroborated",
      "field_verification_notes": "Cần kiểm chứng trực tiếp phân bố cụ thể bên nào là Thư khố / Văn vật khố / Nhà truyền thống và tình trạng mở cửa tham quan tự do hiện nay dưới sự quản lý của Bảo tàng Đồng Nai.",
      "source_ids": [
        "SRC-06",
        "SRC-11",
        "SRC-15"
      ]
    },
    {
      "id": "ARCH-09",
      "name": "Vườn tượng danh nhân văn hóa Trấn Biên",
      "other_names": [
        "Vườn tượng danh nhân"
      ],
      "relative_position_on_axis": "Khu vực mở rộng trong khuôn viên Văn Miếu Trấn Biên (diện tích khu vườn khoảng 2–3 ha).",
      "role_in_complex": "Không gian điêu khắc ngoài trời giúp người tham quan nhận diện trực quan chân dung các bậc danh nhân lịch sử và văn hóa dân tộc.",
      "architectural_form": "Quần thể công viên – vườn tượng ngoài trời quy hoạch mở với bệ tượng trung tâm và 12 tượng danh nhân bố trí xung quanh.",
      "structure_and_materials": "Toàn bộ 13 bức tượng được điêu khắc từ đá xanh nguyên khối đặc trưng của vùng Bửu Long (Đồng Nai).",
      "roof_columns_doors_decor": "Trung tâm là tượng Vua Lý Thái Tổ (974–1028) cao trên 7,5 m (tính cả bệ), tay cầm cuốn Chiếu dời đô; xung quanh là tượng 12 vị danh nhân: Chu Văn An, Nguyễn Trãi, Nguyễn Bỉnh Khiêm, Lê Quý Đôn, Nguyễn Du, Võ Trường Toản, Đặng Đức Thuật, Trịnh Hoài Đức, Ngô Nhân Tịnh (Ngô Nhơn Tịnh), Lê Quang Định, Bùi Hữu Nghĩa và Nguyễn Đình Chiểu.",
      "identifying_features": [
        "Tượng Vua Lý Thái Tổ cao trên 7,5 m bằng đá xanh Bửu Long làm trung tâm",
        "12 bức tượng danh nhân văn hóa bằng đá xanh nguyên khối bố trí thành không gian tham quan ngoài trời"
      ],
      "core_description": "Khánh thành ngày 22/09/2015 sau quá trình thi công từ tháng 04/2014, Vườn tượng danh nhân văn hóa là hạng mục mở rộng giàu tính trực quan của Văn Miếu Trấn Biên. Công trình quy tụ 13 bức tượng điêu khắc từ đá xanh nguyên khối Bửu Long, gồm tượng Vua Lý Thái Tổ cao hơn 7,5 m tay cầm Chiếu dời đô ở vị trí trung tâm cùng 12 danh nhân đang được thờ tại Nhà thờ chính. Đặc biệt, kinh phí xây dựng có sự đóng góp từ phong trào 'Kế hoạch nhỏ' của học sinh, thiếu nhi Đồng Nai.",
      "extended_description": "Việc đưa 13 bức tượng đá xanh ra không gian công viên mở giúp xóa bỏ khoảng cách vốn có của gian thờ cổ truyền. Học sinh có thể đi vòng quanh từng pho tượng, đọc tiểu sử gắn trên bệ (nếu có tại chỗ), đối chiếu nhân vật mình vừa gặp trong Nhà thờ chính và nhận ra mối liên hệ trực tiếp với nghề khai thác, chạm khắc đá Bửu Long ngay tại địa phương. Sự hiện diện của tượng Vua Lý Thái Tổ gắn với sự kiện dời đô năm 1010 cũng nhấn mạnh mạch nối lịch sử từ kinh đô Thăng Long nghìn năm văn hiến tới vùng đất Trấn Biên phương Nam.",
      "values": {
        "architectural": "Kết hợp nghệ thuật điêu khắc đá địa phương với quy hoạch cảnh quan cây xanh mở.",
        "historical": "Khái quát liên kết văn hiến từ thời Lý Thái Tổ (1010) đến các danh sĩ Nam Bộ thế kỷ XVIII–XIX.",
        "educational": "Công cụ học tập lịch sử trực quan gắn liền với đóng góp thực tế của thiếu nhi Đồng Nai qua phong trào Kế hoạch nhỏ."
      },
      "construction_and_restoration_context": "Khởi công tháng 04/2014, khánh thành ngày 22/09/2015 bằng nguồn vốn xã hội hóa và đóng góp của học sinh, nhân dân.",
      "what_to_observe": [
        "Quan sát chất liệu và vân đá xanh Bửu Long trên bề mặt tượng (chỉ quan sát bằng mắt, không chạm tay hay leo lên bệ tượng).",
        "Nhận diện pho tượng trung tâm Vua Lý Thái Tổ cầm cuốn Chiếu dời đô.",
        "Đếm và đối chiếu tên 12 danh nhân trong vườn tượng với danh nhân được thờ tại Nhà thờ chính."
      ],
      "easily_overlooked_details": [
        "Nguồn kinh phí công trình có sự góp sức từ phong trào 'Kế hoạch nhỏ' của học sinh trong tỉnh.",
        "Một số tài liệu chép tên 'Ngô Nhơn Tịnh' (phát âm Nam Bộ của Ngô Nhân Tịnh)."
      ],
      "discovery_questions": [
        "Vì sao Vườn tượng đặt Vua Lý Thái Tổ cầm Chiếu dời đô làm tượng trung tâm bên cạnh 12 nhà giáo, nhà văn hóa và sĩ phu?",
        "Việc dùng đá xanh Bửu Long tại chỗ để tạc tượng mang lại ý nghĩa gì về mặt văn hóa và kỹ thuật?"
      ],
      "look_closer": {
        "observe": "Chi tiết cuộn Chiếu dời đô trên tay tượng Vua Lý Thái Tổ và sắc độ tự nhiên của đá xanh Bửu Long.",
        "compare": "So sánh phục trang, tư thế tạo hình của các danh nhân thời Trần – Lê (như Chu Văn An, Nguyễn Trãi) với các sĩ phu Nam Bộ thế kỷ XVIII–XIX (như Võ Trường Toản, Nguyễn Đình Chiểu).",
        "find": "Tên và giai đoạn lịch sử của ít nhất 3 danh nhân Nam Bộ thuộc nhóm 'Gia Định tam gia' trong vườn tượng.",
        "think": "Khi biết chính các bạn học sinh Đồng Nai từng góp 'Kế hoạch nhỏ' cho công trình này, em cảm thấy trách nhiệm gìn giữ di sản có gì khác?"
      },
      "verification_status": "verified",
      "field_verification_notes": "Cần kiểm chứng vị trí lối đi nối từ khu Nhà thờ chính sang Vườn tượng danh nhân và nội dung bảng tiểu sử gắn dưới từng bệ tượng.",
      "source_ids": [
        "SRC-08",
        "SRC-16",
        "SRC-17"
      ]
    }
  ],
  "visitor_journey": {
    "journey_id": "JRN-VMTB-01",
    "title": "Hành trình tự khám phá Văn Miếu Trấn Biên theo trục thần đạo",
    "target_duration_note": "Chưa có đo đạc thời gian đi bộ thực tế; mỗi điểm dừng ước tính khoảng 5–15 phút quan sát và đọc nội dung tùy theo nhu cầu học tập.",
    "verification_status": "field_verification_required",
    "disclaimer": "Tuyến tham quan dưới đây được thiết kế ở mức cấu trúc nội dung dựa trên trình tự các công trình dọc trục thần đạo đã được nhiều nguồn độc lập ghi nhận. Hiện chưa có sơ đồ mặt bằng đo mét, tọa độ GPS nội khu hay khảo sát độ dốc tiếp cận thực tế; không tự khẳng định khoảng cách mét hoặc thời gian di chuyển giữa các điểm.",
    "stops": [
      {
        "stop_id": "STOP-01",
        "order": 1,
        "stage": "Khởi đầu",
        "name": "Cổng vào Văn Miếu Môn",
        "related_architecture_id": "ARCH-01",
        "exploration_goal": "Định vị bối cảnh lịch sử – hành chính của di tích và chuẩn bị tâm thế tham quan trang nghiêm.",
        "intro_content": "Chào mừng bạn đến với Văn Miếu Trấn Biên tại phường Trấn Biên, thành phố Đồng Nai. Hãy dừng lại trước Văn Miếu Môn để hình dung nơi đây cách đây hơn 300 năm — năm 1715 — đã từng là văn miếu đầu tiên trên vùng đất Đàng Trong.",
        "observation_guide": "Ngước nhìn hệ mái cong lợp ngói lưu ly màu xanh ngọc và quan sát ba lối đi của cổng tam quan trước khi bước vào sân trong.",
        "details_to_notice": [
          "Sự chuyển đổi địa danh từ thôn Tân Lại (1715) -> phường Bửu Long (trước 01/07/2025) -> phường Trấn Biên, thành phố Đồng Nai (từ 30/04/2026).",
          "Màu ngói gốm tráng men xanh ngọc xuyên suốt tổng thể."
        ],
        "discovery_questions": [
          "Điểm khác biệt lớn nhất khi bước qua một cổng tam quan di tích so với cổng công viên thông thường là gì?"
        ],
        "estimated_duration_note": "Ước tính 5–7 phút đọc giới thiệu và quan sát mặt tiền.",
        "next_stop_id": "STOP-02",
        "practical_notes": "Chỉnh đốn trang phục lịch sự, giữ âm lượng nói chuyện vừa phải và chú ý an toàn giao thông khu vực trước cổng.",
        "look_closer": {
          "observe": "Hệ mái cong và lớp ngói ống tráng men xanh ngọc trên phần thượng tầng của cổng.",
          "compare": "So sánh độ rộng và chiều cao của cửa giữa với hai cửa phụ hai bên.",
          "find": "Vị trí điểm nhìn thẳng hàng từ ngưỡng cổng hướng về công trình kế tiếp trên trục chính.",
          "think": "Vì sao không gian di tích lại dùng cổng ba lối làm ngưỡng chuyển tiếp từ đời thường vào khu học thuật?"
        },
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-04",
          "SRC-05",
          "SRC-06",
          "SRC-08"
        ]
      },
      {
        "stop_id": "STOP-02",
        "order": 2,
        "stage": "Khám phá lịch sử",
        "name": "Nhà bia truyền thống Trấn Biên – Đồng Nai",
        "related_architecture_id": "ARCH-02",
        "exploration_goal": "Đọc hiểu câu chuyện 300 năm hình thành, biến cố năm 1861 và ý nghĩa phục dựng năm 1998–2002 qua văn bia.",
        "intro_content": "Ngay sau cổng chính là Nhà bia truyền thống — nơi khắc bài văn bia 'Trấn Biên – Đồng Nai rạng rỡ ngàn năm văn hiến' do Giáo sư Vũ Khiêu soạn năm 2002. Tám đoạn phú trên bia tóm lược cả hành trình lịch sử từ buổi mở cõi đến hiện đại.",
        "observation_guide": "Đi quanh nhà bia bốn mặt thoáng để quan sát mặt chữ khắc trên đá và cách thiết kế mái che đón ánh sáng tự nhiên.",
        "details_to_notice": [
          "Văn bia viết theo thể phú gồm 8 phần, mỗi phần 10 câu.",
          "Đọc các mốc 1715 (khởi dựng), 1861 (bị phá hủy), 1998–2002 (phục dựng)."
        ],
        "discovery_questions": [
          "Nếu chỉ có 3 câu để tóm tắt lịch sử Văn Miếu Trấn Biên cho một người bạn, bạn sẽ chọn những mốc nào trên bia?"
        ],
        "estimated_duration_note": "Ước tính 8–10 phút quan sát và đọc trích đoạn văn bia.",
        "next_stop_id": "STOP-03",
        "practical_notes": "Không chạm tay vào bề mặt đá khắc chữ để tránh mài mòn theo thời gian.",
        "look_closer": {
          "observe": "Mặt bia đá và phần bệ nâng đỡ bên dưới trong không gian nhà che thông thoáng.",
          "compare": "So sánh cách trình bày lịch sử trên bia đá năm 2002 với một bài viết lịch sử trên điện thoại.",
          "find": "Tựa đề bài văn bia và tên tác giả biên soạn.",
          "think": "Việc chọn thể phú 8 phần khắc lên đá nhằm tạo cảm xúc gì cho người đọc tại thực địa?"
        },
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-08",
          "SRC-11",
          "SRC-15"
        ]
      },
      {
        "stop_id": "STOP-03",
        "order": 3,
        "stage": "Khám phá kiến trúc",
        "name": "Khuê Văn Các và Hồ Tịnh Quang / Thiên Quang Tỉnh",
        "related_architecture_id": "ARCH-03",
        "exploration_goal": "Giải mã kiến trúc biểu tượng học thuật và triết lý 'Trời tròn – Đất vuông' qua cặp công trình lầu gác và mặt hồ.",
        "intro_content": "Tiến sâu hơn trên trục chính, bạn sẽ gặp Khuê Văn Các với hai tầng thanh thoát và hồ nước vuông kế cận. Sự kết hợp giữa lầu gác cửa sổ tròn sao Khuê và mặt nước tĩnh lặng gợi nhắc mô hình Văn Miếu – Quốc Tử Giám Hà Nội trong diện mạo ngói xanh ngọc phương Nam.",
        "observation_guide": "Hãy đứng lùi lại vài bước để quan sát toàn bộ lầu gác Khuê Văn Các, sau đó di chuyển ra cạnh bờ kè hồ nước để nhìn bóng công trình phản chiếu trên mặt nước.",
        "details_to_notice": [
          "Ô cửa sổ tròn ở tầng hai của Khuê Văn Các với các con tiện gỗ tỏa ra như tia sáng sao Khuê.",
          "Độ vuông vức của thành hồ và lớp ngói lưu ly xanh ngọc."
        ],
        "discovery_questions": [
          "Ngoài ý nghĩa biểu tượng phong thủy, mặt hồ lớn giữa sân đóng vai trò thực tế nào đối với khí hậu Đồng Nai?"
        ],
        "estimated_duration_note": "Ước tính 8–10 phút quan sát kiến trúc và cảnh quan mặt nước.",
        "next_stop_id": "STOP-04",
        "practical_notes": "Không leo trèo lên thành kè hồ hoặc lan can gỗ; chú ý trẻ nhỏ khi đứng sát mép nước.",
        "look_closer": {
          "observe": "Các ô cửa sổ tròn ở tầng hai của Khuê Văn Các và hệ mái cong bên trên.",
          "compare": "So sánh hình khối thẳng đứng của Khuê Văn Các với mặt phẳng nằm ngang rộng mở của hồ nước.",
          "find": "Biển tên khu vực hồ tại di tích để kiểm chứng cách gọi Hồ Tịnh Quang hay Thiên Quang Tỉnh.",
          "think": "Vì sao hình tượng 'ngôi sao sáng' (sao Khuê) và 'giếng soi ánh sáng' (Thiên Quang) lại được đặt cạnh nhau?"
        },
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-06",
          "SRC-11",
          "SRC-18",
          "SRC-19"
        ]
      },
      {
        "stop_id": "STOP-04",
        "order": 4,
        "stage": "Khám phá kiến trúc",
        "name": "Đại Thành Môn và Khu vực Khổng Tử",
        "related_architecture_id": "ARCH-05",
        "exploration_goal": "Hiểu sự phân tầng không gian từ ngoại viện vào nội tự và sự chuyển tiếp văn hóa trong cách thờ tự.",
        "intro_content": "Bước qua Đại Thành Môn là vào khu vực nội tự — nơi giữ vai trò hành lễ trang trọng nhất. Phía trước sân hành lễ có khu vực tưởng niệm Đức Khổng Tử ('Vạn thế sư biểu'), ghi nhớ cội nguồn Nho học ban đầu từ năm 1715.",
        "observation_guide": "Chú ý cảm giác thay đổi không gian ngay khi đi qua lớp cổng Đại Thành và quan sát bố cục mở của sân hành lễ phía trước Nhà thờ chính.",
        "details_to_notice": [
          "Tên gọi Đại Thành Môn kế thừa danh xưng từng có trong đợt trùng tu năm 1794.",
          "Vị trí khu vực Khổng Tử đặt trước sân hành lễ thay vì ở chính điện."
        ],
        "discovery_questions": [
          "Tại sao khoảng sân hành lễ lại được thiết kế rộng rãi ngay trước Nhà thờ chính?"
        ],
        "estimated_duration_note": "Ước tính 5–8 phút quan sát và liên hệ kiến trúc.",
        "next_stop_id": "STOP-05",
        "practical_notes": "Giữ im lặng nếu đang có nghi lễ dâng hương tại sân hành lễ.",
        "look_closer": {
          "observe": "Trục thẳng hàng từ giữa Đại Thành Môn xuyên qua khu vực Khổng Tử hướng vào gian chính của Nhà thờ chính.",
          "compare": "So sánh cảm giác không gian trước và sau khi bước qua Đại Thành Môn.",
          "find": "Các văn bia hoặc bảng chú thích quanh lối vào sân hành lễ.",
          "think": "Cấu trúc nhiều lớp cổng nối tiếp nhau rèn luyện thái độ gì cho người bước vào không gian di sản?"
        },
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-06",
          "SRC-10",
          "SRC-14"
        ]
      },
      {
        "stop_id": "STOP-05",
        "order": 5,
        "stage": "Khám phá giá trị văn hóa",
        "name": "Nhà thờ chính (Bái đường) và Tả vu – Hữu vu",
        "related_architecture_id": "ARCH-07",
        "exploration_goal": "Tìm hiểu hệ thống thờ tự đa tầng (Bác Hồ, Hùng Vương, danh nhân cả nước và Nam Bộ) cùng vai trò lưu giữ thư tịch – làng nghề ở Tả vu, Hữu vu.",
        "intro_content": "Đây là trái tim của Văn Miếu Trấn Biên. Tòa Nhà thờ chính ba gian hai chái sơn son thếp vàng thờ Chủ tịch Hồ Chí Minh ở gian giữa cùng biểu tượng Trống đồng và 18 kg đất, 18 lít nước Đền Hùng; hai bên là ban thờ các danh nhân văn hóa cả nước và vùng đất Nam Bộ. Đối xứng hai bên sân là dãy Tả vu – Hữu vu với Nhà truyền thống, Thư khố và Văn vật khố.",
        "observation_guide": "Quan sát từ vị trí cho phép phía trước Bái đường, sau đó ghé tham quan hai dãy Tả vu – Hữu vu bên cạnh nếu đang mở cửa.",
        "details_to_notice": [
          "Gian giữa: Bàn thờ Chủ tịch Hồ Chí Minh, phù điêu Trống đồng, hiện vật 18 kg đất và 18 lít nước Đền Hùng.",
          "Gian tả – hữu: Danh nhân toàn quốc (Chu Văn An, Nguyễn Trãi, Nguyễn Bỉnh Khiêm, Lê Quý Đôn, Nguyễn Du...) và danh nhân Nam Bộ (Võ Trường Toản, Trịnh Hoài Đức, Ngô Nhân Tịnh, Lê Quang Định, Đặng Đức Thuật, Bùi Hữu Nghĩa, Nguyễn Đình Chiểu, Nguyễn Thông...).",
          "Tả vu – Hữu vu: Thư khố và Văn vật khố trưng bày sản phẩm làng nghề Đồng Nai."
        ],
        "discovery_questions": [
          "Sự kết hợp giữa bàn thờ Bác Hồ, linh khí Đền Hùng và danh nhân Bắc – Nam trong cùng một mái nhà nói lên điều gì về bản sắc Văn Miếu Trấn Biên?"
        ],
        "estimated_duration_note": "Ước tính 12–15 phút quan sát và tìm hiểu tiểu sử danh nhân.",
        "next_stop_id": "STOP-06",
        "practical_notes": "Tuân thủ tuyệt đối quy định khu vực thờ tự: trang phục chỉnh tề, không chụp ảnh hoặc quay phim nếu có biển hạn chế, không làm phiền người đang dâng hương.",
        "look_closer": {
          "observe": "Hệ kết cấu ba gian hai chái, nền gạch tàu và nghệ thuật sơn son thếp vàng trong Bái đường.",
          "compare": "So sánh sự khác nhau về công năng giữa Nhà thờ chính (thờ tự – nghi lễ) và Tả vu – Hữu vu (trưng bày tư liệu, làng nghề).",
          "find": "Biểu tượng Trống đồng ở gian giữa và tên một danh nhân Nam Bộ bạn từng học trong môn Ngữ văn hoặc Lịch sử.",
          "think": "Việc đưa gốm, mộc, đồng, đá vào Văn vật khố cạnh sách sử mở rộng khái niệm 'hiền tài' theo hướng nào?"
        },
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-06",
          "SRC-08",
          "SRC-11",
          "SRC-18"
        ]
      },
      {
        "stop_id": "STOP-06",
        "order": 6,
        "stage": "Kết thúc hành trình",
        "name": "Vườn tượng danh nhân văn hóa Trấn Biên",
        "related_architecture_id": "ARCH-09",
        "exploration_goal": "Tổng kết hành trình qua 13 tượng đá xanh Bửu Long và kết nối trách nhiệm gìn giữ di sản của thế hệ học sinh.",
        "intro_content": "Khép lại chuyến tham quan tại Vườn tượng danh nhân khánh thành năm 2015. Giữa không gian cây xanh thoáng đãng, tượng Vua Lý Thái Tổ cao hơn 7,5 m đứng ở trung tâm bên cạnh 12 bức tượng danh nhân được tạc bằng đá xanh Bửu Long — công trình có sự góp sức từ phong trào Kế hoạch nhỏ của học sinh Đồng Nai.",
        "observation_guide": "Đi dạo quanh 13 pho tượng theo lối đi quy định, đối chiếu những gương mặt danh nhân vừa tìm hiểu ở Bái đường và kết thúc bằng câu hỏi tổng kết quiz.",
        "details_to_notice": [
          "Tượng Vua Lý Thái Tổ tay cầm Chiếu dời đô cao trên 7,5 m.",
          "Chất liệu đá xanh nguyên khối đặc trưng của vùng Bửu Long."
        ],
        "discovery_questions": [
          "Trong số 13 nhân vật tại vườn tượng, nhân vật nào truyền cảm hứng học tập mạnh nhất đối với em và vì sao?"
        ],
        "estimated_duration_note": "Ước tính 10–15 phút tham quan ngoài trời và hoàn thành phần quiz trải nghiệm.",
        "next_stop_id": null,
        "practical_notes": "Không chạm, vẽ bậy hoặc leo lên bệ tượng; giữ gìn vệ sinh chung và bỏ rác đúng nơi quy định.",
        "look_closer": {
          "observe": "Đường nét chạm khắc trên đá xanh Bửu Long và cuộn Chiếu dời đô trên tay Vua Lý Thái Tổ.",
          "compare": "So sánh cách biểu đạt nhân vật qua bài vị/bàn thờ trong Bái đường với tượng điêu khắc ngoài trời.",
          "find": "Ít nhất 3 bức tượng thuộc nhóm 'Gia Định tam gia' (Trịnh Hoài Đức, Lê Quang Định, Ngô Nhân Tịnh).",
          "think": "Từ đóng góp 'Kế hoạch nhỏ' của thiếu nhi cho vườn tượng năm 2015 đến dự án Di sản số hôm nay, mỗi thế hệ học sinh đang kể tiếp câu chuyện văn hóa bằng cách nào?"
        },
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-08",
          "SRC-16",
          "SRC-17"
        ]
      }
    ]
  },
  "audio_guides": {
    "overview_scripts": {
      "short_30_45s": {
        "duration_estimate_seconds": "35-45",
        "word_count": 122,
        "transcript": "Chào mừng bạn đến với Văn Miếu Trấn Biên, tại phường Trấn Biên, thành phố Đồng Nai. Được chúa Nguyễn Phúc Chu cho khởi dựng năm 1715, đây là văn miếu đầu tiên trên vùng đất Đàng Trong, đánh dấu bước chuyển từ khai mở hành chính sang xây dựng nền học vấn phương Nam. Sau khi bị phá hủy năm 1861, công trình đã được phục dựng trên nền đất cũ từ năm 1998 đến 2002. Bước qua Văn Miếu Môn, dưới những mái ngói lưu ly xanh ngọc, bạn sẽ lần lượt gặp Nhà bia, Khuê Văn Các, Bái đường thờ Chủ tịch Hồ Chí Minh cùng các bậc hiền tài, và Vườn tượng danh nhân đá xanh Bửu Long.",
        "pause_cues": "Ngắt 0,5 giây sau 'thành phố Đồng Nai' và sau mỗi dấu mốc năm 1715, 1861, 2002; đọc chậm rõ ở chuỗi tên công trình cuối đoạn.",
        "verification_status": "verified",
        "source_ids": [
          "SRC-04",
          "SRC-05",
          "SRC-06",
          "SRC-16"
        ]
      },
      "medium_60_90s": {
        "duration_estimate_seconds": "75-90",
        "word_count": 229,
        "transcript": "Đứng giữa không gian rợp bóng cây bên bờ sông Đồng Nai hôm nay, ít ai nghĩ rằng ngôi văn miếu trang nghiêm trước mắt từng trải qua hơn một thế kỷ vắng bóng. Năm 1715, chỉ mười bảy năm sau cuộc kinh lược của Nguyễn Hữu Cảnh, chúa Nguyễn Phúc Chu đã giao Trấn thủ Nguyễn Phan Long và Ký lục Phạm Khánh Đức dựng Văn Miếu Trấn Biên tại thôn Tân Lại, huyện Phước Chánh. Công trình ra đời trước cả văn miếu ở Gia Định, Vĩnh Long hay kinh đô Huế, trở thành ngọn nguồn đạo học của cả xứ Đàng Trong. Sau hai lần đại trùng tu dưới thời chúa Nguyễn Ánh năm 1794 và vua Tự Đức năm 1852, di tích bị thực dân Pháp phá hủy hoàn toàn năm 1861. Nhờ ghi chép trong Gia Định thành thông chí và Đại Nam nhất thống chí, từ cuối năm 1998 đến đầu năm 2002, chính quyền và người dân Đồng Nai đã phục dựng quần thể trên chính nền đất cũ. Hôm nay, từ mái ngói lưu ly xanh ngọc của Khuê Văn Các, gian thờ Chủ tịch Hồ Chí Minh cùng linh khí Đền Hùng đến Vườn tượng mười ba danh nhân bằng đá xanh Bửu Long, Văn Miếu Trấn Biên tiếp tục truyền lửa hiếu học cho nhiều thế hệ học sinh.",
        "pause_cues": "Ngắt nhịp rõ ở đoạn chuyển từ năm 1861 sang giai đoạn phục dựng 1998–2002; nhấn nhẹ cụm 'văn miếu đầu tiên / trước cả Gia Định, Vĩnh Long hay Huế'.",
        "verification_status": "verified",
        "source_ids": [
          "SRC-06",
          "SRC-07",
          "SRC-08",
          "SRC-10",
          "SRC-16"
        ]
      },
      "long_2_3m": {
        "duration_estimate_seconds": "140-170",
        "word_count": 443,
        "transcript": "Xin chào các bạn học sinh và quý khách đang có mặt tại Khu di tích lịch sử cấp Quốc gia Văn Miếu Trấn Biên, phường Trấn Biên, thành phố Đồng Nai. Để hiểu vì sao nơi đây được xem là biểu tượng văn hiến của vùng đất phương Nam, chúng ta hãy lùi về cuối thế kỷ mười bảy. Năm 1698, Thống suất Nguyễn Hữu Cảnh vâng lệnh chúa Nguyễn vào kinh lược, lập dinh Trấn Biên trên đất Đồng Nai – Biên Hòa. Khi bộ máy hành chính và đời sống dân cư đã ổn định, năm Ất Mùi 1715, chúa Nguyễn Phúc Chu cho dựng Văn Miếu Trấn Biên tại thôn Tân Lại, huyện Phước Chánh. Đây là văn miếu đầu tiên của xứ Đàng Trong, giữ vai trò tôn vinh bậc hiền triết và mở đường cho nền giáo dục khoa bảng phương Nam.\n\nSuốt thế kỷ mười tám và nửa đầu thế kỷ mười chín, di tích hai lần được tu bổ quy mô lớn vào năm 1794 thời chúa Nguyễn Ánh và năm 1852 thời vua Tự Đức, với đầy đủ điện Đại Thành, gác Khuê Văn và tường thành bao quanh. Thế nhưng, năm 1861, khi thực dân Pháp đánh chiếm Biên Hòa, toàn bộ ngôi miếu cổ đã bị san phẳng. Suốt một trăm ba mươi bảy năm sau đó, dấu tích Trấn Biên chỉ còn lưu lại trong trang sách của Trịnh Hoài Đức và sử liệu triều Nguyễn.\n\nNgày chín tháng mười hai năm 1998, nhân kỷ niệm ba trăm năm Biên Hòa – Đồng Nai, công cuộc phục dựng được khởi công ngay trên nền đất xưa và khánh thành vào mùng ba Tết Nhâm Ngọ, tức ngày mười bốn tháng hai năm 2002. Quần thể mới kế thừa trục thần đạo đối xứng của Văn Miếu – Quốc Tử Giám Hà Nội, kết hợp nét mềm mại cung đình Huế và sắc ngói lưu ly xanh ngọc đặc trưng vùng Biên Hòa. Điểm đặc biệt nhất nằm ở tinh thần cởi mở của không gian thờ tự: bên cạnh khu tôn vinh Khổng Tử, gian giữa Bái đường thờ Chủ tịch Hồ Chí Minh gắn biểu tượng Trống đồng và mười tám kilôgam đất, mười tám lít nước thỉnh từ Đền Hùng; hai bên tôn vinh song hành danh nhân cả nước và các sĩ phu Nam Bộ. Đến năm 2015, Vườn tượng mười ba danh nhân bằng đá xanh Bửu Long ra đời với sự góp sức từ phong trào Kế hoạch nhỏ của thiếu nhi trong tỉnh. Chúc bạn một hành trình tự khám phá nhiều điều bổ ích.",
        "pause_cues": "Chia 3 đoạn rõ ràng theo cấu trúc: Khởi lập 1715 -> Biến cố 1861 -> Phục dựng 1998–2015; nghỉ 1 giây giữa các đoạn.",
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-04",
          "SRC-05",
          "SRC-06",
          "SRC-08",
          "SRC-10",
          "SRC-16",
          "SRC-17"
        ]
      }
    },
    "stop_scripts": [
      {
        "stop_id": "STOP-01",
        "title": "Văn Miếu Môn",
        "short_script": "Ngay trước mặt bạn là Văn Miếu Môn — cánh cổng tam quan mở ra không gian di tích. Hãy ngước nhìn lớp ngói lưu ly xanh ngọc trên mái cong; sắc men này chính là nét nhận diện riêng của Văn Miếu Trấn Biên suốt trục tham quan phía trước.",
        "long_script": "Chúng ta đang dừng chân tại Văn Miếu Môn, điểm mở đầu trục thần đạo của Văn Miếu Trấn Biên thuộc phường Trấn Biên, thành phố Đồng Nai. Với ba lối đi phân tầng truyền thống, cổng tam quan đóng vai trò như đường ranh nhẹ nhàng giúp người tham quan gác lại sự vội vã ngoài phố để bước vào không gian văn hiến. Nếu nhìn kỹ từ chính giữa cổng vào trong, bạn sẽ thấy các công trình phía sau được sắp xếp thẳng hàng đối xứng. Trước khi bước qua ngưỡng cổng, hãy chú ý hệ mái lợp ngói lưu ly tráng men xanh ngọc — chất liệu gốm đặc trưng gợi nhắc truyền thống nghề thủ công vùng Biên Hòa – Đồng Nai.",
        "transcript": "Chúng ta đang dừng chân tại Văn Miếu Môn, điểm mở đầu trục thần đạo của Văn Miếu Trấn Biên thuộc phường Trấn Biên, thành phố Đồng Nai. Với ba lối đi phân tầng truyền thống, cổng tam quan đóng vai trò như đường ranh nhẹ nhàng giúp người tham quan gác lại sự vội vã ngoài phố để bước vào không gian văn hiến. Nếu nhìn kỹ từ chính giữa cổng vào trong, bạn sẽ thấy các công trình phía sau được sắp xếp thẳng hàng đối xứng. Trước khi bước qua ngưỡng cổng, hãy chú ý hệ mái lợp ngói lưu ly tráng men xanh ngọc — chất liệu gốm đặc trưng gợi nhắc truyền thống nghề thủ công vùng Biên Hòa – Đồng Nai.",
        "pause_cues": "Dừng nhẹ 0,5 giây sau 'Văn Miếu Môn' và trước câu mời quan sát cuối.",
        "pronunciation_guides": [
          {
            "term": "Trấn Biên",
            "reading_note": "Đọc rõ thanh sắc ở tiếng 'Trấn', không nuốt âm."
          },
          {
            "term": "Ngói lưu ly",
            "reading_note": "Đọc liền mạch 'lưu ly', giải thích nhanh là ngói gốm tráng men."
          }
        ],
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-06",
          "SRC-08",
          "SRC-11"
        ]
      },
      {
        "stop_id": "STOP-02",
        "title": "Nhà bia truyền thống Trấn Biên – Đồng Nai",
        "short_script": "Phía sau cổng chính là Nhà bia truyền thống. Tấm bia đá lớn tại đây khắc bài văn bia do Giáo sư Vũ Khiêu soạn năm 2002, kể lại chặng đường từ lúc mở cõi dựng miếu năm 1715 đến ngày phục dựng năm 2002.",
        "long_script": "Bước qua Văn Miếu Môn, điểm dừng thứ hai là Nhà bia truyền thống Trấn Biên – Đồng Nai. Thay vì ghi danh thí sinh đỗ đạt như bia tiến sĩ ở Hà Nội, tấm bia đá lớn dưới mái che thông thoáng này lưu giữ bài văn bia thể phú tựa đề 'Trấn Biên – Đồng Nai rạng rỡ ngàn năm văn hiến', do Giáo sư, Anh hùng Lao động Vũ Khiêu biên soạn vào năm 2002. Tác phẩm gồm tám phần, mỗi phần mười câu, tóm lược hành trình hơn ba thế kỷ của vùng đất phương Nam: từ dấu chân khai khẩn thời chúa Nguyễn, nỗi đau mất nước năm 1861 đến khát vọng vươn lên trong thời đại mới. Bạn có thể đứng đọc một vài đoạn ngay tại bốn mặt mở của nhà bia trước khi tiến tiếp vào trong.",
        "transcript": "Bước qua Văn Miếu Môn, điểm dừng thứ hai là Nhà bia truyền thống Trấn Biên – Đồng Nai. Thay vì ghi danh thí sinh đỗ đạt như bia tiến sĩ ở Hà Nội, tấm bia đá lớn dưới mái che thông thoáng này lưu giữ bài văn bia thể phú tựa đề 'Trấn Biên – Đồng Nai rạng rỡ ngàn năm văn hiến', do Giáo sư, Anh hùng Lao động Vũ Khiêu biên soạn vào năm 2002. Tác phẩm gồm tám phần, mỗi phần mười câu, tóm lược hành trình hơn ba thế kỷ của vùng đất phương Nam: từ dấu chân khai khẩn thời chúa Nguyễn, nỗi đau mất nước năm 1861 đến khát vọng vươn lên trong thời đại mới. Bạn có thể đứng đọc một vài đoạn ngay tại bốn mặt mở của nhà bia trước khi tiến tiếp vào trong.",
        "pause_cues": "Đọc chậm rõ tên tác phẩm 'Trấn Biên – Đồng Nai rạng rỡ ngàn năm văn hiến' và tên tác giả Vũ Khiêu.",
        "pronunciation_guides": [
          {
            "term": "Vũ Khiêu",
            "reading_note": "Đọc đúng vần 'iêu' trong 'Khiêu'."
          }
        ],
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-08",
          "SRC-11",
          "SRC-15"
        ]
      },
      {
        "stop_id": "STOP-03",
        "title": "Khuê Văn Các và Hồ Tịnh Quang / Thiên Quang Tỉnh",
        "short_script": "Trước mắt bạn là Khuê Văn Các với tầng lầu nhỏ và ô cửa tròn tỏa tia sáng sao Khuê, đứng soi bóng bên hồ nước vuông. Đây là biểu tượng quen thuộc cho sự hài hòa giữa tri thức và thiên nhiên.",
        "long_script": "Điểm dừng thứ ba đưa chúng ta đến Khuê Văn Các và mặt hồ nước nằm liền kề trên trục chính. Ngay từ đợt đại trùng tu năm 1794 thời chúa Nguyễn Ánh, Văn Miếu Trấn Biên xưa từng có gác Khuê Văn. Công trình hiện nay được phục dựng phỏng theo Khuê Văn Các Hà Nội, gồm tầng trệt thông thoáng và lầu gác trên có ô cửa sổ tròn với các con tiện tỏa sáng như chòm sao Khuê — ngôi sao tượng trưng cho văn chương. Ngay kề bên là mặt hồ nước hình vuông thường gọi là Hồ Tịnh Quang hoặc Thiên Quang Tỉnh. Theo quan niệm cổ, hình tròn của cửa gác là Trời, hình vuông của mặt hồ là Đất; hai yếu tố đối ứng cùng nhau giữa không gian cây xanh mát mẻ của vùng Đồng Nai.",
        "transcript": "Điểm dừng thứ ba đưa chúng ta đến Khuê Văn Các và mặt hồ nước nằm liền kề trên trục chính. Ngay từ đợt đại trùng tu năm 1794 thời chúa Nguyễn Ánh, Văn Miếu Trấn Biên xưa từng có gác Khuê Văn. Công trình hiện nay được phục dựng phỏng theo Khuê Văn Các Hà Nội, gồm tầng trệt thông thoáng và lầu gác trên có ô cửa sổ tròn với các con tiện tỏa sáng như chòm sao Khuê — ngôi sao tượng trưng cho văn chương. Ngay kề bên là mặt hồ nước hình vuông thường gọi là Hồ Tịnh Quang hoặc Thiên Quang Tỉnh. Theo quan niệm cổ, hình tròn của cửa gác là Trời, hình vuông của mặt hồ là Đất; hai yếu tố đối ứng cùng nhau giữa không gian cây xanh mát mẻ của vùng Đồng Nai.",
        "pause_cues": "Ngắt nhịp rõ ở câu giải thích cặp biểu tượng Trời tròn – Đất vuông.",
        "pronunciation_guides": [
          {
            "term": "Khuê Văn Các",
            "reading_note": "Khuê đọc rõ vần 'uê'."
          },
          {
            "term": "Thiên Quang Tỉnh",
            "reading_note": "Tỉnh nghĩa là giếng, đọc thanh hỏi."
          }
        ],
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-06",
          "SRC-11",
          "SRC-14",
          "SRC-19"
        ]
      },
      {
        "stop_id": "STOP-04",
        "title": "Đại Thành Môn và Khu vực Khổng Tử",
        "short_script": "Qua hồ nước là Đại Thành Môn dẫn vào khu vực nội tự. Tại đây có không gian tôn vinh Khổng Tử — 'Vạn thế sư biểu', giữ lại dấu ấn khởi thủy của ngôi văn miếu năm 1715 trước khi bạn bước vào sân hành lễ.",
        "long_script": "Khi bước qua Đại Thành Môn, bạn chính thức tiến từ khu cảnh quan vào vùng nội tự trang nghiêm nhất của di tích. Tên gọi cửa Đại Thành đã được nhắc đến từ đợt trùng tu năm 1794 trong Gia Định thành thông chí. Phía sau lớp cổng này là khu vực tôn vinh Đức Khổng Tử với danh hiệu 'Vạn thế sư biểu' — người thầy của muôn đời. Khác với văn miếu phong kiến cổ, việc đặt không gian Khổng Tử ở vị trí chuyển tiếp trước sân hành lễ vừa trân trọng cội nguồn Nho học năm 1715, vừa tạo khoảng mở để Nhà thờ chính phía sau dành cho Chủ tịch Hồ Chí Minh và các bậc danh nhân Việt Nam.",
        "transcript": "Khi bước qua Đại Thành Môn, bạn chính thức tiến từ khu cảnh quan vào vùng nội tự trang nghiêm nhất của di tích. Tên gọi cửa Đại Thành đã được nhắc đến từ đợt trùng tu năm 1794 trong Gia Định thành thông chí. Phía sau lớp cổng này là khu vực tôn vinh Đức Khổng Tử với danh hiệu 'Vạn thế sư biểu' — người thầy của muôn đời. Khác với văn miếu phong kiến cổ, việc đặt không gian Khổng Tử ở vị trí chuyển tiếp trước sân hành lễ vừa trân trọng cội nguồn Nho học năm 1715, vừa tạo khoảng mở để Nhà thờ chính phía sau dành cho Chủ tịch Hồ Chí Minh và các bậc danh nhân Việt Nam.",
        "pause_cues": "Giữ giọng trầm, trang nhã khi giới thiệu chuyển tiếp vào nội tự.",
        "pronunciation_guides": [
          {
            "term": "Đại Thành Môn",
            "reading_note": "Đọc rõ từng tiếng, nhấn nhẹ 'Đại Thành'."
          },
          {
            "term": "Vạn thế sư biểu",
            "reading_note": "Đọc ngắt nhịp 2-2: Vạn thế / sư biểu."
          }
        ],
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-06",
          "SRC-10",
          "SRC-14"
        ]
      },
      {
        "stop_id": "STOP-05",
        "title": "Nhà thờ chính (Bái đường) và Tả vu – Hữu vu",
        "short_script": "Tòa nhà ba gian hai chái uy nghiêm phía trước là Nhà thờ chính. Gian giữa thờ Chủ tịch Hồ Chí Minh bên biểu tượng Trống đồng và đất nước Đền Hùng; hai bên thờ danh nhân cả nước và Nam Bộ. Hai dãy Tả vu – Hữu vu bên sân lưu giữ thư tịch và văn vật.",
        "long_script": "Đây là công trình trung tâm của toàn bộ Văn Miếu Trấn Biên: Nhà thờ chính, hay còn gọi là Bái đường. Dưới mái ngói lưu ly xanh ngọc và kiến trúc cổ ba gian hai chái, không gian bên trong được bài trí sơn son thếp vàng trên nền gạch tàu mộc mạc. Gian chính giữa đặt bàn thờ Chủ tịch Hồ Chí Minh cùng biểu tượng Trống đồng và Quốc Tổ Hùng Vương, nơi lưu giữ mười tám kilôgam đất và mười tám lít nước thỉnh từ Đền Hùng tượng trưng cho mười tám đời Vua Hùng. Ở hai gian bên, văn hóa dân tộc được nối liền một mạch: gian trái tôn vinh những tên tuổi lớn như Chu Văn An, Nguyễn Trãi, Nguyễn Bỉnh Khiêm, Lê Quý Đôn, Nguyễn Du; gian phải tri ân các danh nhân phương Nam như Võ Trường Toản, Trịnh Hoài Đức, Ngô Nhân Tịnh, Lê Quang Định, Bùi Hữu Nghĩa, Nguyễn Đình Chiểu. Nếu rẽ sang hai dãy Tả vu và Hữu vu đối xứng bên sân, bạn sẽ bắt gặp Thư khố và Văn vật khố trưng bày thư tịch và sản phẩm làng nghề truyền thống Đồng Nai.",
        "transcript": "Đây là công trình trung tâm của toàn bộ Văn Miếu Trấn Biên: Nhà thờ chính, hay còn gọi là Bái đường. Dưới mái ngói lưu ly xanh ngọc và kiến trúc cổ ba gian hai chái, không gian bên trong được bài trí sơn son thếp vàng trên nền gạch tàu mộc mạc. Gian chính giữa đặt bàn thờ Chủ tịch Hồ Chí Minh cùng biểu tượng Trống đồng và Quốc Tổ Hùng Vương, nơi lưu giữ mười tám kilôgam đất và mười tám lít nước thỉnh từ Đền Hùng tượng trưng cho mười tám đời Vua Hùng. Ở hai gian bên, văn hóa dân tộc được nối liền một mạch: gian trái tôn vinh những tên tuổi lớn như Chu Văn An, Nguyễn Trãi, Nguyễn Bỉnh Khiêm, Lê Quý Đôn, Nguyễn Du; gian phải tri ân các danh nhân phương Nam như Võ Trường Toản, Trịnh Hoài Đức, Ngô Nhân Tịnh, Lê Quang Định, Bùi Hữu Nghĩa, Nguyễn Đình Chiểu. Nếu rẽ sang hai dãy Tả vu và Hữu vu đối xứng bên sân, bạn sẽ bắt gặp Thư khố và Văn vật khố trưng bày thư tịch và sản phẩm làng nghề truyền thống Đồng Nai.",
        "pause_cues": "Đọc chậm rãi ở danh sách tên các danh nhân để người nghe kịp đối chiếu với gian thờ.",
        "pronunciation_guides": [
          {
            "term": "Bái đường",
            "reading_note": "Bái đọc rõ thanh sắc."
          },
          {
            "term": "Tả vu – Hữu vu",
            "reading_note": "Phân biệt thanh hỏi ở 'Tả' và thanh ngã ở 'Hữu'."
          },
          {
            "term": "Ngô Nhân Tịnh",
            "reading_note": "Một số tài liệu Nam Bộ viết là Ngô Nhơn Tịnh."
          }
        ],
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-06",
          "SRC-08",
          "SRC-11",
          "SRC-18"
        ]
      },
      {
        "stop_id": "STOP-06",
        "title": "Vườn tượng danh nhân văn hóa Trấn Biên",
        "short_script": "Chặng cuối cùng đưa bạn ra Vườn tượng danh nhân khánh thành năm 2015. Mười ba bức tượng đá xanh Bửu Long đặt dưới tán cây xanh, với tượng Vua Lý Thái Tổ ở trung tâm, là lời nhắc sống động về mạch nguồn hiền tài.",
        "long_script": "Chúng ta khép lại hành trình tại Vườn tượng danh nhân văn hóa, hoàn thành ngày hai mươi hai tháng chín năm 2015. Khu vườn ngoài trời này trưng bày mười ba bức tượng chế tác hoàn toàn từ đá xanh nguyên khối Bửu Long. Đứng cao hơn bảy mét rưỡi ở vị trí trung tâm là Vua Lý Thái Tổ tay cầm cuốn Chiếu dời đô, vây quanh là mười hai vị danh nhân mà bạn vừa tìm hiểu trong Bái đường, từ Chu Văn An, Nguyễn Trãi đến Võ Trường Toản, Trịnh Hoài Đức, Nguyễn Đình Chiểu. Một chi tiết rất đáng nhớ dành cho học sinh: kinh phí xây dựng vườn tượng này có sự góp sức từ phong trào Kế hoạch nhỏ của thiếu nhi Đồng Nai. Chính những thế hệ học sinh đi trước đã góp đá dựng nên không gian này, để hôm nay bạn có thể tiếp nối bằng tri thức và sự trân trọng di sản.",
        "transcript": "Chúng ta khép lại hành trình tại Vườn tượng danh nhân văn hóa, hoàn thành ngày hai mươi hai tháng chín năm 2015. Khu vườn ngoài trời này trưng bày mười ba bức tượng chế tác hoàn toàn từ đá xanh nguyên khối Bửu Long. Đứng cao hơn bảy mét rưỡi ở vị trí trung tâm là Vua Lý Thái Tổ tay cầm cuốn Chiếu dời đô, vây quanh là mười hai vị danh nhân mà bạn vừa tìm hiểu trong Bái đường, từ Chu Văn An, Nguyễn Trãi đến Võ Trường Toản, Trịnh Hoài Đức, Nguyễn Đình Chiểu. Một chi tiết rất đáng nhớ dành cho học sinh: kinh phí xây dựng vườn tượng này có sự góp sức từ phong trào Kế hoạch nhỏ của thiếu nhi Đồng Nai. Chính những thế hệ học sinh đi trước đã góp đá dựng nên không gian này, để hôm nay bạn có thể tiếp nối bằng tri thức và sự trân trọng di sản.",
        "pause_cues": "Nhấn nhẹ chi tiết phong trào 'Kế hoạch nhỏ' ở cuối bài để tạo sự kết nối cảm xúc với người nghe trẻ.",
        "pronunciation_guides": [
          {
            "term": "Đặng Đức Thuật",
            "reading_note": "Đọc rõ vần 'uât' trong 'Thuật'."
          },
          {
            "term": "Trịnh Hoài Đức",
            "reading_note": "Một trong nhóm Gia Định tam gia."
          }
        ],
        "verification_status": "verified",
        "source_ids": [
          "SRC-08",
          "SRC-16",
          "SRC-17"
        ]
      }
    ]
  },
  "gallery": [
    {
      "id": "IMG-01",
      "category": "Ảnh từng công trình",
      "title": "Khu điện thờ chính Văn Miếu Trấn Biên nhìn từ hồ Tịnh Quang",
      "description": "Khu điện thờ chính (Nhà thờ chính / Bái đường) Văn Miếu Trấn Biên với mái ngói lưu ly xanh ngọc nhìn từ phía hồ Tịnh Quang.",
      "related_architecture_ids": [
        "ARCH-04",
        "ARCH-07"
      ],
      "image_content": "Toàn cảnh mặt trước Nhà thờ chính phản chiếu trên mặt hồ nước xanh.",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/85/Nh%C3%A0_th%E1%BB%9D_ch%C3%ADnh_V%C4%83n_mi%E1%BA%BFu_Tr%E1%BA%A5n_Bi%C3%AAn.jpg",
      "source_name": "Wikimedia Commons",
      "source_url": "https://commons.wikimedia.org/wiki/File:Nh%C3%A0_th%E1%BB%9D_ch%C3%ADnh_V%C4%83n_mi%E1%BA%BFu_Tr%E1%BA%A5n_Bi%C3%AAn.jpg",
      "author": "Bùi Thụy Đào Nguyên",
      "license": "CC BY-SA 3.0",
      "resolution": "3214x2410",
      "accessed_date": "2026-12-01",
      "usage_notes": "Được phép sử dụng và chia sẻ lại với điều kiện ghi công tác giả và giữ nguyên giấy phép CC BY-SA 3.0.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-19"
      ]
    },
    {
      "id": "IMG-02",
      "category": "Ảnh từng công trình",
      "title": "Cổng Tam quan Văn Miếu Môn",
      "description": "Cổng chính Văn Miếu Môn tại mặt tiền Văn Miếu Trấn Biên (phường Trấn Biên, thành phố Đồng Nai) với kiến trúc tam quan lợp ngói thanh lưu ly xanh ngọc, bảng đề chữ Hán 'VĂN MIẾU MÔN', phía sau nhìn xuyên qua vòm cổng là Nhà bia truyền thống.",
      "related_architecture_ids": [
        "ARCH-01",
        "ARCH-02"
      ],
      "image_content": "Mặt tiền Văn Miếu Môn kiến trúc tam quan, mái ngói thanh lưu ly xanh ngọc và lối vào Nhà bia truyền thống.",
      "url": "https://i1-dulich.vnecdn.net/2020/11/27/IMG-0264-1606446978.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=ztH-neZYJoxyexQETLQvBQ",
      "source_name": "VnExpress",
      "source_url": "https://vnexpress.net/van-mieu-hon-300-nam-o-nam-bo-4197951.html",
      "author": "Huỳnh Nhi",
      "license": "Tư liệu báo chí VnExpress (vnexpress.net) / ghi nguồn khi sử dụng",
      "resolution": "1200x800",
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh từ VnExpress (người chụp: Huỳnh Nhi), ghi rõ nguồn và tác giả khi sử dụng cho mục đích giáo dục.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-22"
      ]
    },
    {
      "id": "IMG-03",
      "category": "Ảnh từng công trình",
      "title": "Khuê Văn Các Văn Miếu Trấn Biên",
      "description": "Công trình Khuê Văn Các tại Văn Miếu Trấn Biên với kiến trúc 2 tầng, 3 tầng mái lợp ngói thanh lưu ly và ô cửa sổ tròn tượng trưng cho sao Khuê ở tầng trên; qua cổng vòm tầng dưới nhìn thẳng tới Đại Thành Môn và Nhà thờ chính.",
      "related_architecture_ids": [
        "ARCH-03",
        "ARCH-05"
      ],
      "image_content": "Chính diện Khuê Văn Các với 2 tầng, mái ngói thanh lưu ly và ô cửa sổ tròn sao Khuê.",
      "url": "https://media.vov.vn/sites/default/files/styles/large/public/2021-07/vanmieu_tranbien_03.jpg",
      "source_name": "VOV.VN (Đài Tiếng nói Việt Nam)",
      "source_url": "https://vov.vn/du-lich/anh-cua-ban/tham-van-mieu-tran-bien-hon-300-nam-tuoi-871081.vov",
      "author": "CTV Hà Thành",
      "license": "Tư liệu báo chí VOV.VN (vov.vn) / ghi nguồn khi sử dụng",
      "resolution": "900x600",
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh từ VOV.VN (người chụp: CTV Hà Thành), ghi rõ nguồn và tác giả khi sử dụng cho mục đích giáo dục.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-23"
      ]
    },
    {
      "id": "IMG-04",
      "category": "Ảnh từng công trình",
      "title": "Nhà bia truyền thống Trấn Biên – Đồng Nai",
      "description": "Nhà bia truyền thống nằm phía sau Văn Miếu Môn và trước Khuê Văn Các, kiến trúc nhà vuông mái ngói thanh lưu ly che tấm bia đá xanh khắc văn bia giới thiệu lịch sử Văn Miếu Trấn Biên và truyền thống tôn vinh hiền tài.",
      "related_architecture_ids": [
        "ARCH-02"
      ],
      "image_content": "Kiến trúc Nhà bia truyền thống mái ngói xanh ngọc che tấm bia đá lớn giữa sân trục thần đạo.",
      "url": "https://i1-dulich.vnecdn.net/2020/11/27/IMG-0263-1606447065.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=v-3U_q36O_toTfMcKseiuQ",
      "source_name": "VnExpress",
      "source_url": "https://vnexpress.net/van-mieu-hon-300-nam-o-nam-bo-4197951.html",
      "author": "Huỳnh Nhi",
      "license": "Tư liệu báo chí VnExpress (vnexpress.net) / ghi nguồn khi sử dụng",
      "resolution": "1200x800",
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh từ VnExpress (người chụp: Huỳnh Nhi), ghi rõ nguồn và tác giả khi sử dụng cho mục đích giáo dục.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-22"
      ]
    },
    {
      "id": "IMG-05",
      "category": "Ảnh toàn cảnh",
      "title": "Cảnh quan kiến trúc Văn Miếu Trấn Biên (ảnh chụp ngày 27/09/2019, ảnh 6)",
      "description": "Góc chụp cảnh quan khuôn viên và kiến trúc Văn Miếu Trấn Biên ngày 27/09/2019.",
      "related_architecture_ids": [],
      "image_content": "Cảnh quan khuôn viên và kiến trúc Văn Miếu Trấn Biên tại phường Trấn Biên, thành phố Đồng Nai.",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/4e/V%C4%83n_Mi%E1%BA%BFu_Tr%E1%BA%A5n_Bi%C3%AAn_%C4%90%E1%BB%93ng_Nai%2C_ng%C3%A0y_27_th%C3%A1ng_9_n%C4%83m_2019_%286%29.jpg",
      "source_name": "Wikimedia Commons",
      "source_url": "https://commons.wikimedia.org/wiki/File:V%C4%83n_Mi%E1%BA%BFu_Tr%E1%BA%A5n_Bi%C3%AAn_%C4%90%E1%BB%93ng_Nai,_ng%C3%A0y_27_th%C3%A1ng_9_n%C4%83m_2019_(6).jpg",
      "author": "Phương Huy",
      "license": "CC BY-SA 4.0",
      "resolution": "2048x1152",
      "accessed_date": "2026-12-01",
      "usage_notes": "Ghi công tác giả Phương Huy (CC BY-SA 4.0). Lưu ý: Không sử dụng tệp File:Văn Miếu Môn.jpg trên Wikimedia Commons vì tệp đó chụp Văn Miếu – Quốc Tử Giám Hà Nội.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-20"
      ]
    },
    {
      "id": "IMG-06",
      "category": "Ảnh toàn cảnh",
      "title": "Hồ Tịnh Quang, Đại Thành Môn và Nhà thờ chính",
      "description": "Góc nhìn toàn cảnh từ phía hồ Tịnh Quang soi bóng kiến trúc tam quan Đại Thành Môn và tòa Nhà thờ chính (Bái đường) mái ngói xanh uy nghi phía sau trong khuôn viên Văn Miếu Trấn Biên.",
      "related_architecture_ids": [
        "ARCH-04",
        "ARCH-05",
        "ARCH-07"
      ],
      "image_content": "Hồ Tịnh Quang soi bóng cổng Đại Thành Môn và Nhà thờ chính Văn Miếu Trấn Biên.",
      "url": "https://i1-dulich.vnecdn.net/2020/11/27/IMG-0251.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=pNQK4YWq0rRLrR-KuKAihg",
      "source_name": "VnExpress",
      "source_url": "https://vnexpress.net/van-mieu-hon-300-nam-o-nam-bo-4197951.html",
      "author": "Huỳnh Nhi",
      "license": "Tư liệu báo chí VnExpress (vnexpress.net) / ghi nguồn khi sử dụng",
      "resolution": "1200x800",
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh từ VnExpress (người chụp: Huỳnh Nhi), ghi rõ nguồn và tác giả khi sử dụng cho mục đích giáo dục.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-22"
      ]
    },
    {
      "id": "IMG-07",
      "category": "Ảnh chi tiết kiến trúc",
      "title": "Nội thất gian thờ Chủ tịch Hồ Chí Minh tại Nhà thờ chính",
      "description": "Không gian nội thất gian trung tâm Nhà thờ chính (Bái đường) Văn Miếu Trấn Biên với hoành phi sơn son thếp vàng 'VĂN HIẾN TRẤN BIÊN', bức phù điêu trống đồng Ngọc Lũ phía sau tượng Chủ tịch Hồ Chí Minh và đôi hạc chầu bằng đồng.",
      "related_architecture_ids": [
        "ARCH-07"
      ],
      "image_content": "Gian thờ trung tâm Nhà thờ chính với tượng Chủ tịch Hồ Chí Minh, hoành phi 'VĂN HIẾN TRẤN BIÊN' và phù điêu trống đồng.",
      "url": "https://i1-dulich.vnecdn.net/2020/11/27/IMG-0208-1606447012.jpg?w=1200&h=0&q=100&dpr=1&fit=crop&s=PuKSBl_p9KFLB3xoFsSV-g",
      "source_name": "VnExpress",
      "source_url": "https://vnexpress.net/van-mieu-hon-300-nam-o-nam-bo-4197951.html",
      "author": "Huỳnh Nhi",
      "license": "Tư liệu báo chí VnExpress (vnexpress.net) / ghi nguồn khi sử dụng",
      "resolution": "1200x800",
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh từ VnExpress (người chụp: Huỳnh Nhi), ghi rõ nguồn và tác giả khi sử dụng cho mục đích giáo dục.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-22"
      ]
    },
    {
      "id": "IMG-08",
      "category": "Ảnh hiện vật",
      "title": "Bia chữ 'Văn' trong nhà Thư khố (khu Tả vu – Hữu vu)",
      "description": "Bên trong nhà Thư khố (một trong các công trình đăng đối Tả vu – Hữu vu phía trước hai bên Nhà thờ chính) trưng bày tấm bia đá xanh khắc chữ 'Văn' thếp vàng cùng câu đối, bàn ghế gỗ truyền thống và tư liệu về văn hóa Biên Hòa – Đồng Nai.",
      "related_architecture_ids": [
        "ARCH-08"
      ],
      "image_content": "Không gian bên trong nhà Thư khố với tấm bia đá khắc chữ 'Văn' thếp vàng và câu đối truyền thống.",
      "url": "https://media.vov.vn/sites/default/files/styles/large/public/2021-07/vanmieu_tranbien_12.jpg",
      "source_name": "VOV.VN (Đài Tiếng nói Việt Nam)",
      "source_url": "https://vov.vn/du-lich/anh-cua-ban/tham-van-mieu-tran-bien-hon-300-nam-tuoi-871081.vov",
      "author": "CTV Hà Thành",
      "license": "Tư liệu báo chí VOV.VN (vov.vn) / ghi nguồn khi sử dụng",
      "resolution": "900x600",
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh từ VOV.VN (người chụp: CTV Hà Thành), ghi rõ nguồn và tác giả khi sử dụng cho mục đích giáo dục.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-23"
      ]
    },
    {
      "id": "IMG-09",
      "category": "Ảnh từng công trình",
      "title": "Vườn tượng danh nhân văn hóa Trấn Biên",
      "description": "Tượng đá xanh vua Lý Thái Tổ uy nghiêm đặt trên bệ đá cao tại Vườn tượng danh nhân văn hóa trong khuôn viên Văn Miếu Trấn Biên, nơi tôn vinh 13 vị danh nhân lịch sử và văn hóa tiêu biểu của dân tộc và vùng đất Nam Bộ.",
      "related_architecture_ids": [
        "ARCH-09"
      ],
      "image_content": "Tượng đá xanh vua Lý Thái Tổ và không gian cây xanh tại Vườn tượng danh nhân văn hóa Trấn Biên.",
      "url": "https://cdn.bvhttdl.gov.vn/uploads/oldscontents/20250225091445646/1120250224202448-1740449567143-1740449568093279993460.jpg",
      "source_name": "Cổng Thông tin điện tử Bộ Văn hóa, Thể thao và Du lịch",
      "source_url": "https://bvhttdl.gov.vn/dong-nai-phat-huy-gia-tri-cac-cong-trinh-tai-van-mieu-tran-bien-20250225091445646.htm",
      "author": "L.Na",
      "license": "Cổng TTĐT Bộ Văn hóa, Thể thao và Du lịch (bvhttdl.gov.vn) / ghi nguồn khi sử dụng",
      "resolution": "784x542",
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh từ Cổng TTĐT Bộ Văn hóa, Thể thao và Du lịch (người chụp: L.Na), ghi rõ nguồn khi sử dụng.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-24"
      ]
    },
    {
      "id": "IMG-10",
      "category": "Ảnh hoạt động văn hóa",
      "title": "Lễ Tết Thầy cho học sinh tại sân hành lễ Văn Miếu Trấn Biên",
      "description": "Đông đảo học sinh mặc đồng phục, đeo khăn quàng đỏ tham dự hoạt động giáo dục truyền thống 'Lễ Tết Thầy' tổ chức trang trọng trước sân Nhà thờ chính Văn Miếu Trấn Biên vào dịp đầu xuân.",
      "related_architecture_ids": [
        "ARCH-07"
      ],
      "image_content": "Học sinh tham dự nghi thức 'Lễ Tết Thầy' trước sân Nhà thờ chính Văn Miếu Trấn Biên.",
      "url": "https://i1-vnexpress.vnecdn.net/2020/01/27/tet-thay-2-2863-1580095108.jpg?w=1020&h=0&q=100&dpr=1&fit=crop&s=16Z6t9ZLURPdQEGwRtu5oQ",
      "source_name": "VnExpress",
      "source_url": "https://vnexpress.net/nghin-nguoi-du-le-tet-thay-4047087.html",
      "author": "Trung Tuyến",
      "license": "Tư liệu báo chí VnExpress (vnexpress.net) / ghi nguồn khi sử dụng",
      "resolution": "750x502",
      "accessed_date": "2026-12-06",
      "usage_notes": "Ảnh từ VnExpress (người chụp: Trung Tuyến), ghi rõ nguồn và tác giả khi sử dụng cho mục đích giáo dục.",
      "verification_status": "verified",
      "source_ids": [
        "SRC-25"
      ]
    }
  ],
  "quiz": {
    "title": "Bộ câu hỏi khám phá Văn Miếu Trấn Biên",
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
        "topic": "Lịch sử khởi dựng",
        "level": "level_1_remember",
        "question_type": "multiple_choice",
        "question": "Văn Miếu Trấn Biên — văn miếu đầu tiên ở xứ Đàng Trong — được khởi dựng vào năm nào và theo lệnh của ai?",
        "options": {
          "A": "Năm 1698, theo lệnh của Thống suất Nguyễn Hữu Cảnh",
          "B": "Năm 1715, theo lệnh của Chúa Nguyễn Phúc Chu",
          "C": "Năm 1794, theo lệnh của Chúa Nguyễn Ánh",
          "D": "Năm 1852, theo lệnh của Vua Tự Đức"
        },
        "correct_answer": "B",
        "explanation": "Năm Ất Mùi 1715, Chúa Nguyễn Phúc Chu đã sai Trấn thủ Nguyễn Phan Long và Ký lục Phạm Khánh Đức xây dựng Văn Miếu Trấn Biên tại thôn Tân Lại, tổng Phước Dinh, huyện Phước Chánh.",
        "points": 10,
        "verification_status": "verified",
        "source_ids": [
          "SRC-06",
          "SRC-07"
        ]
      },
      {
        "id": "Q-02",
        "topic": "Địa giới hành chính hiện hành",
        "level": "level_1_remember",
        "question_type": "multiple_choice",
        "question": "Theo Nghị quyết số 1662/NQ-UBTVQH15 (từ 01/07/2025) và Nghị quyết số 30/2026/QH16 (từ 30/04/2026), Văn Miếu Trấn Biên hiện nay thuộc đơn vị hành chính nào?",
        "options": {
          "A": "Phường Bửu Long, thành phố Biên Hòa, tỉnh Đồng Nai",
          "B": "Phường Biên Hòa, tỉnh Đồng Nai",
          "C": "Phường Trấn Biên, thành phố Đồng Nai",
          "D": "Phường Bửu Long, thành phố Đồng Nai"
        },
        "correct_answer": "C",
        "explanation": "Từ 01/07/2025, phường Trấn Biên được thành lập trên cơ sở hợp nhất 6 phường cũ (Bửu Long, Quang Vinh, Trung Dũng, Thống Nhất, Hiệp Hòa, An Bình) và bỏ cấp huyện. Từ 30/04/2026, Thành phố Đồng Nai trực thuộc Trung ương chính thức được thành lập, do đó địa chỉ hiện hành là phường Trấn Biên, thành phố Đồng Nai.",
        "points": 10,
        "verification_status": "verified",
        "source_ids": [
          "SRC-04",
          "SRC-05"
        ]
      },
      {
        "id": "Q-03",
        "topic": "Pháp lý xếp hạng di tích",
        "level": "level_1_remember",
        "question_type": "multiple_choice",
        "question": "Văn Miếu Trấn Biên được Bộ Văn hóa, Thể thao và Du lịch xếp hạng Di tích lịch sử cấp Quốc gia vào ngày nào và theo quyết định số bao nhiêu?",
        "options": {
          "A": "Ngày 14/02/2002 theo Quyết định số 1798/QĐ-UBND",
          "B": "Ngày 22/09/2015 theo Quyết định số 2838/QĐ-UBND",
          "C": "Ngày 18/08/2016 theo Quyết định số 2894/QĐ-BVHTTDL",
          "D": "Ngày 09/12/1998 theo Quyết định số 1662/NQ-UBTVQH15"
        },
        "correct_answer": "C",
        "explanation": "Ngày 18/08/2016, Bộ trưởng Bộ Văn hóa, Thể thao và Du lịch Nguyễn Ngọc Thiện ký Quyết định số 2894/QĐ-BVHTTDL xếp hạng Văn Miếu Trấn Biên là Di tích lịch sử cấp Quốc gia.",
        "points": 10,
        "verification_status": "verified",
        "source_ids": [
          "SRC-02",
          "SRC-03"
        ]
      },
      {
        "id": "Q-04",
        "topic": "Lịch sử phục dựng",
        "level": "level_1_remember",
        "question_type": "multiple_choice",
        "question": "Sau khi bị thực dân Pháp phá hủy hoàn toàn năm 1861, Văn Miếu Trấn Biên được khởi công phục dựng và khánh thành trong giai đoạn nào?",
        "options": {
          "A": "Khởi công năm 1975, khánh thành năm 1980",
          "B": "Khởi công ngày 09/12/1998, khánh thành ngày 14/02/2002",
          "C": "Khởi công tháng 04/2014, khánh thành ngày 22/09/2015",
          "D": "Khởi công năm 1995, khánh thành năm 1998"
        },
        "correct_answer": "B",
        "explanation": "Nhân kỷ niệm 300 năm Biên Hòa – Đồng Nai, công trình được khởi công phục dựng ngày 09/12/1998 trên nền đất cũ và khánh thành vào mùng 3 Tết Nhâm Ngọ (14/02/2002). Mốc 2014–2015 là thời gian xây dựng Vườn tượng danh nhân.",
        "points": 10,
        "verification_status": "verified",
        "source_ids": [
          "SRC-06",
          "SRC-08"
        ]
      },
      {
        "id": "Q-05",
        "topic": "Văn bia & Hiện vật",
        "level": "level_1_remember",
        "question_type": "multiple_choice",
        "question": "Ai là tác giả bài văn bia 'Trấn Biên – Đồng Nai rạng rỡ ngàn năm văn hiến' đặt tại Nhà bia truyền thống năm 2002?",
        "options": {
          "A": "Trịnh Hoài Đức",
          "B": "Thân Nhân Trung",
          "C": "Giáo sư, Anh hùng Lao động Vũ Khiêu",
          "D": "Danh sĩ Võ Trường Toản"
        },
        "correct_answer": "C",
        "explanation": "Bài văn bia thể phú gồm 8 phần (mỗi phần 10 câu) tại Nhà bia truyền thống Văn Miếu Trấn Biên do Giáo sư Vũ Khiêu biên soạn năm 2002.",
        "points": 10,
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-11",
          "SRC-15"
        ]
      },
      {
        "id": "Q-06",
        "topic": "Bối cảnh lịch sử",
        "level": "level_2_understand",
        "question_type": "multiple_choice",
        "question": "Việc Văn Miếu Trấn Biên được xây dựng năm 1715 — chỉ 17 năm sau cuộc kinh lược của Nguyễn Hữu Cảnh năm 1698 — cho thấy điều gì về chính sách của chúa Nguyễn ở Đàng Trong?",
        "options": {
          "A": "Chỉ chú trọng mở rộng đồn điền và phòng thủ quân sự",
          "B": "Kết hợp xác lập bộ máy hành chính với xây dựng thiết chế giáo dục và khẳng định văn hóa Việt tại vùng đất mới",
          "C": "Muốn dời toàn bộ kinh đô Phú Xuân vào Đồng Nai",
          "D": "Thay thế hoàn toàn vai trò của các ngôi chùa làng"
        },
        "correct_answer": "B",
        "explanation": "Ngay sau khi ổn định bộ máy hành chính dinh Trấn Biên năm 1698, chính quyền chúa Nguyễn lập văn miếu năm 1715 nhằm đào tạo nhân tài và định hình đời sống văn hóa – học thuật ở phương Nam.",
        "points": 15,
        "verification_status": "verified",
        "source_ids": [
          "SRC-06",
          "SRC-08",
          "SRC-11"
        ]
      },
      {
        "id": "Q-07",
        "topic": "Sử liệu phục dựng",
        "level": "level_2_understand",
        "question_type": "multiple_choice",
        "question": "Vì sao sau khi ngôi miếu cổ bị phá hủy năm 1861, các nhà nghiên cứu vẫn nắm được quy mô từng hạng mục như điện Đại Thành hay gác Khuê Văn năm 1794 để tham khảo phục dựng?",
        "options": {
          "A": "Nhờ ảnh chụp vệ tinh thế kỷ XVIII",
          "B": "Nhờ ghi chép địa chí trong Gia Định thành thông chí (Trịnh Hoài Đức) và Đại Nam nhất thống chí",
          "C": "Nhờ hầm mộ cổ còn nguyên vẹn dưới sông Đồng Nai",
          "D": "Nhờ bản vẽ do thực dân Pháp trao trả năm 1998"
        },
        "correct_answer": "B",
        "explanation": "Các bộ địa chí cổ như Gia Định thành thông chí của Trịnh Hoài Đức và Đại Nam nhất thống chí ghi chép khá rõ quá trình dựng lập năm 1715 và đợt đại trùng tu năm 1794, làm cơ sở tư liệu cho việc phục dựng giai đoạn 1998–2002.",
        "points": 15,
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-10",
          "SRC-14"
        ]
      },
      {
        "id": "Q-08",
        "topic": "Kiến trúc và biểu tượng",
        "level": "level_2_understand",
        "question_type": "multiple_choice",
        "question": "Đặc điểm ngói lợp nào tạo nên dấu ấn nhận diện rõ nét nhất cho mái các công trình tại Văn Miếu Trấn Biên so với Văn Miếu – Quốc Tử Giám ở Hà Nội?",
        "options": {
          "A": "Lợp ngói mũi hài đất nung màu đỏ sẫm",
          "B": "Lợp mái tôn giả ngói sơn đen",
          "C": "Lợp ngói lưu ly (gốm tráng men) màu xanh ngọc",
          "D": "Lợp lá dừa nước truyền thống"
        },
        "correct_answer": "C",
        "explanation": "Toàn bộ hệ thống mái cong trong quần thể Văn Miếu Trấn Biên được lợp ngói lưu ly màu xanh ngọc, mang dấu ấn nghề gốm mỹ nghệ truyền thống địa phương kết hợp thẩm mỹ cung đình.",
        "points": 15,
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-06",
          "SRC-08",
          "SRC-11"
        ]
      },
      {
        "id": "Q-09",
        "topic": "Ý nghĩa không gian thờ tự",
        "level": "level_2_understand",
        "question_type": "multiple_choice",
        "question": "Con số 18 kg đất và 18 lít nước lấy từ Đền Hùng (Phú Thọ) lưu giữ tại gian giữa Nhà thờ chính Văn Miếu Trấn Biên tượng trưng cho điều gì?",
        "options": {
          "A": "18 năm thi công phục dựng công trình",
          "B": "18 đời Vua Hùng và đạo lý hướng về cội nguồn dân tộc",
          "C": "18 vị tiến sĩ đầu tiên của tỉnh Đồng Nai",
          "D": "18 hạng mục kiến trúc trong khu di tích"
        },
        "correct_answer": "B",
        "explanation": "18 kg đất và 18 lít nước mang từ Đền Hùng tượng trưng cho 18 đời Vua Hùng, nhấn mạnh sự gắn kết cội nguồn dân tộc tại không gian trung tâm Bái đường.",
        "points": 15,
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-06",
          "SRC-18"
        ]
      },
      {
        "id": "Q-10",
        "topic": "Vườn tượng danh nhân",
        "level": "level_2_understand",
        "question_type": "multiple_choice",
        "question": "Thông tin nào sau đây ĐÚNG về Vườn tượng danh nhân văn hóa tại Văn Miếu Trấn Biên?",
        "options": {
          "A": "Gồm 13 tượng bằng đá xanh Bửu Long (Vua Lý Thái Tổ ở trung tâm và 12 danh nhân), có sự đóng góp kinh phí từ phong trào Kế hoạch nhỏ của học sinh",
          "B": "Gồm 82 tượng tiến sĩ tạc bằng gỗ lim, khánh thành năm 2002",
          "C": "Chỉ tạc tượng các nhân vật sinh ra tại thành phố Biên Hòa",
          "D": "Được xây dựng từ năm 1794 dưới thời chúa Nguyễn Ánh"
        },
        "correct_answer": "A",
        "explanation": "Vườn tượng khánh thành ngày 22/09/2015 gồm tượng Vua Lý Thái Tổ cao hơn 7,5 m ở trung tâm và 12 danh nhân bằng đá xanh Bửu Long, huy động xã hội hóa cùng phong trào Kế hoạch nhỏ của học sinh, thiếu nhi trong tỉnh.",
        "points": 15,
        "verification_status": "verified",
        "source_ids": [
          "SRC-08",
          "SRC-16",
          "SRC-17"
        ]
      },
      {
        "id": "Q-11",
        "topic": "Phân tích kiến trúc – văn hóa",
        "level": "level_3_analyze",
        "question_type": "multiple_choice",
        "question": "Sự sắp xếp thờ Chủ tịch Hồ Chí Minh ở gian giữa Bái đường, danh nhân cả nước ở gian tả, danh nhân Nam Bộ ở gian hữu và đặt khu vực Khổng Tử ở phía trước sân cho thấy nguyên tắc nào khi phục dựng di tích?",
        "options": {
          "A": "Loại bỏ hoàn toàn dấu ấn lịch sử năm 1715 để xây công viên hiện đại",
          "B": "Kế thừa cội nguồn tôn sư trọng đạo truyền thống nhưng dân tộc hóa và gắn kết lịch sử Bắc – Trung – Nam",
          "C": "Sao chép nguyên mẫu cách bài trí của văn miếu thời nhà Thanh",
          "D": "Chỉ phục vụ mục đích trưng bày cổ vật khảo cổ học"
        },
        "correct_answer": "B",
        "explanation": "Văn Miếu Trấn Biên vẫn giữ không gian tri ân Khổng Tử ('Vạn thế sư biểu') nhưng mở rộng trung tâm thờ tự sang cội nguồn Hùng Vương, Chủ tịch Hồ Chí Minh và sự nối tiếp giữa các danh nhân cả nước với hiền tài Nam Bộ.",
        "points": 20,
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-08",
          "SRC-11",
          "SRC-18"
        ]
      },
      {
        "id": "Q-12",
        "topic": "Phân tích di sản & nghề thủ công",
        "level": "level_3_analyze",
        "question_type": "multiple_choice",
        "question": "Việc sử dụng ngói lưu ly xanh ngọc trên mái, đá xanh Bửu Long cho vườn tượng và dành Văn vật khố trưng bày sản phẩm gốm, mộc, đồng, đá thể hiện mối liên hệ nào?",
        "options": {
          "A": "Sự tách rời giữa văn hóa bác học và đời sống lao động địa phương",
          "B": "Sự tích hợp nghề thủ công truyền thống và tài nguyên bản địa Biên Hòa – Đồng Nai vào ngay cấu trúc vật chất của di sản học thuật",
          "C": "Thiếu vật liệu xây dựng nên phải dùng tạm sản phẩm thủ công",
          "D": "Quy định bắt buộc của UNESCO đối với mọi văn miếu"
        },
        "correct_answer": "B",
        "explanation": "Không gian di sản không chỉ tôn vinh giới sĩ phu đọc sách mà còn khẳng định giá trị sáng tạo của nghệ nhân địa phương qua chính vật liệu cấu thành công trình và khu trưng bày Văn vật khố.",
        "points": 20,
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-06",
          "SRC-11",
          "SRC-16"
        ]
      },
      {
        "id": "Q-13",
        "topic": "Phân tích hành chính – lịch sử",
        "level": "level_3_analyze",
        "question_type": "multiple_choice",
        "question": "Tại sao trong bộ dữ liệu di sản số, thông tin 'Phường Bửu Long, TP. Biên Hòa, tỉnh Đồng Nai' và 'Phường Trấn Biên, thành phố Đồng Nai' đều xuất hiện nhưng không được dùng lẫn lộn cho cùng một mốc thời gian?",
        "options": {
          "A": "Vì Văn Miếu Trấn Biên đã bị di dời vị trí vật lý sang khu vực khác năm 2025",
          "B": "Vì vị trí địa lý không đổi, nhưng địa giới hành chính thay đổi qua các mốc 01/07/2025 (NQ 1662/NQ-UBTVQH15) và 30/04/2026 (NQ 30/2026/QH16)",
          "C": "Vì hai tên gọi chỉ hai di tích văn miếu khác nhau ở Đồng Nai",
          "D": "Vì chỉ tên cũ mới có giá trị pháp lý"
        },
        "correct_answer": "B",
        "explanation": "Di tích vẫn tọa lạc trên nền đất cũ, nhưng đơn vị hành chính quản lý thay đổi theo luật định từ 01/07/2025 (hợp nhất thành phường Trấn Biên, bỏ cấp huyện) và từ 30/04/2026 (thành lập thành phố Đồng Nai trực thuộc Trung ương).",
        "points": 20,
        "verification_status": "verified",
        "source_ids": [
          "SRC-04",
          "SRC-05"
        ]
      },
      {
        "id": "Q-14",
        "topic": "Quan sát thực địa kiến trúc",
        "level": "level_4_field_observation",
        "question_type": "open_field_observation",
        "question": "Khi đứng tại khu vực Khuê Văn Các và hồ nước kề bên, hãy quan sát (không chạm vào công trình): sự kết hợp giữa ô cửa sổ tầng trên của Khuê Văn Các và hình khối bờ hồ gợi cho em nhận ra cặp hình học nào và ý nghĩa triết lý của nó?",
        "options": null,
        "correct_answer": null,
        "suggested_reflection": "Học sinh nhận diện được hình tròn của ô cửa sổ sao Khuê (tượng trưng Trời / ánh sáng tri thức) đối ứng với hình vuông của bờ hồ Thiên Quang Tỉnh / Hồ Tịnh Quang (tượng trưng Đất), thể hiện quan niệm hài hòa Âm – Dương / Trời tròn – Đất vuông và sự soi chiếu tri thức.",
        "explanation": "Đây là câu hỏi quan sát thực địa giúp học sinh tự đối chiếu kiến trúc ngoài đời với triết lý không gian văn miếu.",
        "points": 20,
        "verification_status": "corroborated",
        "source_ids": [
          "SRC-06",
          "SRC-11"
        ]
      },
      {
        "id": "Q-15",
        "topic": "Quan sát thực địa & Kiểm chứng thông tin",
        "level": "level_4_field_observation",
        "question_type": "open_field_observation",
        "question": "Trong chuyến tham quan thực tế, hãy quan sát bảng tên tại khu vực hồ nước và mặt trước Nhà thờ chính (chỉ đọc từ lối đi cho phép): tên chính thức đang niêm yết của hồ là gì và em tìm thấy những danh nhân Nam Bộ nào ở gian bên phải hoặc trong Vườn tượng?",
        "options": null,
        "correct_answer": null,
        "suggested_reflection": "Học sinh ghi nhận tên niêm yết thực tế tại chỗ (để đối chiếu giữa 'Hồ Tịnh Quang' và 'Thiên Quang Tỉnh') và kể đúng ít nhất 3 danh nhân Nam Bộ có trong dữ liệu như Võ Trường Toản, Trịnh Hoài Đức, Ngô Nhân Tịnh, Lê Quang Định, Đặng Đức Thuật, Bùi Hữu Nghĩa, Nguyễn Đình Chiểu.",
        "explanation": "Hoạt động rèn kỹ năng tham gia kiểm chứng tư liệu di sản tại thực địa mà vẫn đảm bảo nguyên tắc không xâm phạm hiện vật.",
        "points": 20,
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-08",
          "SRC-16",
          "SRC-18"
        ]
      },
      {
        "id": "Q-16",
        "topic": "Quan sát thực địa Vườn tượng",
        "level": "level_4_field_observation",
        "question_type": "open_field_observation",
        "question": "Tại Vườn tượng danh nhân, hãy đứng quan sát từ lối đi xung quanh pho tượng đá xanh trung tâm: nhân vật đó cầm vật gì trên tay và vì sao nhân vật sống ở thế kỷ XI này lại được đặt giữa các danh nhân văn hóa các thời kỳ sau?",
        "options": null,
        "correct_answer": null,
        "suggested_reflection": "Nhận diện tượng Vua Lý Thái Tổ (974–1028) tay cầm cuộn Chiếu dời đô (1010); suy luận được ý nghĩa đặt nền móng văn hiến Đại Việt từ kinh đô Thăng Long như điểm khởi nguồn nối tiếp tới vùng đất phương Nam.",
        "explanation": "Giúp học sinh liên kết kiến thức lịch sử Việt Nam trung đại với không gian văn hóa Đồng Nai ngay tại hiện trường.",
        "points": 20,
        "verification_status": "verified",
        "source_ids": [
          "SRC-16",
          "SRC-17"
        ]
      }
    ]
  },
  "visitor_information": {
    "opening_hours": {
      "value": "07:00 - 17:00 hàng ngày (ghi nhận từ các trang thông tin du lịch thứ cấp; cần đối chiếu bảng giờ chính thức tại cổng di tích)",
      "verification_status": "corroborated",
      "field_verification_required": true,
      "source_ids": [
        "SRC-21"
      ]
    },
    "operating_days": {
      "value": "Mở cửa các ngày trong tuần (cần xác minh lịch mở cửa khu nội thất/Thư khố vào cuối tuần và ngày lễ)",
      "verification_status": "field_verification_required",
      "source_ids": [
        "SRC-21"
      ]
    },
    "admission_fee": {
      "value": "Miễn phí vé tham quan (ghi nhận từ các nguồn thông tin du lịch; chưa xác minh phụ thu gửi xe nếu có)",
      "verification_status": "corroborated",
      "field_verification_required": true,
      "source_ids": [
        "SRC-21"
      ]
    },
    "management_contact": {
      "managing_unit": "Bảo tàng Đồng Nai (trực thuộc Sở Văn hóa, Thể thao và Du lịch)",
      "phone": null,
      "email": null,
      "official_website": null,
      "verification_status": "unverified",
      "note": "Chưa xác minh số điện thoại trực tiếp và đầu mối đặt lịch đoàn học sinh tại Văn Miếu Trấn Biên từ văn bản chính thức mới nhất.",
      "source_ids": [
        "SRC-09"
      ]
    },
    "facilities_and_accessibility": {
      "parking": {
        "status": "Có thông tin thứ cấp nhắc bãi giữ xe phục vụ cụm Bửu Long – Văn Miếu Trấn Biên trên trục Huỳnh Văn Nghệ / khu vực cổng, nhưng sức chứa, vị trí chính thức của di tích và mức phí chưa được xác minh.",
        "verification_status": "field_verification_required",
        "source_ids": [
          "SRC-15"
        ]
      },
      "restrooms": {
        "status": "Chưa có tư liệu xác minh vị trí và điều kiện sử dụng.",
        "verification_status": "field_verification_required",
        "source_ids": []
      },
      "wheelchair_accessibility": {
        "status": "Chưa có khảo sát độ dốc bậc thềm tại Văn Miếu Môn, Đại Thành Môn và lối vào Bái đường.",
        "verification_status": "field_verification_required",
        "source_ids": []
      },
      "elderly_support": {
        "status": "Chưa có thông tin xác minh về ghế nghỉ dọc tuyến, xe hỗ trợ hoặc lối đi bằng phẳng toàn tuyến.",
        "verification_status": "field_verification_required",
        "source_ids": []
      }
    },
    "photography_and_worship_rules": {
      "summary": "Khu vực ngoài trời thông thường cho phép tham quan, chụp ảnh cảnh quan; khu vực nội tự thờ tự và thời điểm có nghi lễ cần tuân thủ hướng dẫn trực tiếp của nhân viên bảo vệ và biển báo tại chỗ.",
      "verification_status": "field_verification_required",
      "source_ids": []
    }
  },
  "visitor_etiquette": {
    "distinction_note": "Phân tách rõ giữa nội quy cơ sở di tích (cần đối chiếu nguyên văn bảng nội quy tại cổng) và khuyến nghị ứng xử văn minh do nhóm biên soạn nội dung giáo dục đề xuất.",
    "official_site_rules": {
      "verification_status": "field_verification_required",
      "summary": "Các nguồn công khai đều xác nhận Văn Miếu Trấn Biên là Di tích lịch sử cấp Quốc gia và không gian thờ tự trang nghiêm, yêu cầu trang phục lịch sự, giữ gìn vệ sinh và không xâm hại cảnh quan – hiện vật; tuy nhiên nguyên văn bảng nội quy niêm yết tại cổng cần khảo sát thực địa.",
      "items": [
        "Mặc trang phục kín đáo, gọn gàng, phù hợp thuần phong mỹ tục khi vào khu vực thờ tự.",
        "Không viết vẽ lên công trình, không bẻ cành, giẫm lên thảm cỏ hoặc xâm hại hiện vật, tượng đá.",
        "Tuân thủ quy định an toàn phòng cháy chữa cháy và hướng dẫn thắp hương tại khu vực được phép.",
        "Tuân thủ hướng dẫn của nhân viên quản lý di tích về khu vực hạn chế và chụp ảnh."
      ],
      "source_ids": [
        "SRC-02",
        "SRC-18",
        "SRC-21"
      ]
    },
    "editorial_recommendations": {
      "verification_status": "verified",
      "summary": "Khuyến nghị ứng xử dành cho học sinh và khách tự tham quan bằng thiết bị số:",
      "items": [
        "Giữ gìn vệ sinh: Không xả rác trong khuôn viên hồ nước, vườn tượng và bãi cỏ; chủ động mang theo chai nước cá nhân có nắp đậy.",
        "Tôn trọng không gian thờ tự và nghi lễ: Tắt chuông điện thoại hoặc chuyển sang chế độ im lặng khi bước qua Đại Thành Môn; dùng tai nghe khi nghe audio guide trong khu vực Bái đường.",
        "Bảo vệ hiện vật và tượng đá: Chỉ quan sát bằng mắt, tuyệt đối không sờ tay lên mặt văn bia, cột gỗ sơn son thếp vàng hay leo lên bệ tượng đá xanh.",
        "Chụp ảnh văn minh: Không dùng đèn flash mạnh hướng thẳng vào ban thờ, không đứng chắn lối đi của người đang dâng hương và chỉ chụp ảnh ở khu vực không có biển cấm.",
        "Giữ gìn trật tự và tôn trọng người khác: Đi theo nhóm gọn gàng, trao đổi với âm lượng vừa đủ nghe khi làm nhiệm vụ học tập thực địa."
      ],
      "source_ids": []
    }
  },
  "sources": [
    {
      "source_id": "SRC-01",
      "title": "Dữ liệu nền EMBEDDED_DATA (data/tran-bien.json nhúng trong app.js) & LUU-Y-DON-VI-HANH-CHINH.md",
      "author_or_agency": "Nhóm dự án Di sản số và văn hóa số Đồng Nai",
      "source_type": "Tài liệu đầu vào nội bộ dự án",
      "url": null,
      "url_note": "Tệp cục bộ trong workspace dự án (app.js dòng 11-178 và LUU-Y-DON-VI-HANH-CHINH.md).",
      "published_date": "2026",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Tên dự án Di sản số và văn hóa số",
        "Đối tượng học sinh lớp 10",
        "5 liên kết ảnh Wikimedia Commons ban đầu",
        "Chuỗi quy ước địa danh hành chính của dự án"
      ],
      "reliability_level": "medium_requires_external_verification",
      "notes": "Không dùng làm nguồn xác minh duy nhất cho sự kiện lịch sử; mọi khẳng định lịch sử, pháp lý và hành chính đều đã được đối chiếu chéo với nguồn ngoài."
    },
    {
      "source_id": "SRC-02",
      "title": "Quyết định số 2894/QĐ-BVHTTDL về việc xếp hạng di tích quốc gia Di tích lịch sử Văn miếu Trấn Biên (được dẫn trên Báo Đồng Nai và VietnamPlus)",
      "author_or_agency": "Bộ Văn hóa, Thể thao và Du lịch (Bộ trưởng Nguyễn Ngọc Thiện ký)",
      "source_type": "Văn bản pháp lý nhà nước (được trích dẫn qua báo chí chính thống)",
      "url": "https://baodongnai.com.vn",
      "url_note": "Cổng thông tin Báo Đồng Nai; số quyết định 2894/QĐ-BVHTTDL ngày 18/08/2016 được nhiều cơ quan báo chí xác nhận chéo (VietnamPlus, Báo Đồng Nai, Ashui).",
      "published_date": "2016-08-18",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Ngày xếp hạng 18/08/2016",
        "Số văn bản 2894/QĐ-BVHTTDL",
        "Loại hình Di tích lịch sử cấp Quốc gia"
      ],
      "reliability_level": "high",
      "notes": "Nguồn pháp lý then chốt xác nhận cấp xếp hạng."
    },
    {
      "source_id": "SRC-03",
      "title": "Thông tin xếp hạng Di tích lịch sử quốc gia Văn miếu Trấn Biên (2894/QĐ-BVHTTDL)",
      "author_or_agency": "Thông tấn xã Việt Nam (VietnamPlus)",
      "source_type": "Báo chí chính thống / Cơ quan thông tấn nhà nước",
      "url": "https://www.vietnamplus.vn",
      "url_note": "Cổng chính thức của VietnamPlus (không tự suy đoán đường dẫn bài viết chi tiết ngoài kết quả tìm kiếm).",
      "published_date": "2016",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Xác nhận chéo Quyết định số 2894/QĐ-BVHTTDL",
        "Địa điểm trước 01/07/2025 thuộc phường Bửu Long, TP. Biên Hòa, tỉnh Đồng Nai"
      ],
      "reliability_level": "high",
      "notes": "Nguồn đối chiếu độc lập cho SRC-02."
    },
    {
      "source_id": "SRC-04",
      "title": "Nghị quyết số 1662/NQ-UBTVQH15 về việc sắp xếp các đơn vị hành chính cấp xã của tỉnh Đồng Nai năm 2025",
      "author_or_agency": "Ủy ban Thường vụ Quốc hội khóa XV",
      "source_type": "Văn bản pháp luật",
      "url": "https://chinhphu.vn",
      "url_note": "Đăng tải trên Cổng TTĐT Chính phủ, Cổng TTĐT Đồng Nai (dongnai.gov.vn) và TTXVN.",
      "published_date": "2025-06-16",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Ngày ban hành 16/06/2025, bộ máy hành chính mới vận hành từ 01/07/2025",
        "Thành lập Phường Trấn Biên từ 6 phường cũ (Bửu Long, Quang Vinh, Trung Dũng, Thống Nhất, Hiệp Hòa, An Bình)",
        "Bỏ cấp huyện, tổng 95 ĐVHC cấp xã (giai đoạn đầu 72 xã và 23 phường)"
      ],
      "reliability_level": "high",
      "notes": "Văn bản gốc xác minh mốc hành chính giai đoạn 01/07/2025."
    },
    {
      "source_id": "SRC-05",
      "title": "Nghị quyết số 30/2026/QH16 về việc thành lập thành phố Đồng Nai trực thuộc Trung ương và Nghị quyết số 237/NQ-UBTVQH16 về thành lập 10 phường",
      "author_or_agency": "Quốc hội khóa XVI và Ủy ban Thường vụ Quốc hội khóa XVI",
      "source_type": "Văn bản pháp luật",
      "url": "https://chinhphu.vn",
      "url_note": "Đăng tải trên Cổng TTĐT Chính phủ, Báo Sài Gòn Giải Phóng, Tuổi Trẻ, Lao Động.",
      "published_date": "2026-04-24",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "NQ 30/2026/QH16 ngày 24/04/2026 (hiệu lực 30/04/2026) thành lập Thành phố Đồng Nai",
        "NQ 237/NQ-UBTVQH16 ngày 14/04/2026 (hiệu lực 30/04/2026) nâng cấp 10 xã lên phường",
        "Địa chỉ hiện hành của di tích: Phường Trấn Biên, thành phố Đồng Nai"
      ],
      "reliability_level": "high",
      "notes": "Văn bản pháp lý xác minh địa giới hiện hành tính đến 01/12/2026."
    },
    {
      "source_id": "SRC-06",
      "title": "Văn miếu Trấn Biên — Wikipedia tiếng Việt",
      "author_or_agency": "Cộng đồng biên tập Wikipedia tiếng Việt",
      "source_type": "Bách khoa toàn thư mở (nguồn thứ cấp tổng hợp)",
      "url": "https://vi.wikipedia.org/wiki/V%C4%83n_mi%E1%BA%BFu_Tr%E1%BA%A5n_Bi%C3%AAn",
      "url_note": "URL trực tiếp đã xác minh qua kết quả tìm kiếm.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Khởi dựng năm 1715 bởi Trấn thủ Nguyễn Phan Long và Ký lục Phạm Khánh Đức theo lệnh chúa Nguyễn Phúc Chu",
        "Các mốc 1794, 1852, 1861",
        "Khởi công phục dựng 09/12/1998, khánh thành 14/02/2002",
        "Hồ Tịnh Quang / Thiên Quang Tỉnh, danh nhân thờ tự và hiện vật 18 kg đất – 18 lít nước Đền Hùng (chưa ghi rõ năm rước)"
      ],
      "reliability_level": "medium_corroborated",
      "notes": "Đã đối chiếu chéo với dongnai.gov.vn, vnanet.vn, tuoitre.vn và qdnd.vn."
    },
    {
      "source_id": "SRC-07",
      "title": "Thông tin lịch sử Văn miếu Trấn Biên trên Thông tấn xã Việt Nam (vnanet.vn)",
      "author_or_agency": "Thông tấn xã Việt Nam",
      "source_type": "Cơ quan thông tấn nhà nước",
      "url": "https://vnanet.vn",
      "url_note": "Cổng thông tin của TTXVN.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Năm 1715, chúa Nguyễn Phúc Chu giao Nguyễn Phan Long và Phạm Khánh Đức xây dựng",
        "Văn bia do GS. Vũ Khiêu biên soạn",
        "18 kg đất và 18 lít nước từ Đền Hùng tượng trưng 18 đời Vua Hùng",
        "Mái ngói lưu ly màu xanh ngọc"
      ],
      "reliability_level": "high",
      "notes": "Nguồn báo chí nhà nước có độ tin cậy cao."
    },
    {
      "source_id": "SRC-08",
      "title": "Hệ thống bài viết giới thiệu Di tích Văn miếu Trấn Biên trên Cổng Thông tin điện tử tỉnh Đồng Nai",
      "author_or_agency": "Cổng Thông tin điện tử Đồng Nai",
      "source_type": "Cơ quan chính quyền địa phương",
      "url": "https://dongnai.gov.vn",
      "url_note": "Cổng thông tin chính thức địa phương.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Khởi dựng 1715, phá hủy 1861, phục dựng 09/12/1998 – 14/02/2002",
        "Các hạng mục: Văn Miếu Môn, Nhà bia (GS. Vũ Khiêu), Khuê Văn Các, Bái đường, Vườn tượng danh nhân khánh thành 22/09/2015",
        "Diện tích trung tâm ~2 ha, quy hoạch tổng thể gần 15 ha"
      ],
      "reliability_level": "high",
      "notes": "Một bài tổng hợp trên cổng có gộp cách gọi 'tả vu và hữu vu' bên trong mô tả Bái đường; đã đối chiếu với nguồn khác để tách rõ Bái đường và hai dãy Tả – Hữu vu."
    },
    {
      "source_id": "SRC-09",
      "title": "Quyết định chuyển giao Khu di tích Văn miếu Trấn Biên về Bảo tàng Đồng Nai (1798/QĐ-UBND ngày 14/07/2022 và 2838/QĐ-UBND ngày 18/10/2022)",
      "author_or_agency": "UBND tỉnh Đồng Nai / Cổng TTĐT Đồng Nai & Cục Du lịch Quốc gia Việt Nam",
      "source_type": "Văn bản quản lý hành chính địa phương",
      "url": "https://dongnai.gov.vn",
      "url_note": "Thông tin đăng tải trên dongnai.gov.vn và vietnamtourism.gov.vn.",
      "published_date": "2022-10-18",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Đơn vị trực tiếp quản lý từ năm 2022 là Bảo tàng Đồng Nai (thuộc Sở VHTTDL)",
        "Chuyển giao từ Công ty TNHH MTV Đầu tư phát triển Bửu Long / Chi nhánh Trung tâm Văn miếu Trấn Biên"
      ],
      "reliability_level": "high",
      "notes": "Xác minh cơ quan quản lý hiện tại."
    },
    {
      "source_id": "SRC-10",
      "title": "Bài viết về lịch sử Văn miếu Trấn Biên và tư liệu Gia Định thành thông chí, Đại Nam nhất thống chí",
      "author_or_agency": "Báo Tuổi Trẻ / Thư viện Đồng Nai / Đài Tiếng nói Việt Nam (VOV)",
      "source_type": "Báo chí chính thống và thư viện địa phương",
      "url": "https://tuoitre.vn",
      "url_note": "Cổng báo Tuổi Trẻ; đồng xác nhận trên thuviendongnai.gov.vn và vovworld.vn.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Địa danh cổ thôn Tân Lại, tổng Phước Dinh (hoặc Phước Vĩnh), huyện Phước Chánh",
        "Đợt phục dựng 09/12/1998 dựa trên Gia Định thành thông chí và Đại Nam nhất thống chí",
        "Tài liệu diện tích phục dựng và mở rộng"
      ],
      "reliability_level": "high",
      "notes": "Nguồn báo chí và thư viện tỉnh."
    },
    {
      "source_id": "SRC-11",
      "title": "Hệ thống bài viết về kiến trúc, không gian thờ tự và văn hóa Văn miếu Trấn Biên",
      "author_or_agency": "Đài Tiếng nói Việt Nam (VOV / VOVWorld) & Báo Nhân Dân & Báo Quân khu 7",
      "source_type": "Báo chí chính thống",
      "url": "https://vov.vn",
      "url_note": "Cổng VOV, cùng sự đối chiếu từ nhandan.vn và baoquankhu7.vn.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Bố cục trục đối xứng Bắc – Nam, ngói lưu ly xanh ngọc",
        "Khuê Văn Các 2 tầng, mô phỏng Khuê Văn Các Hà Nội (nguồn VOV mô tả 2 tầng, 3 tầng mái)",
        "Tả vu – Hữu vu gồm Nhà Đề danh – Nhà truyền thống, Thư khố, Văn vật khố",
        "Phân bố danh nhân trong gian giữa, gian tả và gian hữu Nhà thờ chính"
      ],
      "reliability_level": "high",
      "notes": "Nguồn báo chí trung ương và lực lượng vũ trang."
    },
    {
      "source_id": "SRC-12",
      "title": "Bài viết về lịch sử trùng tu 1852 và biến cố phá hủy năm 1861 tại Văn miếu Trấn Biên",
      "author_or_agency": "Báo Quân đội Nhân dân (qdnd.vn)",
      "source_type": "Báo chí chính thống",
      "url": "https://www.qdnd.vn",
      "url_note": "Cổng Báo Quân đội Nhân dân.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Đợt trùng tu lần hai năm 1852",
        "Thực dân Pháp phá hủy hoàn toàn năm 1861",
        "Danh nhân Võ Trường Toản trong vườn tượng và không gian tôn vinh"
      ],
      "reliability_level": "high",
      "notes": "Xác nhận chéo các mốc thế kỷ XIX."
    },
    {
      "source_id": "SRC-13",
      "title": "Bài viết về trùng tu Văn miếu Trấn Biên thời chúa Nguyễn Ánh và vua Tự Đức",
      "author_or_agency": "VOVWorld / Báo Thanh Tra",
      "source_type": "Báo chí chính thống",
      "url": "https://vovworld.vn",
      "url_note": "Cổng VOVWorld; đối chiếu thêm trên thanhtra.com.vn.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Trùng tu năm 1794 (Giáp Dần) và năm 1852 thời Tự Đức",
        "Các hạng mục xưa như Đại Thành điện, Đại Thành môn, Thần miếu, Dục Thánh từ, gác Khuê Văn"
      ],
      "reliability_level": "high",
      "notes": "Nguồn báo chí đối ngoại quốc gia."
    },
    {
      "source_id": "SRC-14",
      "title": "Gia Định thành thông chí (bản trích dẫn về Văn miếu Trấn Biên năm 1794)",
      "author_or_agency": "Trịnh Hoài Đức (được dẫn lại trong các tài liệu lịch sử và giáo dục)",
      "source_type": "Địa chí cổ (tiếp cận gián tiếp qua nguồn thứ cấp)",
      "url": null,
      "url_note": "Tác phẩm cổ thế kỷ XIX; được trích dẫn lại trên cvdvn.net, thanhtra.com.vn và mocban.vn.",
      "published_date": "Thế kỷ XIX",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Năm Giáp Dần 1794 chúa Nguyễn Ánh sai Lễ bộ Nguyễn Hồng Đô (hoặc Nguyễn Đô) trùng tu Văn miếu Trấn Biên",
        "Danh sách hạng mục năm 1794 gồm Đại Thành điện, cửa Đại Thành, Thần miếu, Dục Thánh từ, gác Khuê Văn, nhà Sùng Văn, nhà Duy Lễ"
      ],
      "reliability_level": "medium_corroborated",
      "notes": "Tiếp cận gián tiếp qua trích dẫn; có biến thể tên người giám đốc trùng tu là Nguyễn Hồng Đô vs Nguyễn Đô."
    },
    {
      "source_id": "SRC-15",
      "title": "Hệ thống bài viết địa phương trên Báo Đồng Nai và Thư viện Đồng Nai",
      "author_or_agency": "Báo Đồng Nai / Thư viện tỉnh Đồng Nai",
      "source_type": "Báo chí và cơ quan văn hóa địa phương",
      "url": "https://baodongnai.com.vn",
      "url_note": "Cổng Báo Đồng Nai và Thư viện Đồng Nai (thuviendongnai.gov.vn).",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Nội dung văn bia 8 phần của GS. Vũ Khiêu",
        "Danh nhân thờ phụng tại Bái đường",
        "Tuyến đường Huỳnh Văn Nghệ / khu vực Bửu Long và bãi đỗ xe cụm du lịch"
      ],
      "reliability_level": "high",
      "notes": "Nguồn thông tin địa phương."
    },
    {
      "source_id": "SRC-16",
      "title": "Khánh thành Vườn tượng danh nhân văn hóa tại Văn miếu Trấn Biên",
      "author_or_agency": "Cục Du lịch Quốc gia Việt Nam (vietnamtourism.gov.vn)",
      "source_type": "Cơ quan quản lý nhà nước về du lịch",
      "url": "https://vietnamtourism.gov.vn",
      "url_note": "Cổng thông tin Cục Du lịch Quốc gia Việt Nam.",
      "published_date": "2015-09",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "13 bức tượng đá xanh gồm tượng trung tâm Vua Lý Thái Tổ (cao trên 7,5 m, cầm Chiếu dời đô) và 12 danh nhân",
        "Danh sách đầy đủ 12 danh nhân trong vườn tượng",
        "Quy mô khu vườn 2 đến hơn 3 ha, khởi công tháng 04/2014"
      ],
      "reliability_level": "high",
      "notes": "Nguồn nhà nước xác minh cấu trúc Vườn tượng 2015."
    },
    {
      "source_id": "SRC-17",
      "title": "Thông tin nguồn vốn xã hội hóa và phong trào Kế hoạch nhỏ xây dựng Vườn tượng danh nhân",
      "author_or_agency": "Báo Thanh Niên & Báo Đồng Nai",
      "source_type": "Báo chí chính thống",
      "url": "https://thanhnien.vn",
      "url_note": "Cổng Báo Thanh Niên và Báo Đồng Nai.",
      "published_date": "2015-09",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Chất liệu đá xanh nguyên khối Bửu Long",
        "Đóng góp kinh phí từ xã hội hóa và phong trào Kế hoạch nhỏ của học sinh, thiếu nhi"
      ],
      "reliability_level": "high",
      "notes": "Xác nhận nguồn lực cộng đồng trong Vườn tượng."
    },
    {
      "source_id": "SRC-18",
      "title": "Tư liệu học thuật và tham khảo về danh sách thờ tự tại Bái đường Văn miếu Trấn Biên",
      "author_or_agency": "Cổng tư liệu Trường ĐH Sư phạm TP.HCM (hcm.edu.vn) & Trường ĐH An Giang (agu.edu.vn)",
      "source_type": "Tài liệu giáo dục đại học",
      "url": null,
      "url_note": "Trích dẫn từ kết quả tìm kiếm trên hcm.edu.vn và agu.edu.vn.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Chi tiết phân chia gian giữa, gian tả (danh nhân cả nước) và gian hữu (danh nhân Nam Bộ)",
        "Danh sách nhân vật như Chu Văn An, Nguyễn Trãi, Nguyễn Bỉnh Khiêm, Lê Quý Đôn, Nguyễn Du, Võ Trường Toản, Đặng Đức Thuật, Trịnh Hoài Đức, Ngô Nhơn Tịnh, Lê Quang Định, Bùi Hữu Nghĩa, Nguyễn Đình Chiểu",
        "Yêu cầu trang phục nghiêm trang khi tham quan"
      ],
      "reliability_level": "medium_corroborated",
      "notes": "Đã đối chiếu khớp với danh sách 12 danh nhân trên vietnamtourism.gov.vn."
    },
    {
      "source_id": "SRC-19",
      "title": "File:Nhà thờ chính Văn miếu Trấn Biên.jpg",
      "author_or_agency": "Bùi Thụy Đào Nguyên (Wikimedia Commons)",
      "source_type": "Kho tư liệu hình ảnh mở",
      "url": "https://commons.wikimedia.org/wiki/File:Nh%C3%A0_th%E1%BB%9D_ch%C3%ADnh_V%C4%83n_mi%E1%BA%BFu_Tr%E1%BA%A5n_Bi%C3%AAn.jpg",
      "url_note": "Trang mô tả gốc trên Wikimedia Commons.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Hình ảnh Nhà thờ chính nhìn qua hồ Tịnh Quang",
        "Giấy phép CC BY-SA 3.0"
      ],
      "reliability_level": "high",
      "notes": "Ảnh xác thực của Văn Miếu Trấn Biên."
    },
    {
      "source_id": "SRC-20",
      "title": "Loạt ảnh File:Văn Miếu Trấn Biên Đồng Nai, ngày 27 tháng 9 năm 2019 (3–6).jpg",
      "author_or_agency": "Phương Huy (Wikimedia Commons)",
      "source_type": "Kho tư liệu hình ảnh mở",
      "url": "https://commons.wikimedia.org/wiki/Category:V%C4%83n_mi%E1%BA%BFu_Tr%E1%BA%A5n_Bi%C3%AAn",
      "url_note": "Danh mục Văn miếu Trấn Biên trên Wikimedia Commons.",
      "published_date": "2019-09-27",
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "4 ảnh kiến trúc và cảnh quan Văn Miếu Trấn Biên độ phân giải 2048x1152",
        "Giấy phép CC BY-SA 4.0"
      ],
      "reliability_level": "high",
      "notes": "Chú ý: Category Commons chứa cả ảnh khác như 2019 (9), (10) và 11-5-2025 nhưng không sử dụng File:Văn Miếu Môn.jpg vì tệp đó thuộc Văn Miếu Hà Nội."
    },
    {
      "source_id": "SRC-21",
      "title": "Thông tin giờ mở cửa và vé tham quan Văn miếu Trấn Biên trên các cổng du lịch",
      "author_or_agency": "Các nguồn thông tin du lịch (Mia.vn, Ongvove, Intour)",
      "source_type": "Nguồn thứ cấp du lịch",
      "url": null,
      "url_note": "Tổng hợp nhiều trang hướng dẫn du lịch độc lập.",
      "published_date": null,
      "accessed_date": "2026-12-01",
      "supported_claims": [
        "Giờ mở cửa tham khảo 07:00 – 17:00",
        "Miễn phí vé tham quan",
        "Hướng dẫn giữ trang phục lịch sự"
      ],
      "reliability_level": "low_secondary_requires_field_check",
      "notes": "Chỉ đưa vào ở mức tham khảo có gắn nhãn cần xác minh thực địa (field_verification_required)."
    },
    {
      "source_id": "SRC-22",
      "title": "Văn miếu hơn 300 năm ở Nam Bộ",
      "author_or_agency": "VnExpress — Huỳnh Nhi",
      "source_type": "Báo chí chính thống",
      "url": "https://vnexpress.net/van-mieu-hon-300-nam-o-nam-bo-4197951.html",
      "url_note": "Phóng sự ảnh kiến trúc Văn Miếu Trấn Biên trên VnExpress.",
      "published_date": "2020-11-27",
      "accessed_date": "2026-12-06",
      "supported_claims": [
        "Ảnh Cổng Tam quan Văn Miếu Môn (IMG-02)",
        "Ảnh Nhà bia truyền thống Trấn Biên – Đồng Nai (IMG-04)",
        "Ảnh Hồ Tịnh Quang, Đại Thành Môn và Nhà thờ chính (IMG-06)",
        "Ảnh nội thất gian thờ Chủ tịch Hồ Chí Minh tại Nhà thờ chính (IMG-07)"
      ],
      "reliability_level": "high",
      "notes": "Nguồn ảnh chính thức từ VnExpress (người chụp: Huỳnh Nhi)."
    },
    {
      "source_id": "SRC-23",
      "title": "Thăm Văn Miếu Trấn Biên hơn 300 năm tuổi",
      "author_or_agency": "VOV.VN (Đài Tiếng nói Việt Nam) — CTV Hà Thành",
      "source_type": "Báo chí chính thống",
      "url": "https://vov.vn/du-lich/anh-cua-ban/tham-van-mieu-tran-bien-hon-300-nam-tuoi-871081.vov",
      "url_note": "Bộ ảnh kiến trúc và không gian trưng bày tại Văn Miếu Trấn Biên trên VOV.VN.",
      "published_date": "2021-07",
      "accessed_date": "2026-12-06",
      "supported_claims": [
        "Ảnh Khuê Văn Các Văn Miếu Trấn Biên (IMG-03)",
        "Ảnh bia chữ 'Văn' trong nhà Thư khố (IMG-08)"
      ],
      "reliability_level": "high",
      "notes": "Nguồn ảnh chính thức từ VOV.VN (người chụp: CTV Hà Thành)."
    },
    {
      "source_id": "SRC-24",
      "title": "Đồng Nai phát huy giá trị các công trình tại Văn miếu Trấn Biên",
      "author_or_agency": "Cổng Thông tin điện tử Bộ Văn hóa, Thể thao và Du lịch — L.Na",
      "source_type": "Cổng thông tin cơ quan nhà nước",
      "url": "https://bvhttdl.gov.vn/dong-nai-phat-huy-gia-tri-cac-cong-trinh-tai-van-mieu-tran-bien-20250225091445646.htm",
      "url_note": "Bài viết và ảnh Vườn tượng danh nhân văn hóa Trấn Biên trên cổng thông tin Bộ VHTTDL.",
      "published_date": "2025-02-25",
      "accessed_date": "2026-12-06",
      "supported_claims": [
        "Ảnh Vườn tượng danh nhân văn hóa Trấn Biên (IMG-09)"
      ],
      "reliability_level": "high",
      "notes": "Nguồn ảnh chính thức từ Cổng TTĐT Bộ VHTTDL (người chụp: L.Na)."
    },
    {
      "source_id": "SRC-25",
      "title": "Nghìn người dự lễ Tết Thầy",
      "author_or_agency": "VnExpress — Trung Tuyến",
      "source_type": "Báo chí chính thống",
      "url": "https://vnexpress.net/nghin-nguoi-du-le-tet-thay-4047087.html",
      "url_note": "Tin và ảnh hoạt động Lễ Tết Thầy cho học sinh tại Văn Miếu Trấn Biên.",
      "published_date": "2020-01-27",
      "accessed_date": "2026-12-06",
      "supported_claims": [
        "Ảnh Lễ Tết Thầy cho học sinh tại sân hành lễ Văn Miếu Trấn Biên (IMG-10)"
      ],
      "reliability_level": "high",
      "notes": "Nguồn ảnh chính thức từ VnExpress (người chụp: Trung Tuyến)."
    }
  ],
  "research_notes": {
    "unresolved_or_conflicting_points": [
      {
        "topic": "Tổng diện tích khuôn viên di tích",
        "conflict_detail": "Các nguồn ghi nhận số liệu khác nhau: khu vực trung tâm 2 ha; tổng khuôn viên giai đoạn phục dựng gần 5 ha hoặc hơn 9 ha; tổng quy hoạch toàn khu gần 15 ha (trong đó Vườn tượng danh nhân chiếm khoảng 2 đến hơn 3 ha).",
        "status": "conflicting_sources",
        "resolution_guidance": "Trình bày rõ phạm vi từng khu vực (lõi trung tâm 2 ha vs quy hoạch tổng thể gần 15 ha) và kiểm chứng hồ sơ quy hoạch tại Bảo tàng Đồng Nai."
      },
      {
        "topic": "Tên tổng hành chính năm 1715",
        "conflict_detail": "Phần lớn nguồn ghi 'thôn Tân Lại, tổng Phước Dinh, huyện Phước Chánh', một số nguồn thứ cấp ghi 'tổng Phước Vĩnh'.",
        "status": "conflicting_sources",
        "resolution_guidance": "Ghi chính là tổng Phước Dinh và chú thích biến thể tổng Phước Vĩnh theo tư liệu đối chiếu."
      },
      {
        "topic": "Tên gọi Hồ Tịnh Quang và Thiên Quang Tỉnh",
        "conflict_detail": "Các bài viết và chú thích ảnh dùng 'Hồ Tịnh Quang', trong khi một số bài thuyết minh dùng 'Thiên Quang Tỉnh' hoặc tách hồ cảnh quan với giếng vuông trước Đại Thành Môn.",
        "status": "conflicting_sources",
        "resolution_guidance": "Khảo sát thực địa bảng tên chính thức gắn tại khu vực hồ."
      },
      {
        "topic": "Tên vị quan giám đốc trùng tu năm 1794",
        "conflict_detail": "Các trích dẫn Gia Định thành thông chí ghi 'Lễ bộ Nguyễn Hồng Đô', một số bản chép gọn là 'Nguyễn Đô'.",
        "status": "conflicting_sources",
        "resolution_guidance": "Ghi cả hai cách chép và đối chiếu bản dịch chuẩn Gia Định thành thông chí."
      },
      {
        "topic": "Cấu trúc mái và vật liệu trụ Khuê Văn Các",
        "conflict_detail": "Báo chí (VOV) và dữ liệu cũ mô tả '2 tầng, 3 tầng mái gỗ', trong khi một số tài liệu khác ghi trụ tầng dưới bằng gỗ hoặc bê tông sơn giả gỗ.",
        "status": "field_verification_required",
        "resolution_guidance": "Quan sát trực tiếp số tầng mái và vật liệu cột tầng trệt khi khảo sát thực địa."
      },
      {
        "topic": "Thời điểm rước 18 kg đất và 18 lít nước từ Đền Hùng",
        "conflict_detail": "Sự hiện diện và ý nghĩa tượng trưng 18 đời Vua Hùng được xác nhận từ TTXVN và Wikipedia, nhưng năm chính xác thực hiện nghi lễ thỉnh về Văn Miếu Trấn Biên không có trong các nguồn đã tra cứu.",
        "status": "unverified",
        "resolution_guidance": "Không gán năm giả; cần hỏi Ban quản lý di tích hoặc kiểm tra bảng chú thích cạnh hiện vật."
      },
      {
        "topic": "Vị trí tấm bia 'Hiền tài là nguyên khí của quốc gia'",
        "conflict_detail": "Một số tài liệu học tập nhắc tới bia khắc câu nói này trước Nhà thờ chính, trong khi nguồn chính thống nhấn mạnh bài văn bia của GS. Vũ Khiêu tại Nhà bia truyền thống.",
        "status": "field_verification_required",
        "resolution_guidance": "Kiểm tra trực tiếp số lượng và nội dung các tấm bia đá hiện hữu trong sân nội tự."
      },
      {
        "topic": "Cảnh báo nhầm ảnh Wikimedia Commons",
        "conflict_detail": "Tệp File:Văn Miếu Môn.jpg trên Wikimedia Commons thực chất là cổng Văn Miếu – Quốc Tử Giám Hà Nội, không phải Văn Miếu Trấn Biên.",
        "status": "verified",
        "resolution_guidance": "Tuyệt đối loại bỏ khỏi thư viện ảnh Văn Miếu Trấn Biên."
      }
    ],
    "changes_from_input_file": [
      "Bổ sung số quyết định và ngày xếp hạng Di tích cấp Quốc gia: Quyết định 2894/QĐ-BVHTTDL ngày 18/08/2016.",
      "Bổ sung tên tổng hành chính năm 1715 (tổng Phước Dinh) và hai vị quan trực tiếp xây dựng (Trấn thủ Nguyễn Phan Long, Ký lục Phạm Khánh Đức).",
      "Bổ sung chi tiết đợt trùng tu năm 1794 (Lễ bộ Nguyễn Hồng Đô, các hạng mục cổ) và năm phục dựng chính xác (09/12/1998 – 14/02/2002).",
      "Bổ sung hạng mục lớn bị thiếu trong file cũ: Vườn tượng danh nhân văn hóa (22/09/2015, 13 tượng đá xanh Bửu Long, đóng góp Kế hoạch nhỏ).",
      "Bổ sung thông tin chuyển giao quản lý về Bảo tàng Đồng Nai (QĐ 1798/QĐ-UBND và 2838/QĐ-UBND năm 2022).",
      "Chuẩn hóa chuỗi thay đổi hành chính 3 mốc (trước 01/07/2025 -> từ 01/07/2025 -> từ 30/04/2026) kèm NQ 237/NQ-UBTVQH16 bên cạnh NQ 1662/NQ-UBTVQH15 và NQ 30/2026/QH16.",
      "Mở rộng từ 1 bài thuyết minh và 2 câu quiz lên hệ thống đầy đủ 12 module phục vụ học tập trải nghiệm, NFC/QR và audio guide."
    ]
  },
  "field_verification_checklist": [
    {
      "id": "FVC-01",
      "priority": "high",
      "target": "Bản đồ tuyến đi, khoảng cách và tọa độ gắn thẻ NFC/QR",
      "action": "Đo đạc vị trí thực tế từng công trình, vẽ sơ đồ mặt bằng chuẩn xác và xác định lối đi an toàn giữa các điểm dừng trước khi công bố bản đồ tương tác."
    },
    {
      "id": "FVC-02",
      "priority": "high",
      "target": "Hồ sơ thông tin vận hành tại cổng di tích",
      "action": "Xác minh trực tiếp giờ mở cửa chính thức (có nghỉ trưa hay mở lễ Tết không), tên cơ quan quản lý cập nhật sau 30/04/2026, số điện thoại liên hệ đoàn học sinh, bãi đỗ xe, nhà vệ sinh và lối tiếp cận xe lăn."
    },
    {
      "id": "FVC-03",
      "priority": "high",
      "target": "Nội quy tham quan và quy định chụp ảnh",
      "action": "Chụp lại bảng nội quy chính thức niêm yết tại cổng và khu vực Bái đường để cập nhật chính xác mục official_site_rules."
    },
    {
      "id": "FVC-04",
      "priority": "medium",
      "target": "Đối chiếu tên gọi và văn bia thực địa",
      "action": "Kiểm tra bảng tên chính thức của Hồ Tịnh Quang / Thiên Quang Tỉnh, kiểm tra bia 'Hiền tài là nguyên khí của quốc gia', nội dung đại tự trên Văn Miếu Môn và Đại Thành Môn, danh sách đầy đủ bài vị trong Bái đường."
    },
    {
      "id": "FVC-05",
      "priority": "medium",
      "target": "Chi tiết vật liệu Khuê Văn Các và hiện vật Đền Hùng",
      "action": "Xác nhận vật liệu trụ tầng trệt Khuê Văn Các (gỗ hay bê tông sơn giả gỗ), số tầng mái thực tế và năm rước 18 kg đất, 18 lít nước Đền Hùng."
    },
    {
      "id": "FVC-06",
      "priority": "medium",
      "target": "Bổ sung ảnh tư liệu lịch sử hoặc ảnh tự chụp thực địa góc chi tiết còn lại",
      "action": "Đã thay thế 3 ảnh trùng lặp và bổ sung thêm ảnh các công trình chính từ VnExpress, VOV.VN và Cổng TTĐT Bộ VHTTDL (IMG-01 đến IMG-10). Khi khảo sát thực địa, có thể liên hệ Bảo tàng Đồng Nai xin thêm ảnh tư liệu phục dựng 1998–2002 hoặc chụp bổ sung khu Khổng Tử và Văn vật khố."
    }
  ]
};
