import type { Locale } from '../types/jewelry';

export const UI_COPY: Record<
  Locale,
  {
    topBar: {
      notice: string;
      bookLink: string;
    };
    nav: {
      home: string;
      catalog: string;
      about: string;
      blog: string;
      reviews: string;
      cartBtn: string;
    };
    home: {
      kicker: string;
      heroTitle: string;
      heroSubtitle: string;
      heroCtaPrimary: string;
      heroCtaSecondary: string;
      categoriesHeading: string;
      categoriesSub: string;
      featuredHeading: string;
      featuredSub: string;
      viewAllCatalog: string;
      atelierHeading: string;
      atelierBody: string;
      atelierCta: string;
      proofHeading: string;
      proofSub: string;
      blogHeading: string;
      blogCta: string;
      consultBannerTitle: string;
      consultBannerDesc: string;
      consultBannerBtn: string;
    };
    catalog: {
      title: string;
      subtitle: string;
      sampleNotice: string;
      searchPlaceholder: string;
      filterCategory: string;
      filterStyle: string;
      filterMaterial: string;
      filterMetalColor: string;
      filterCollection: string;
      filterPrice: string;
      allOption: string;
      priceRanges: {
        all: string;
        under20: string;
        from20to50: string;
        from50to100: string;
        over100: string;
      };
      sortLabel: string;
      sortOptions: {
        featured: string;
        priceAsc: string;
        priceDesc: string;
        newest: string;
      };
      resetFilters: string;
      resultsCount: string;
      emptyTitle: string;
      emptyDesc: string;
      configureBtn: string;
      zaloQuickBtn: string;
      fromPrice: string;
    };
    pdp: {
      backToCatalog: string;
      sampleTag: string;
      totalEstimated: string;
      priceNote: string;
      bookConsultBtn: string;
      addToCartBtn: string;
      addedFeedback: string;
      zaloNowBtn: string;
      messengerFallback: string;
      sizeGuideBtn: string;
      step1Material: string;
      step2MetalColor: string;
      step3Category: string;
      step4Style: string;
      step5Size: string;
      step6SideStone: string;
      step7Others: string;
      engravingLabel: string;
      engravingPlaceholder: string;
      prongLabel: string;
      customNoteLabel: string;
      customNotePlaceholder: string;
      diamondSectionTitle: string;
      diamondSizeLabel: string;
      diamondColorLabel: string;
      diamondClarityLabel: string;
      diamondLabLabel: string;
      formulaTitle: string;
      formulaExpression: string;
      lineShell: string;
      lineMaterialAdj: string;
      lineSizeAdj: string;
      lineDiamond: string;
      lineSideStone: string;
      lineOthers: string;
      lineTotal: string;
      zaloPreviewLabel: string;
    };
    cart: {
      title: string;
      subtitle: string;
      emptyTitle: string;
      emptyDesc: string;
      browseBtn: string;
      itemSpecs: string;
      removeBtn: string;
      subtotalLabel: string;
      noOnlinePaymentNote: string;
      sendAllZalo: string;
      sendMessenger: string;
      bookWithCart: string;
    };
    appointment: {
      title: string;
      subtitle: string;
      fullName: string;
      phoneOrZalo: string;
      interest: string;
      date: string;
      timeSlot: string;
      format: string;
      formatShowroom: string;
      formatOnline: string;
      notes: string;
      submitBtn: string;
      validationError: string;
      confirmedTitle: string;
      confirmedDesc: string;
      confirmZaloBtn: string;
      bookAnotherBtn: string;
    };
    support: {
      triggerLabel: string;
      title: string;
      subtitle: string;
      zaloAction: string;
      messengerAction: string;
      callAction: string;
      faqTitle: string;
    };
    about: {
      title: string;
      subtitle: string;
    };
    blog: {
      title: string;
      subtitle: string;
      allTab: string;
      backToList: string;
      readMore: string;
      minRead: string;
    };
    reviews: {
      title: string;
      subtitle: string;
      allFilter: string;
      avgScoreLabel: string;
    };
    footer: {
      tagline: string;
      sampleDisclaimer: string;
      showroomLabel: string;
      contactLabel: string;
      linksLabel: string;
      legalNote: string;
    };
  }
