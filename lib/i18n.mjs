// UI copy, status badges, platform labels, and route helpers for VI & EN.

export function prefixHref(lang, href) {
  if (!href || /^https?:\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("#")) return href;
  const clean = href.startsWith("/") ? href : `/${href}`;
  if (lang === "en") {
    if (clean === "/") return "/en/";
    return clean.startsWith("/en/") ? clean : `/en${clean}`;
  }
  return clean;
}

export function switchLangPath(pathname = "/", targetLang = "vi") {
  if (!pathname || pathname.includes("_not-found") || pathname === "/404" || pathname === "/404/") {
    return targetLang === "en" ? "/en/" : "/";
  }
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const withoutEn = normalized.startsWith("/en/") ? normalized.slice(3) || "/" : normalized === "/en" ? "/" : normalized;
  return targetLang === "en" ? (withoutEn === "/" ? "/en/" : `/en${withoutEn}`) : withoutEn;
}

export function formatDate(iso, lang = "vi") {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(lang === "en" ? "en-US" : "vi-VN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(d);
}

export const PLATFORM_LABELS = {
  web: { vi: "Trình duyệt Web", en: "Web Browser", short: "Web" },
  android: { vi: "Android", en: "Android", short: "Android" },
  ios: { vi: "iOS", en: "iOS", short: "iOS" },
  windows: { vi: "Windows", en: "Windows", short: "Win" },
  mac: { vi: "macOS", en: "macOS", short: "Mac" },
  steam: { vi: "Steam", en: "Steam", short: "Steam" },
  switch: { vi: "Nintendo Switch", en: "Nintendo Switch", short: "Switch" },
  playstation: { vi: "PlayStation", en: "PlayStation", short: "PS" },
  xbox: { vi: "Xbox", en: "Xbox", short: "Xbox" },
};

export const GENRE_LABELS = {
  all: { vi: "Tất cả", en: "All" },
  party: { vi: "Party", en: "Party" },
  multiplayer: { vi: "Nhiều người", en: "Multiplayer" },
  family: { vi: "Gia đình", en: "Family" },
  action: { vi: "Hành động", en: "Action" },
  mind: { vi: "Đấu trí", en: "Strategy & Mind" },
  cards: { vi: "Bài & Bàn", en: "Cards & Board" },
  quick: { vi: "Nhịp nhanh", en: "Quick Play" },
  duo: { vi: "Chơi đôi", en: "Co-op & Duo" },
  puzzle: { vi: "Giải đố", en: "Puzzle" },
  racing: { vi: "Đua tốc độ", en: "Racing" },
  rpg: { vi: "Nhập vai", en: "RPG" },
};

export const STATUS_LABELS = {
  released: { vi: "ĐÃ PHÁT HÀNH", en: "OUT NOW", tone: "live" },
  "early-access": { vi: "TRẢI NGHIỆM SỚM", en: "EARLY ACCESS", tone: "early" },
  "coming-soon": { vi: "SẮP RA MẮT", en: "COMING SOON", tone: "soon" },
  "in-development": { vi: "ĐANG PHÁT TRIỂN", en: "IN DEVELOPMENT", tone: "dev" },
};

export const LINK_CTA_LABELS = {
  play: { vi: "Chơi ngay trên Web", en: "Play on Web", primary: true },
  steam: { vi: "Xem trên Steam", en: "View on Steam", primary: true },
  ios: { vi: "Tải trên App Store", en: "Download on App Store", primary: false },
  android: { vi: "Tải trên Google Play", en: "Get it on Google Play", primary: false },
  itch: { vi: "Chơi trên itch.io", en: "Get on itch.io", primary: false },
  epic: { vi: "Epic Games Store", en: "Epic Games Store", primary: false },
  notify: { vi: "Đăng ký nhận tin", en: "Notify Me", primary: true },
};

export const UI = {
  vi: {
    skipToContent: "Chuyển tới nội dung chính",
    nav: {
      games: "Kho Game",
      arcade: "16 Trò Chơi",
      news: "Tin tức",
      about: "Về Studio",
      press: "Press Kit",
      exploreCta: "Khám phá Game",
      soundOn: "Đang bật âm thanh giao diện",
      soundOff: "Bật âm thanh giao diện",
      themeToLight: "Chuyển sang giao diện sáng",
      themeToDark: "Chuyển sang giao diện tối",
      menuOpen: "Mở menu điều hướng",
      menuClose: "Đóng menu điều hướng",
    },
    hero: {
      eyebrow: "TUCU STUDIO · INDEPENDENT GAME STUDIO",
      headlineTop: "CHÚNG TÔI LÀM GAME",
      headlineAccent: "ĐỂ CHƠI CÙNG NHAU.",
      sub: "Từ những thế giới 3D sôi động mở là chơi ngay trên trình duyệt tới các tựa game nhiều người chơi thế hệ mới — TuCu Studio tạo ra niềm vui kết nối mọi người trên mọi màn hình.",
      primaryCta: "Khám phá kho game",
      secondaryCta: "Xem trailer nổi bật",
      spotlightTag: "SẢN PHẨM CHỦ LỰC ĐÃ PHÁT HÀNH",
      playNow: "Chơi ngay",
      viewGame: "Chi tiết sản phẩm",
      scrollHint: "CUỘN ĐỂ KHÁM PHÁ",
    },
    stats: {
      products: "Sản phẩm phát hành",
      playableTitles: "Trò chơi 3D chơi ngay",
      platforms: "Nền tảng hỗ trợ",
      instantPlay: "Tải cài đặt để vào bàn",
      instantValue: "0 MB",
    },
    featured: {
      eyebrow: "TIÊU ĐIỂM STUDIO",
      heading: "Thế giới đang mở cửa",
      detailsBtn: "Trang giới thiệu chi tiết",
      trailerBtn: "Xem trailer",
      playersUnit: "người chơi",
    },
    catalog: {
      eyebrow: "DANH MỤC TUCU STUDIO",
      heading: "Sản phẩm & Dự án của Studio",
      sub: "Mỗi tựa game là một vũ trụ riêng. Bấm vào từng sản phẩm để xem trailer, hình ảnh thực tế và đường dẫn chơi hoặc tải chính thức.",
      filterAll: "Tất cả",
      filterReleased: "Đã ra mắt",
      filterUpcoming: "Đang phát triển",
      cardDetails: "Xem trang game",
      cardPlay: "Mở game",
      pipelineBadge: "DỰ ÁN TIẾP THEO · LAB",
      pipelineTitle: "Tựa game mới đang ủ",
      pipelineBody: "TuCu Studio đang thử nghiệm các nguyên mẫu game độc lập tiếp theo. Theo dõi mục Tin tức để xem hé lộ đầu tiên.",
      pipelineCta: "Đọc bản tin Studio",
    },
    arcade: {
      eyebrow: "TRẢI NGHIỆM NGAY · PARTYPAD COLLECTION",
      heading: "16 Trò Chơi 3D Đang Chạy Trực Tuyến",
      sub: "Toàn bộ 16 trò chơi trong hệ sinh thái PartyPad của TuCu Studio đều mở công khai trên web. Chọn một trò bên dưới để mở bàn chơi trên TV hoặc chơi ngay bằng điện thoại.",
      playTv: "Mở màn hình TV",
      playPhone: "Chơi trên ĐT",
      allGamesLink: "Xem trọn bộ trên trang PartyPad",
    },
    trailers: {
      eyebrow: "TRAILER & GAMEPLAY",
      heading: "Xem chuyển động thực tế",
      sub: "Video quay trực tiếp từ các phiên chơi thực tế. Bấm để phát có âm thanh.",
      playVideo: "Phát trailer",
      portraitTag: "Mobile Reel",
      landscapeTag: "Gameplay 16:9",
    },
    pillars: {
      eyebrow: "TRIẾT LÝ LÀM GAME",
      heading: "Ba nguyên tắc của TuCu Studio",
      items: [
        {
          num: "01",
          title: "Vào cuộc trong vài giây",
          text: "Xóa bỏ mọi rào cản giữa lời rủ và trận cười. Dù trên web, di động hay PC, người chơi phải vào được trận nhanh nhất có thể.",
        },
        {
          num: "02",
          title: "Cảm giác bấm đầm tay",
          text: "Chuyển động lò xo mượt 60fps, âm thanh tổng hợp giòn giã và phản hồi xúc giác rõ ràng trong từng cú chạm.",
        },
        {
          num: "03",
          title: "Chơi chung thật sự",
          text: "Thiết kế xoay quanh tương tác giữa người với người: phối hợp, đấu trí, lật kèo và những khoảnh khắc cả phòng vỡ òa.",
        },
      ],
      moreAbout: "Tìm hiểu thêm về TuCu Studio",
    },
    news: {
      eyebrow: "NHẬT KÝ STUDIO",
      heading: "Tin tức & Cập nhật",
      allNews: "Xem tất cả bài viết",
      readMore: "Đọc bài viết",
      minRead: "phút đọc",
      backToNews: "Quay lại Tin tức",
    },
    gameDetail: {
      backToGames: "Tất cả game của Studio",
      releaseLabel: "Phát hành",
      playersLabel: "Số người chơi",
      platformsLabel: "Nền tảng",
      statusLabel: "Trạng thái",
      externalNote: "Mở tại trang chơi / cửa hàng chính thức trong tab mới",
      highlightsHeading: "Điểm nổi bật",
      aboutHeading: "Giới thiệu chi tiết",
      trailersHeading: "Trailer & Video",
      screenshotsHeading: "Hình ảnh trong game",
      subGamesEyebrow: "BỘ SƯU TẬP TRONG SẢN PHẨM",
      subGamesHeading: "16 trò chơi bên trong",
      subGamesSub: "Mỗi trò chơi có luật riêng, sân khấu 3D riêng và mở trực tiếp trên trình duyệt.",
      otherGamesHeading: "Khám phá thêm từ TuCu Studio",
      openLightbox: "Phóng to ảnh",
      closeLightbox: "Đóng ảnh phóng to",
    },
    aboutPage: {
      eyebrow: "VỀ TUCU STUDIO",
      heading: "Studio độc lập xây những thế giới chơi cùng nhau.",
      storyTitle: "Câu chuyện của chúng tôi",
      milestonesTitle: "Cột mốc phát triển",
      milestones: [
        { year: "2026", title: "Thành lập TuCu Studio & ra mắt PartyPad", text: "Phát hành nền tảng party game 3D đầu tiên với 16 trò chơi hoàn chỉnh chạy trực tiếp trên trình duyệt và thiết bị di động." },
        { year: "2026 Q4", title: "Ra mắt cổng thông tin TuCu Studio", text: "Xây dựng ngôi nhà chung cho toàn bộ danh mục game, nhật ký phát triển và bộ tài nguyên báo chí chính thức." },
        { year: "Tiếp theo", title: "Mở rộng danh mục game mới", text: "Phát triển các tựa game độc lập mới trên Web, Mobile và PC với cùng triết lý kết nối bạn bè." },
      ],
      specsTitle: "Thông tin nhanh",
      specs: [
        ["Tên studio", "TuCu Studio"],
        ["Thành lập", "2026"],
        ["Trụ sở", "Việt Nam"],
        ["Lĩnh vực", "Phát triển & Phát hành Game gốc"],
        ["Nền tảng", "Web, iOS, Android, PC"],
      ],
    },
    pressPage: {
      eyebrow: "BÁO CHÍ & NHÀ SÁNG TẠO",
      heading: "Press Kit chính thức",
      sub: "Tải logo vector, biểu tượng, bảng màu chuẩn và hình ảnh độ phân giải cao của TuCu Studio cùng các tựa game đã phát hành.",
      factSheet: "Thông tin tóm tắt (Fact Sheet)",
      logosTitle: "Logo & Biểu tượng TuCu Studio",
      logosSub: "Vui lòng giữ nguyên tỉ lệ, khoảng trống an toàn và chấm tròn vàng đặc trưng #FFD433 khi sử dụng logo.",
      downloadSvg: "Tải SVG",
      downloadPng: "Tải PNG",
      colorsTitle: "Bảng màu thương hiệu",
      rulesTitle: "Quy chuẩn sử dụng nhanh",
      rules: [
        "Ưu tiên đặt logo chữ trắng + chấm vàng (#FFD433) trên nền đen (#050505) hoặc nền tối có độ tương phản cao.",
        "Không tự ý đổi màu chấm vàng sang cam/đỏ, không kéo giãn sai tỉ lệ hoặc thêm hiệu ứng đổ bóng lòe loẹt vào chữ.",
        "Nhà báo, streamer và YouTuber được toàn quyền sử dụng hình ảnh, trailer tại trang này cho bài viết và video đánh giá.",
      ],
      gameAssetsTitle: "Tài nguyên theo từng Game",
      viewGamePage: "Mở trang game",
      downloadCover: "Tải ảnh bìa",
      downloadKeyArt: "Tải Key Art",
    },
    ctaBand: {
      eyebrow: "SẴN SÀNG VÀO TRẬN?",
      heading: "Mở bàn chơi ngay tối nay.",
      sub: "Trải nghiệm sản phẩm đầu tay của TuCu Studio miễn phí ngay trên trình duyệt, không cần cài đặt.",
      primary: "Chơi PartyPad ngay",
      secondary: "Tải Press Kit",
    },
    footer: {
      tagline: "Studio game độc lập tại Việt Nam. Làm game đẹp, mượt và gắn kết mọi người.",
      colGames: "Sản phẩm",
      colStudio: "Studio",
      colLang: "Ngôn ngữ",
      allGames: "Tất cả game",
      rights: "Bản quyền thuộc về TuCu Studio.",
      extNotice: "Các nút Chơi / Tải dẫn trực tiếp tới trang sản phẩm hoặc cửa hàng ứng dụng chính thức.",
    },
    notFound: {
      code: "404 · LẠC KHỎI BẢN ĐỒ",
      heading: "Tọa độ này chưa có màn chơi nào.",
      sub: "Chấm vàng đã lăn đi chỗ khác hoặc đường dẫn bạn mở không tồn tại.",
      homeBtn: "Về trang chủ TuCu Studio",
      gamesBtn: "Xem danh mục game",
    },
  },
  en: {
    skipToContent: "Skip to main content",
    nav: {
      games: "Games",
      arcade: "16 Titles",
      news: "News",
      about: "About",
      press: "Press Kit",
      exploreCta: "Explore Games",
      soundOn: "UI sound effects enabled",
      soundOff: "Enable UI sound effects",
      themeToLight: "Switch to light theme",
      themeToDark: "Switch to dark theme",
      menuOpen: "Open navigation menu",
      menuClose: "Close navigation menu",
    },
    hero: {
      eyebrow: "TUCU STUDIO · INDEPENDENT GAME STUDIO",
      headlineTop: "WE CRAFT GAMES",
      headlineAccent: "FOR PLAYING TOGETHER.",
      sub: "From instant-play 3D browser worlds to next-generation multiplayer titles — TuCu Studio builds high-craft games that bring people together across every screen.",
      primaryCta: "Explore Our Games",
      secondaryCta: "Watch Featured Trailer",
      spotlightTag: "FLAGSHIP RELEASE · OUT NOW",
      playNow: "Play Now",
      viewGame: "Game Details",
      scrollHint: "SCROLL TO EXPLORE",
    },
    stats: {
      products: "Released Products",
      playableTitles: "Playable 3D Titles",
      platforms: "Supported Platforms",
      instantPlay: "Download Needed to Play",
      instantValue: "0 MB",
    },
    featured: {
      eyebrow: "STUDIO SPOTLIGHT",
      heading: "Worlds Open Right Now",
      detailsBtn: "Full Game Page",
      trailerBtn: "Watch Trailer",
      playersUnit: "players",
    },
    catalog: {
      eyebrow: "TUCU STUDIO CATALOG",
      heading: "Studio Releases & Projects",
      sub: "Every title is its own universe. Select any release for trailers, in-game screenshots, and official links to play or download.",
      filterAll: "All",
      filterReleased: "Out Now",
      filterUpcoming: "In Development",
      cardDetails: "View Game Page",
      cardPlay: "Launch Game",
      pipelineBadge: "NEXT PROJECT · STUDIO LAB",
      pipelineTitle: "Unannounced Title Brewing",
      pipelineBody: "TuCu Studio is prototyping upcoming original games. Follow our News feed for the first reveal.",
      pipelineCta: "Read Studio News",
    },
    arcade: {
      eyebrow: "PLAYABLE RIGHT NOW · PARTYPAD COLLECTION",
      heading: "16 Live 3D Games Ready to Launch",
      sub: "All 16 titles inside TuCu Studio's PartyPad ecosystem are live on the web. Pick any game below to host on a TV or play on phones alone.",
      playTv: "Launch TV Host",
      playPhone: "Play on Phone",
      allGamesLink: "See full breakdown on PartyPad page",
    },
    trailers: {
      eyebrow: "TRAILERS & GAMEPLAY",
      heading: "See It in Motion",
      sub: "Captured directly from live gameplay sessions. Click to play with audio.",
      playVideo: "Play Trailer",
      portraitTag: "Mobile Reel",
      landscapeTag: "16:9 Gameplay",
    },
    pillars: {
      eyebrow: "CRAFT PHILOSOPHY",
      heading: "Three Pillars of TuCu Studio",
      items: [
        {
          num: "01",
          title: "Zero Friction to Fun",
          text: "Nothing should stand between an invite and a great match. Whether on web, mobile or PC, players get into the action in seconds.",
        },
        {
          num: "02",
          title: "Tactile Arcade Polish",
          text: "Responsive 60fps spring motion, crisp procedural audio, and unmistakable visual feedback in every interaction.",
        },
        {
          num: "03",
          title: "Built for Real Togetherness",
          text: "Designed around human moments: teamwork, bluffing, clutch comebacks, and rooms erupting in laughter.",
        },
      ],
      moreAbout: "Learn more about TuCu Studio",
    },
    news: {
      eyebrow: "STUDIO JOURNAL",
      heading: "News & Dispatches",
      allNews: "View all articles",
      readMore: "Read article",
      minRead: "min read",
      backToNews: "Back to News",
    },
    gameDetail: {
      backToGames: "All Studio Games",
      releaseLabel: "Release",
      playersLabel: "Players",
      platformsLabel: "Platforms",
      statusLabel: "Status",
      externalNote: "Opens official game or store page in a new tab",
      highlightsHeading: "Key Highlights",
      aboutHeading: "Overview",
      trailersHeading: "Trailers & Videos",
      screenshotsHeading: "In-Game Screenshots",
      subGamesEyebrow: "INCLUDED EXPERIENCES",
      subGamesHeading: "16 Games Inside",
      subGamesSub: "Each experience features its own ruleset, dedicated 3D stage, and instant browser launch.",
      otherGamesHeading: "More from TuCu Studio",
      openLightbox: "Enlarge screenshot",
      closeLightbox: "Close enlarged screenshot",
    },
    aboutPage: {
      eyebrow: "ABOUT TUCU STUDIO",
      heading: "An independent studio building worlds for playing together.",
      storyTitle: "Our Story",
      milestonesTitle: "Milestones",
      milestones: [
        { year: "2026", title: "TuCu Studio founded & PartyPad launched", text: "Shipped our flagship 3D party game platform with 16 playable titles across web and mobile browsers." },
        { year: "2026 Q4", title: "TuCu Studio portal goes live", text: "Launched the official studio home for our growing catalog, dev dispatches, and press resources." },
        { year: "Next", title: "New original titles in development", text: "Prototyping new standalone games across Web, Mobile, and PC around social play." },
      ],
      specsTitle: "Studio Facts",
      specs: [
        ["Studio Name", "TuCu Studio"],
        ["Founded", "2026"],
        ["Location", "Vietnam"],
        ["Focus", "Original Games & Multiplayer Worlds"],
        ["Platforms", "Web, iOS, Android, PC"],
      ],
    },
    pressPage: {
      eyebrow: "PRESS & CREATORS",
      heading: "Official Press Kit",
      sub: "Download official vector logos, marks, brand color tokens, and high-resolution artwork for TuCu Studio and our titles.",
      factSheet: "Fact Sheet",
      logosTitle: "TuCu Studio Logos & Marks",
      logosSub: "Please preserve proportions, clear space, and the signature #FFD433 golden dot when displaying the mark.",
      downloadSvg: "Download SVG",
      downloadPng: "Download PNG",
      colorsTitle: "Brand Color Tokens",
      rulesTitle: "Quick Usage Guidelines",
      rules: [
        "Display the white wordmark + #FFD433 golden dot on #050505 obsidian black or high-contrast dark surfaces.",
        "Do not recolor the golden dot to orange/red, distort aspect ratios, or add heavy drop shadows to the lettering.",
        "Press, streamers, and video creators are welcome to use all screenshots and trailers on this page for coverage and reviews.",
      ],
      gameAssetsTitle: "Per-Game Media Packs",
      viewGamePage: "Open Game Page",
      downloadCover: "Download Cover",
      downloadKeyArt: "Download Key Art",
    },
    ctaBand: {
      eyebrow: "READY TO PLAY?",
      heading: "Start a game night right now.",
      sub: "Jump into TuCu Studio's debut release free in your browser — zero downloads required.",
      primary: "Launch PartyPad",
      secondary: "Press Kit",
    },
    footer: {
      tagline: "Independent game studio in Vietnam. Crafting tactile, joyful games for playing together.",
      colGames: "Games",
      colStudio: "Studio",
      colLang: "Language",
      allGames: "All Games",
      rights: "All rights reserved.",
      extNotice: "Play and Download buttons open the official product site or store in a new tab.",
    },
    notFound: {
      code: "404 · OFF THE MAP",
      heading: "No level exists at these coordinates.",
      sub: "The golden dot rolled somewhere else, or the link you followed is out of bounds.",
      homeBtn: "Back to TuCu Studio",
      gamesBtn: "Browse Games",
    },
  },
};