> = {
  vi: {
    topBar: {
      notice: 'otdqdiamondjewelry.com · Tư vấn kim cương & nhẫn cưới 1:1 qua Zalo 0775 986 181',
      bookLink: 'Đặt lịch hẹn',
    },
    nav: {
      home: 'Trang chủ',
      catalog: 'Bộ sưu tập',
      about: 'Thương hiệu',
      blog: 'Kiến thức',
      reviews: 'Đánh giá',
      cartBtn: 'Giỏ tư vấn',
    },
    home: {
      kicker: 'OTDQ Diamond & Jewelry · Atelier Thủ Đức, TP.HCM',
      heroTitle: 'Kim Cương Kiểm Định & Nhẫn Cưới Thiết Kế Tinh Xảo',
      heroSubtitle:
        'Chế tác riêng theo ni tay và câu chuyện của bạn từ kim cương thiên nhiên GIA, kim cương nuôi cấy CVD đến bạch kim PT950 — báo giá minh bạch theo từng thông số.',
      heroCtaPrimary: 'Khám phá bộ sưu tập',
      heroCtaSecondary: 'Đặt lịch tư vấn 1:1',
      categoriesHeading: 'Danh mục chế tác nổi bật',
      categoriesSub: 'Chọn dòng trang sức phù hợp để xem cấu hình và bảng giá chi tiết.',
      featuredHeading: 'Bộ Sưu Tập Nhẫn Cưới & Kim Cương',
      featuredSub:
        'Mỗi thiết kế hiển thị giá tham khảo rõ ràng theo cấu hình chuẩn và cho phép tùy biến viên chủ theo ngân sách.',
      viewAllCatalog: 'Xem toàn bộ sản phẩm',
      atelierHeading: 'Tinh Hoa Chế Tác & Cam Kết Kiểm Định Minh Bạch',
      atelierBody:
        'Kế thừa uy tín từ otdqjewelry.com nay mở rộng trên nền tảng mới otdqdiamondjewelry.com, OTDQ trực tiếp nhập khẩu kim cương kiểm định GIA/IGI và thiết kế thủ công 2D/3D theo yêu cầu riêng.',
      atelierCta: 'Tìm hiểu thương hiệu OTDQ',
      proofHeading: 'Trải Nghiệm Khách Hàng Thực Tế',
      proofSub: 'Niềm tin từ hàng trăm cặp đôi và nhà sưu tầm kim cương tại TP.HCM.',
      blogHeading: 'Kiến Thức Chọn Kim Cương & Nhẫn Cưới',
      blogCta: 'Xem thư viện kiến thức',
      consultBannerTitle: 'Cần Tư Vấn Viên Kim Cương Chuẩn Ngân Sách?',
      consultBannerDesc:
        'Gửi cấu hình nhẫn yêu thích trực tiếp sang Zalo 0775 986 181 hoặc đặt lịch hẹn xem viên thực tế tại 106 Võ Văn Ngân.',
      consultBannerBtn: 'Kết nối Zalo 0775 986 181',
    },
    catalog: {
      title: 'Danh Mục Sản Phẩm & Cấu Hình Giá',
      subtitle:
        'Lọc thông minh theo khoảng giá, loại nhẫn, kiểu dáng, chất liệu và bộ sưu tập. Nhấn vào từng mẫu để tùy chỉnh viên chủ GIA/IGI.',
      sampleNotice:
        'Dữ liệu mẫu tham khảo (gắn nhãn để dễ thay thế bằng kho sản phẩm thực từ WordPress/WooCommerce của otdqdiamondjewelry.com).',
      searchPlaceholder: 'Tìm theo tên mẫu hoặc mã SKU (VD: OTDQ-NC101)...',
      filterCategory: 'Loại nhẫn',
      filterStyle: 'Kiểu dáng',
      filterMaterial: 'Chất liệu vỏ',
      filterMetalColor: 'Màu kim loại',
      filterCollection: 'Bộ sưu tập',
      filterPrice: 'Khoảng giá tham khảo',
      allOption: 'Tất cả',
      priceRanges: {
        all: 'Mọi mức giá',
        under20: 'Dưới 20 triệu',
        from20to50: '20 – 50 triệu',
        from50to100: '50 – 100 triệu',
        over100: 'Trên 100 triệu',
      },
      sortLabel: 'Sắp xếp',
      sortOptions: {
        featured: 'Nổi bật nhất',
        priceAsc: 'Giá tăng dần',
        priceDesc: 'Giá giảm dần',
        newest: 'Mã sản phẩm mới',
      },
      resetFilters: 'Đặt lại bộ lọc',
      resultsCount: 'sản phẩm phù hợp',
      emptyTitle: 'Không tìm thấy mẫu nhẫn khớp bộ lọc',
      emptyDesc: 'Hãy nới rộng khoảng giá hoặc đặt lại bộ lọc để xem toàn bộ thiết kế hiện có.',
      configureBtn: 'Cấu hình & Tính giá',
      zaloQuickBtn: 'Tư vấn Zalo',
      fromPrice: 'Giá cấu hình từ',
    },
    pdp: {
      backToCatalog: 'Quay lại danh mục',
      sampleTag: 'Dữ liệu mẫu tham khảo · Có thể đồng bộ kho WordPress',
      totalEstimated: 'Tổng giá dự kiến theo cấu hình',
      priceNote: 'Đã làm tròn dễ đọc · Tư vấn chốt đơn trực tiếp qua Zalo, không thanh toán online.',
      bookConsultBtn: 'Đặt lịch tư vấn mẫu này',
      addToCartBtn: 'Thêm vào giỏ tư vấn',
      addedFeedback: 'Đã thêm vào giỏ tư vấn',
      zaloNowBtn: 'Tư vấn ngay qua Zalo (0775 986 181)',
      messengerFallback: 'Nhắn Messenger dự phòng',
      sizeGuideBtn: 'Hướng dẫn đo ni tay',
      step1Material: '1. Chất liệu vỏ nhẫn',
      step2MetalColor: '2. Màu kim loại',
      step3Category: '3. Loại nhẫn',
      step4Style: '4. Kiểu dáng nhẫn',
      step5Size: '5. Ni tay (Chuẩn Việt Nam)',
      step6SideStone: '6. Đá tấm (Side Stones)',
      step7Others: '7. Others (Khắc chữ, độ cao chấu & yêu cầu riêng)',
      engravingLabel: 'Nội dung khắc chữ laser lòng nhẫn (Miễn phí dưới 12 ký tự)',
      engravingPlaceholder: 'VD: Q & V 18.10.2026',
      prongLabel: 'Độ cao ổ chấu viên chủ',
      customNoteLabel: 'Yêu cầu chỉnh sửa hoặc ghi chú riêng',
      customNotePlaceholder: 'VD: Muốn làm đai nhẫn mảnh 1.6mm hoặc hẹn xem 2 viên chủ so sánh...',
      diamondSectionTitle: 'Chọn thông số viên chủ kim cương & tính giá tự động',
      diamondSizeLabel: 'Kích thước / Ly / Carat',
      diamondColorLabel: 'Nước màu (Color)',
      diamondClarityLabel: 'Độ tinh khiết (Clarity)',
      diamondLabLabel: 'Nguồn gốc & Kiểm định',
      formulaTitle: 'Diễn giải công thức tính giá minh bạch',
      formulaExpression: 'Tổng giá = Giá vỏ/khung (chất liệu & ni tay) + Giá viên kim cương + Phụ phí đá tấm & Others',
      lineShell: 'Giá vỏ cơ bản thiết kế',
      lineMaterialAdj: 'Chênh lệch chất liệu kim loại',
      lineSizeAdj: 'Phụ phí điều chỉnh ni tay lớn',
      lineDiamond: 'Giá viên kim cương chủ',
      lineSideStone: 'Phụ phí đá tấm đã chọn',
      lineOthers: 'Phụ phí Others (ổ chấu & khắc đặc biệt)',
      lineTotal: 'Tổng giá dự kiến (VNĐ)',
      zaloPreviewLabel: 'Tin nhắn kèm link sản phẩm sẽ tự động điền khi mở Zalo:',
    },
    cart: {
      title: 'Giỏ Hàng Tư Vấn',
      subtitle: 'Lưu các mẫu và cấu hình đã tính giá để gửi chuyên viên OTDQ báo giá chi tiết qua Zalo.',
      emptyTitle: 'Giỏ tư vấn đang trống',
      emptyDesc: 'Hãy chọn mẫu nhẫn trong bộ sưu tập, tùy biến thông số kim cương và thêm vào đây.',
      browseBtn: 'Xem bộ sưu tập',
      itemSpecs: 'Thông số đã chọn',
      removeBtn: 'Xóa',
      subtotalLabel: 'Tổng giá trị dự kiến',
      noOnlinePaymentNote:
        'OTDQ không thu tiền trực tuyến trên website. Mọi đơn thiết kế đều được chuyên viên đối chiếu chứng thư GIA/IGI thực tế qua Zalo trước khi đặt cọc.',
      sendAllZalo: 'Gửi toàn bộ danh sách sang Zalo (0775 986 181)',
      sendMessenger: 'Gửi qua Messenger dự phòng',
      bookWithCart: 'Đặt lịch hẹn xem trực tiếp',
    },
    appointment: {
      title: 'Đặt Lịch Hẹn Tư Vấn 1:1',
      subtitle:
        'Trải nghiệm soi mã cạnh GIA thực tế tại showroom 106 Võ Văn Ngân hoặc tư vấn video call riêng tư theo khung giờ bạn chọn.',
      fullName: 'Họ và tên *',
      phoneOrZalo: 'Số điện thoại / Zalo *',
      interest: 'Sản phẩm hoặc bộ sưu tập quan tâm *',
      date: 'Ngày hẹn *',
      timeSlot: 'Khung giờ hẹn *',
      format: 'Hình thức tư vấn',
      formatShowroom: 'Tại cửa hàng (106 Võ Văn Ngân, TP. Thủ Đức)',
      formatOnline: 'Tư vấn Online (Video Call / Zalo)',
      notes: 'Ghi chú thêm (Ngân sách dự kiến, ni tay, ngày cầu hôn/cưới...)',
      submitBtn: 'Xác nhận đặt lịch hẹn',
      validationError: 'Vui lòng điền đầy đủ Họ tên, Số điện thoại/Zalo, Sản phẩm quan tâm và Ngày hẹn.',
      confirmedTitle: 'Đã ghi nhận lịch hẹn tư vấn của bạn',
      confirmedDesc:
        'Chuyên viên OTDQ Diamond sẽ liên hệ xác nhận qua số Zalo bạn cung cấp trong vòng 15 phút làm việc.',
      confirmZaloBtn: 'Gửi ngay phiếu hẹn qua Zalo 0775 986 181',
      bookAnotherBtn: 'Đặt lịch hẹn khác',
    },
    support: {
      triggerLabel: 'Hỗ trợ 24/7',
      title: 'Chuyên Viên OTDQ 24/7',
      subtitle: 'Hỗ trợ chọn viên kim cương, đo ni tay & thiết kế riêng.',
      zaloAction: 'Chat Zalo 0775 986 181',
      messengerAction: 'Chat Messenger',
      callAction: 'Gọi trực tiếp 0775 986 181',
      faqTitle: 'Câu hỏi thường gặp',
    },
    about: {
      title: 'Về OTDQ Diamond & Jewelry',
      subtitle: 'Từ nền tảng uy tín otdqjewelry.com đến trải nghiệm kim cương cao cấp tại otdqdiamondjewelry.com.',
    },
    blog: {
      title: 'Thư Viện Kiến Thức Trang Sức',
      subtitle: 'Cẩm nang chọn kim cương chuẩn 4Cs, chất liệu vàng/platinum, đo ni tay và bảo dưỡng trang sức.',
      allTab: 'Tất cả bài viết',
      backToList: 'Quay lại danh sách bài viết',
      readMore: 'Đọc chi tiết',
      minRead: 'phút đọc',
    },
    reviews: {
      title: 'Đánh Giá & Câu Chuyện Khách Hàng',
      subtitle: 'Cảm nhận thực tế từ khách hàng đã đặt nhẫn cưới, nhẫn cầu hôn và trang sức kim cương tại OTDQ.',
      allFilter: 'Tất cả',
      avgScoreLabel: 'Độ hài lòng trung bình',
    },
    footer: {
      tagline: 'Trang sức kim cương thiên nhiên GIA, kim cương nuôi cấy CVD & nhẫn cưới thiết kế theo yêu cầu.',
      sampleDisclaimer:
        'Lưu ý: Phiên bản live prototype sử dụng một số dữ liệu sản phẩm, đánh giá và bài viết mẫu (được gắn nhãn rõ ràng) để minh họa cấu trúc vận hành cho otdqdiamondjewelry.com.',
      showroomLabel: 'Showroom & Pháp lý',
      contactLabel: 'Kênh tư vấn trực tiếp',
      linksLabel: 'Khám phá',
      legalNote: '© 2026 CÔNG TY TNHH OTDQ DIAMOND & JEWELRY · MST 0318869560 · otdqdiamondjewelry.com',
    },
  },
  en: {
    topBar: {
      notice: 'otdqdiamondjewelry.com · 1:1 Diamond & Bespoke Ring Advisory via Zalo 0775 986 181',
      bookLink: 'Book Visit',
    },
    nav: {
      home: 'Home',
      catalog: 'Collections',
      about: 'Brand',
      blog: 'Journal',
      reviews: 'Reviews',
      cartBtn: 'Consult Bag',
    },
    home: {
      kicker: 'OTDQ Diamond & Jewelry · Thu Duc Atelier, HCMC',
      heroTitle: 'Certified Diamonds & Bespoke Architectural Rings',
      heroSubtitle:
        'Custom-crafted to your exact ring size and story with GIA natural diamonds, IGI lab-grown CVD stones, and Platinum PT950 — transparent specification-based pricing.',
      heroCtaPrimary: 'Explore Collections',
      heroCtaSecondary: 'Book 1:1 Consultation',
      categoriesHeading: 'Signature Categories',
      categoriesSub: 'Select a jewelry line to explore real-time configuration and transparent pricing.',
      featuredHeading: 'Wedding Bands & Diamond Collections',
      featuredSub:
        'Every design shows clear reference pricing and allows instant customization of metal alloy and center diamond specs.',
      viewAllCatalog: 'View Full Catalog',
      atelierHeading: 'Master Craftsmanship & Certified Provenance',
      atelierBody:
        'Building on the trusted foundation of otdqjewelry.com and expanding onto otdqdiamondjewelry.com, OTDQ directly sources GIA/IGI diamonds and crafts bespoke 2D/3D fine jewelry.',
      atelierCta: 'Explore Our Heritage',
      proofHeading: 'Real Client Experiences',
      proofSub: 'Trusted by couples and diamond collectors across Ho Chi Minh City.',
      blogHeading: 'Diamond & Fine Jewelry Journal',
      blogCta: 'Read All Guides',
      consultBannerTitle: 'Looking for a Diamond Tailored to Your Budget?',
      consultBannerDesc:
        'Send your preferred configuration directly to Zalo 0775 986 181 or book a private viewing at 106 Vo Van Ngan.',
      consultBannerBtn: 'Consult via Zalo 0775 986 181',
    },
    catalog: {
      title: 'Fine Jewelry Catalog & Price Configurator',
      subtitle:
        'Filter by price range, ring category, silhouette, metal alloy, and collection. Open any ring to configure your GIA/IGI center diamond.',
      sampleNotice:
        'Sample catalog data (clearly labeled for seamless replacement from your WordPress/WooCommerce backend at otdqdiamondjewelry.com).',
      searchPlaceholder: 'Search by design name or SKU (e.g. OTDQ-NC101)...',
      filterCategory: 'Category',
      filterStyle: 'Silhouette',
      filterMaterial: 'Alloy',
      filterMetalColor: 'Metal Tone',
      filterCollection: 'Collection',
      filterPrice: 'Reference Price',
      allOption: 'All',
      priceRanges: {
        all: 'Any Price',
        under20: 'Under 20M VND',
        from20to50: '20M – 50M VND',
        from50to100: '50M – 100M VND',
        over100: 'Over 100M VND',
      },
      sortLabel: 'Sort',
      sortOptions: {
        featured: 'Featured',
        priceAsc: 'Price: Low to High',
        priceDesc: 'Price: High to Low',
        newest: 'Latest SKU',
      },
      resetFilters: 'Reset Filters',
      resultsCount: 'designs matched',
      emptyTitle: 'No designs match your current filters',
      emptyDesc: 'Widen the price bracket or reset filters to browse the entire OTDQ collection.',
      configureBtn: 'Configure & Price',
      zaloQuickBtn: 'Zalo Consult',
      fromPrice: 'Configured from',
    },
    pdp: {
      backToCatalog: 'Back to Catalog',
      sampleTag: 'Sample Data · Ready for WordPress Sync',
      totalEstimated: 'Estimated Total Price',
      priceNote: 'Cleanly rounded in VND · Final confirmation via Zalo specialist, no online checkout.',
      bookConsultBtn: 'Book Consultation for This Ring',
      addToCartBtn: 'Add to Consultation Bag',
      addedFeedback: 'Added to Consultation Bag',
      zaloNowBtn: 'Consult Now on Zalo (0775 986 181)',
      messengerFallback: 'Messenger Fallback',
      sizeGuideBtn: 'Ring Size Guide',
      step1Material: '1. Precious Metal Alloy',
      step2MetalColor: '2. Metal Tone',
      step3Category: '3. Ring Category',
      step4Style: '4. Ring Silhouette',
      step5Size: '5. Ring Size (Vietnam Ni)',
      step6SideStone: '6. Side Stones',
      step7Others: '7. Others (Engraving, Crown Height & Requests)',
      engravingLabel: 'Inside-band laser engraving (Complimentary under 12 chars)',
      engravingPlaceholder: 'e.g. Q & V 18.10.2026',
      prongLabel: 'Center Crown Profile',
      customNoteLabel: 'Bespoke adjustments or notes',
      customNotePlaceholder: 'e.g. Prefer 1.6mm slim band or request 2 diamonds to compare...',
      diamondSectionTitle: 'Center Diamond Selector & Automatic Price Calculator',
      diamondSizeLabel: 'Diameter / Carat Size',
      diamondColorLabel: 'Color Grade',
      diamondClarityLabel: 'Clarity Grade',
      diamondLabLabel: 'Origin & Certification',
      formulaTitle: 'Transparent Pricing Formula Breakdown',
      formulaExpression: 'Total = Setting (Alloy & Size) + Center Diamond + Side Stones & Others',
      lineShell: 'Base setting craftsmanship',
      lineMaterialAdj: 'Precious metal alloy upgrade',
      lineSizeAdj: 'Large ring size metal adjustment',
      lineDiamond: 'Selected center diamond',
      lineSideStone: 'Selected side stones',
      lineOthers: 'Others (Crown & special engraving)',
      lineTotal: 'Estimated Total (VND)',
      zaloPreviewLabel: 'Pre-filled Zalo message with product link:',
    },
    cart: {
      title: 'Consultation Bag',
      subtitle: 'Review your configured pieces and send the full list with links to an OTDQ specialist on Zalo.',
      emptyTitle: 'Your consultation bag is empty',
      emptyDesc: 'Explore our catalog, configure your preferred diamond specs, and add designs here.',
      browseBtn: 'Browse Collections',
      itemSpecs: 'Selected Specs',
      removeBtn: 'Remove',
      subtotalLabel: 'Estimated Combined Value',
      noOnlinePaymentNote:
        'OTDQ does not collect online card payments. Every order is verified with real GIA/IGI certificate videos on Zalo prior to deposit.',
      sendAllZalo: 'Send Entire List to Zalo (0775 986 181)',
      sendMessenger: 'Send via Messenger Fallback',
      bookWithCart: 'Book Showroom Viewing',
    },
    appointment: {
      title: 'Book a 1:1 Private Consultation',
      subtitle:
        'Inspect GIA laser-inscribed diamonds at 106 Vo Van Ngan or schedule a private video consultation at your convenience.',
      fullName: 'Full Name *',
      phoneOrZalo: 'Phone / Zalo Number *',
      interest: 'Product or Collection of Interest *',
      date: 'Preferred Date *',
      timeSlot: 'Preferred Time Slot *',
      format: 'Consultation Format',
      formatShowroom: 'In-Showroom (106 Vo Van Ngan, Thu Duc City)',
      formatOnline: 'Online Video Call / Zalo',
      notes: 'Additional Notes (Budget range, ring size, target occasion...)',
      submitBtn: 'Confirm Appointment',
      validationError: 'Please complete Full Name, Phone/Zalo, Product/Collection, and Preferred Date.',
      confirmedTitle: 'Your Consultation Request Is Confirmed',
      confirmedDesc:
        'An OTDQ Diamond specialist will message you on Zalo within 15 business minutes to finalize your viewing.',
      confirmZaloBtn: 'Send Summary Now via Zalo 0775 986 181',
      bookAnotherBtn: 'Schedule Another Visit',
    },
    support: {
      triggerLabel: '24/7 Support',
      title: 'OTDQ Concierge 24/7',
      subtitle: 'Diamond sourcing, ring sizing & bespoke design guidance.',
      zaloAction: 'Chat on Zalo 0775 986 181',
      messengerAction: 'Chat on Messenger',
      callAction: 'Call 0775 986 181',
      faqTitle: 'Quick Answers',
    },
    about: {
      title: 'About OTDQ Diamond & Jewelry',
      subtitle: 'Evolving from otdqjewelry.com to our flagship digital atelier at otdqdiamondjewelry.com.',
    },
    blog: {
      title: 'Jewelry & Diamond Journal',
      subtitle: 'Essential guides on 4Cs grading, gold vs. platinum alloys, accurate ring sizing, and diamond care.',
      allTab: 'All Articles',
      backToList: 'Back to Journal',
      readMore: 'Read Article',
      minRead: 'min read',
    },
    reviews: {
      title: 'Client Testimonials',
      subtitle: 'Stories from couples and collectors who chose OTDQ Diamond & Jewelry.',
      allFilter: 'All',
      avgScoreLabel: 'Average Client Rating',
    },
    footer: {
      tagline: 'GIA natural diamonds, IGI lab-grown CVD stones & bespoke architectural wedding jewelry.',
      sampleDisclaimer:
        'Note: This live prototype uses clearly labeled sample products, testimonials, and articles ready to sync with your otdqdiamondjewelry.com WordPress catalog.',
      showroomLabel: 'Showroom & Legal',
      contactLabel: 'Direct Advisory',
      linksLabel: 'Explore',
      legalNote: '© 2026 OTDQ DIAMOND & JEWELRY CO., LTD · Tax ID 0318869560 · otdqdiamondjewelry.com',
    },
  },
};
