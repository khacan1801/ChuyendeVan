export type ThemeId = 'cinema' | 'archive' | 'slate' | 'academic';
export type FontPairId =
  | 'cinema'
  | 'hanoipho'
  | 'radiant'
  | 'campanile'
  | 'minhtu'
  | 'rebahan'
  | 'literary'
  | 'art'
  | 'epic'
  | 'custom';
export type ViewMode = 'present' | 'report';
export type DiffCategory = 'all' | 'identity' | 'situation' | 'omission' | 'symbol';

export interface FontOption {
  id: Exclude<FontPairId, 'custom'>;
  label: string;
  pair: string;
  note: string;
}

export const FONT_OPTIONS: FontOption[] = [
  { id: 'hanoipho', label: 'HaNoiPho (Phudu)', pair: 'Phudu và Charm', note: 'Hoài cổ Hà Nội phố' },
  { id: 'radiant', label: 'OPTIRadiant (Big Shoulders)', pair: 'Big Shoulders và Dancing Script', note: 'Áp phích đứng nét cao' },
  { id: 'campanile', label: 'Campanile (Yeseva One)', pair: 'Yeseva One và Charm', note: 'Cổ điển có chân' },
  { id: 'minhtu', label: 'MinhTu (Chakra Petch)', pair: 'Chakra Petch và Be Vietnam Pro', note: 'Góc cạnh vuông vức' },
  { id: 'rebahan', label: 'Rebahan (Phudu đậm)', pair: 'Phudu đậm và Dancing Script', note: 'Hoài cổ bản dày' },
  { id: 'cinema', label: 'Playfair', pair: 'Playfair và Be Vietnam Pro', note: 'Cổ điển, rõ nét' },
  { id: 'literary', label: 'Cormorant', pair: 'Cormorant và Source Serif 4', note: 'Chất văn học trang trọng' },
  { id: 'art', label: 'Fraunces', pair: 'Fraunces và Lora', note: 'Điện ảnh hoài cổ' },
  { id: 'epic', label: 'Oswald', pair: 'Oswald và Be Vietnam Pro', note: 'Chữ đứng, nhìn xa rõ' },
];

export interface ThemeOption {
  id: ThemeId;
  label: string;
  description: string;
  swatches: [string, string, string];
  tone: 'dark' | 'light';
}

export interface GroupInfo {
  school: string;
  className: string;
  team: string;
  members: string;
  teacher: string;
  schoolYear: string;
}

export interface TimelineMilestone {
  year: string;
  stage: string;
  title: string;
  detail: string;
  badgeNote: string;
}

export interface CharacterDossier {
  id: string;
  name: string;
  faction: 'Tiểu đội 1' | 'Hậu phương và Sông Thạch Hãn' | 'Phía bên kia' | 'Biểu tượng hai phía';
  actor: string;
  novelVersion: string;
  filmVersion: string;
  keyInsight: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  imagePosition?: string;
  imageAspect?: 'portrait' | 'landscape';
}

export interface MediaAsset {
  src: string;
  alt: string;
  caption: string;
}

export const MEDIA_ASSETS = {
  poster: {
    src: '/assets/aistudio/image_03866793.png',
    alt: 'Áp phích chính thức phim điện ảnh Mưa đỏ công chiếu ngày 22 tháng 8 năm 2025',
    caption: 'Áp phích chính thức phim điện ảnh “Mưa đỏ” (khởi chiếu ngày 22/08/2025).',
  },
  bookCover: {
    src: '/assets/aistudio/image_c2118967.png',
    alt: 'Bìa tiểu thuyết Mưa đỏ của nhà văn Chu Lai do Nhà xuất bản Quân đội nhân dân ấn hành',
    caption: 'Bìa tiểu thuyết “Mưa đỏ” của nhà văn Chu Lai (Nhà xuất bản Quân đội nhân dân).',
  },
  chuLaiClassic: {
    src: '/assets/aistudio/image_40921b80.png',
    alt: 'Chân dung nhà văn Chu Lai đeo kính',
    caption: 'Chân dung nhà văn Chu Lai, tác giả tiểu thuyết và kịch bản “Mưa đỏ”.',
  },
  chuLaiField: {
    src: '/assets/aistudio/image_60ba69dc.png',
    alt: 'Nhà văn Chu Lai đội mũ vải ngoài trời',
    caption: 'Nhà văn Chu Lai trong một lần chụp ngoài trời với trang phục giản dị.',
  },
  director: {
    src: '/assets/aistudio/image_f38ea23b.png',
    alt: 'Đạo diễn Đặng Thái Huyền mặc quân phục chào theo điều lệnh',
    caption: 'Đạo diễn, Nghệ sĩ Ưu tú Đặng Thái Huyền trong quân phục.',
  },
  setGroup: {
    src: '/assets/aistudio/image_18fa4917.png',
    alt: 'Tập thể đoàn làm phim Mưa đỏ trên phim trường tại Quảng Trị',
    caption: 'Tập thể ê-kíp và diễn viên trên phim trường rộng 50 héc-ta tại Quảng Trị.',
  },
  cuongNotebook: {
    src: '/assets/aistudio/image_5436e03d.png',
    alt: 'Diễn viên Đỗ Nhật Hoàng trong vai Cường cầm bút chì và sổ tay',
    caption: 'Cường (Đỗ Nhật Hoàng) bên cuốn sổ tay và cây bút chì.',
  },
  cuongStanding: {
    src: '/assets/aistudio/image_6b282676.png',
    alt: 'Diễn viên Đỗ Nhật Hoàng trong vai Cường ôm sổ tay bên khung cửa',
    caption: 'Tạo hình nhân vật Cường (Đỗ Nhật Hoàng) nâng niu cuốn sổ ghi chép.',
  },
  cuongHongClose: {
    src: '/assets/aistudio/image_5d95424d.png',
    alt: 'Cảnh phim Cường và Hồng nhìn nhau đầy xúc động',
    caption: 'Khoảnh khắc giữa Cường (Đỗ Nhật Hoàng) và Hồng (Lê Hạ Anh) trong phim.',
  },
  cuongHongWhite: {
    src: '/assets/aistudio/image_6172beb5.png',
    alt: 'Hồng mặc áo dài trắng đứng đối diện Cường',
    caption: 'Lê Hạ Anh (vai Hồng) và Đỗ Nhật Hoàng (vai Cường) trong tạo hình giao lưu.',
  },
  quangRuins: {
    src: '/assets/aistudio/image_70461afe.png',
    alt: 'Diễn viên Steven Nguyễn trong vai Quang giữa đống đổ nát',
    caption: 'Quang (Steven Nguyễn) giữa khung cảnh đổ nát trên phim trường.',
  },
  quangPistol: {
    src: '/assets/aistudio/image_5692d6e3.png',
    alt: 'Diễn viên Steven Nguyễn trong vai Quang cầm súng ngắn',
    caption: 'Tạo hình nhân vật Quang (Steven Nguyễn) thuộc tuyến đối trọng.',
  },
  hongStage: {
    src: '/assets/aistudio/image_e8ba108e.png',
    alt: 'Diễn viên Lê Hạ Anh trong trang phục áo bà ba hồng và khăn rằn',
    caption: 'Hồng (Lê Hạ Anh) trong tạo hình áo bà ba hồng và khăn rằn quen thuộc.',
  },
  taTrench: {
    src: '/assets/aistudio/image_185a31e1.png',
    alt: 'Tiểu đội trưởng Tạ do Nguyễn Phương Nam thủ vai dưới chiến hào',
    caption: 'Tiểu đội trưởng Tạ (Nguyễn Phương Nam) dưới chiến hào Thành cổ.',
  },
  soldierBunkerWrite: {
    src: '/assets/aistudio/image_33421999.png',
    alt: 'Chiến sĩ Tiểu đội 1 cười tươi bên cuốn sổ tay trong hầm trú ẩn',
    caption: 'Phút lạc quan hiếm hoi của người lính bên cuốn sổ trong hầm hào.',
  },
  soldierSmileHat: {
    src: '/assets/aistudio/image_1588b09a.png',
    alt: 'Chiến sĩ đội mũ tai bèo mỉm cười trong tạo hình phim Mưa đỏ',
    caption: 'Tạo hình chiến sĩ đội mũ tai bèo với nụ cười hiền lành.',
  },
  soldierProfile: {
    src: '/assets/aistudio/image_dcb35960.png',
    alt: 'Góc nghiêng một chiến sĩ Tiểu đội 1 đội mũ tai bèo',
    caption: 'Góc máy cận gương mặt chiến sĩ trẻ dưới bầu trời xám Quảng Trị.',
  },
  soldierTrenchStand: {
    src: '/assets/aistudio/image_3b795ed4.png',
    alt: 'Chiến sĩ Tiểu đội 1 đứng nghiêm trang dưới giao thông hào',
    caption: 'Một thành viên Tiểu đội 1 đứng gác dưới giao thông hào.',
  },
  battleArch: {
    src: '/assets/aistudio/image_d9ff0c15.png',
    alt: 'Cảnh chiến đấu hướng về cổng vòm Thành cổ Quảng Trị đổ nát',
    caption: 'Đại cảnh chiến đấu hướng về cổng vòm Thành cổ trong phim “Mưa đỏ”.',
  },
  riverNight: {
    src: '/assets/aistudio/image_4a8c8152.png',
    alt: 'Cảnh các chiến sĩ vượt sông Thạch Hãn trong đêm giữa lửa pháo',
    caption: 'Trường đoạn vượt sông Thạch Hãn trong đêm giữa làn pháo kích.',
  },
  squadLaugh: {
    src: '/assets/aistudio/image_6bb7adb4.png',
    alt: 'Các chiến sĩ Tiểu đội 1 vui mừng giữa gạch vụn Thành cổ',
    caption: 'Khoảnh khắc đồng đội Tiểu đội 1 sẻ chia niềm vui giữa đổ nát.',
  },
  awardsSelfie: {
    src: '/assets/aistudio/image_b84e2fc4.png',
    alt: 'Dàn diễn viên phim Mưa đỏ chụp ảnh cùng cúp Bông Sen Vàng',
    caption: 'Dàn diễn viên chung vui cùng cúp Bông Sen Vàng sau lễ trao giải.',
  },
  awardsLift: {
    src: '/assets/aistudio/image_f938f17d.png',
    alt: 'Đạo diễn Đặng Thái Huyền và dàn diễn viên nâng cao cúp Bông Sen Vàng',
    caption: 'Đạo diễn Đặng Thái Huyền cùng ê-kíp nâng cao giải Bông Sen Vàng.',
  },
  awardsBanner: {
    src: '/assets/aistudio/image_3b8c7064.png',
    alt: 'Đoàn phim Mưa đỏ trên sân khấu Lễ Bế mạc và Trao giải Liên hoan phim Việt Nam lần thứ 24',
    caption: 'Đoàn phim “Mưa đỏ” tại Lễ Bế mạc Liên hoan phim Việt Nam lần thứ 24.',
  },
} satisfies Record<string, MediaAsset>;

export interface ComparisonRow {
  id: string;
  criterion: string;
  category: Exclude<DiffCategory, 'all'>;
  categoryLabel: string;
  film: string;
  novel: string;
  note: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sectionRef: string;
}

export interface SlideMeta {
  index: number;
  shortTitle: string;
  sectionId: string;
  speakerNote: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'cinema',
    label: 'Sử thi',
    description: 'Tông tối điện ảnh, hợp phòng chiếu thiếu sáng',
    swatches: ['#131110', '#CC3A3E', '#F3ECE1'],
    tone: 'dark',
  },
  {
    id: 'archive',
    label: 'Lưu trữ',
    description: 'Giấy ấm bảo tàng, dễ đọc trong lớp sáng',
    swatches: ['#F7F3EB', '#8C1D22', '#1C1917'],
    tone: 'light',
  },
  {
    id: 'slate',
    label: 'Khói mưa',
    description: 'Xanh đá và đỏ gạch Thành cổ, dịu mắt',
    swatches: ['#121A21', '#D45D47', '#EDF2F4'],
    tone: 'dark',
  },
  {
    id: 'academic',
    label: 'Học thuật',
    description: 'Sáng gọn xanh đậm, hợp khi in giấy',
    swatches: ['#FAF9F6', '#9E1F24', '#142136'],
    tone: 'light',
  },
];

export const DEFAULT_GROUP_INFO: GroupInfo = {
  school: 'Trường Trung học phổ thông Bến Cát',
  className: '12C14',
  team: 'Tổ 4',
  members: 'Tổ 4 (mở mục Thông tin nhóm để bổ sung tên thành viên)',
  teacher: 'Chưa điền tên giáo viên hướng dẫn',
  schoolYear: '2026-2027',
};

export const REPORT_TITLE = {
  eyebrow: 'Báo cáo nghiên cứu khoa học, lĩnh vực Văn học và Nghệ thuật',
  main: 'Tìm hiểu một tác phẩm nghệ thuật chuyển thể từ văn học',
  subtitle:
    'Trường hợp phim “Mưa đỏ” (2025) chuyển thể từ tiểu thuyết cùng tên của nhà văn Chu Lai',
  field: 'Khoa học xã hội và hành vi (Văn học và Nghệ thuật)',
  statusNotice:
    'Trạng thái: BẢN MẪU THAM KHẢO. Học sinh cần đọc lại, chỉnh theo giọng văn của nhóm và điền tên thành viên thật trước khi nộp bài.',
};

export const COVER_METADATA = [
  { label: 'Nguyên tác văn học', value: 'Tiểu thuyết “Mưa đỏ” (Chu Lai, năm 2016, 332 trang)' },
  {
    label: 'Tác phẩm chuyển thể',
    value: 'Phim điện ảnh “Mưa đỏ” (Đặng Thái Huyền, năm 2025, 124 phút)',
  },
  { label: 'Bối cảnh lịch sử', value: '81 ngày đêm bảo vệ Thành cổ Quảng Trị mùa hè năm 1972' },
  {
    label: 'Quá trình chuyển thể',
    value: 'Kịch bản (2010), tiểu thuyết (2016), sân khấu (2022, 2023), phim (2025)',
  },
  {
    label: 'Đơn vị sản xuất',
    value: 'Điện ảnh Quân đội nhân dân, Galaxy Studio và HKFilm',
  },
  {
    label: 'Công chiếu và doanh thu',
    value: 'Ngày 22/08/2025, đạt 714 tỷ đồng với hơn 8,1 triệu vé',
  },
];

export const SLIDES_META: SlideMeta[] = [
  {
    index: 0,
    shortTitle: 'Bìa báo cáo',
    sectionId: 'sec-cover',
    speakerNote:
      'Kính thưa cô và cả lớp, hôm nay Tổ 4 xin trình bày chuyên đề tìm hiểu phim “Mưa đỏ” ra mắt năm 2025, được chuyển thể từ tiểu thuyết cùng tên của nhà văn Chu Lai. Vì mỗi trang chiếu chỉ giữ ý chính thật ngắn, phần thuyết minh sẽ diễn giải thêm để cả lớp theo dõi mạch bài rõ ràng.',
  },
  {
    index: 1,
    shortTitle: 'Đường đi 2010-2025',
    sectionId: 'sec-journey',
    speakerNote:
      'Điểm đáng chú ý đầu tiên của “Mưa đỏ” nằm ở đường đi ngược dòng so với thói quen chuyển thể thông thường. Nhà văn Chu Lai viết kịch bản điện ảnh từ năm 2010, sáu năm trước khi cuốn tiểu thuyết được in vào năm 2016. Sau đó câu chuyện đi qua sân khấu kịch nói năm 2022 và chèo năm 2023, rồi mới trở lại màn ảnh rộng năm 2025.',
  },
  {
    index: 2,
    shortTitle: 'Văn học và Điện ảnh',
    sectionId: 'sec-theory',
    speakerNote:
      'Trước khi đối chiếu cụ thể, Tổ 4 xin nhắc lại một nguyên lý quan trọng. Chuyển thể là diễn giải lại câu chuyện bằng phương tiện mới chứ không sao chép từng chữ. Văn học tạo cảm xúc qua dòng chữ, độc thoại và sự tưởng tượng riêng của người đọc. Điện ảnh lại chạm vào người xem bằng khung hình, âm thanh và tiết tấu ngay trước mắt.',
  },
  {
    index: 3,
    shortTitle: 'Nguyên tác 2016',
    sectionId: 'sec-novel',
    speakerNote:
      '“Mưa đỏ” là tiểu thuyết thứ mười bốn của nhà văn Chu Lai, do Nhà xuất bản Quân đội nhân dân ấn hành năm 2016 với 332 trang. Ông từng là Đại tá và cựu lính đặc công, dành khoảng ba năm đi thực tế trước khi hoàn thành sách. Khi nói về 81 ngày đêm năm 1972, ông chia sẻ rằng dù viết kiểu gì hay phim lớn đến đâu cũng chỉ chạm tới một lát cắt của Thành cổ Quảng Trị.',
  },
  {
    index: 4,
    shortTitle: 'Phim 2025',
    sectionId: 'sec-film',
    speakerNote:
      'Ở bản điện ảnh công chiếu ngày 22/08/2025, Nghệ sĩ Ưu tú Đặng Thái Huyền đảm nhận vai trò đạo diễn và nhà văn Chu Lai viết kịch bản. Đoàn phim dựng phim trường rộng 50 héc-ta tại Quảng Trị, được lực lượng công binh rà phá bom mìn, quay thực địa 52 ngày trong tổng số 81 ngày bám trường. Nhiều thương binh thật cũng tham gia diễn xuất để giữ cảm giác chân thực cho người xem.',
  },
  {
    index: 5,
    shortTitle: 'Nhân vật',
    sectionId: 'sec-characters',
    speakerNote:
      'Trên màn chiếu lúc này là hồ sơ đối chiếu từng nhân vật chính. Khi chuyển qua Cường, Quang, Tạ, Sen hay Hai người mẹ, cả lớp sẽ thấy rõ phần giữ lại và phần điều chỉnh giữa hai bản. Một điểm cốt lõi được bảo toàn trọn vẹn là Tiểu đội 1 có bảy người, lần lượt hy sinh và chỉ còn Tấn, cậu lính trẻ tuổi nhất, sống sót.',
  },
  {
    index: 6,
    shortTitle: 'Giống và khác (13 ý)',
    sectionId: 'sec-framework',
    speakerNote:
      'Để so sánh mạch lạc theo đúng dàn ý bài văn nghị luận văn học, Tổ 4 chia phần đối chiếu thành hai trục rõ ràng là nội dung và nghệ thuật. Trước hết là năm điểm giống về nội dung từ 5a đến 5e cùng năm điểm giống về nghệ thuật từ 6a đến 6e. Sau khi bấm sang thẻ điểm khác nhau, cả lớp sẽ thấy năm điểm khác về nội dung từ 8a đến 8e và sáu điểm khác về nghệ thuật từ 9a đến 9f, kèm theo lý giải vì sao có cả sự gặp gỡ lẫn những cú rẽ riêng.',
  },
  {
    index: 7,
    shortTitle: 'Bốn khác biệt lớn',
    sectionId: 'sec-comparison',
    speakerNote:
      'Từ khung so sánh tổng thể, Tổ 4 chọn ra bốn khác biệt tiêu biểu nhất để cả lớp dễ nhớ. Thứ nhất là cảnh lư hương cháy chuyển từ nhà Cường sang nhà Quang với ý nghĩa đảo ngược. Thứ hai là nhân vật Sen từ giả điên thành điên thật. Thứ ba là hoàn cảnh hy sinh của anh Tạ. Thứ tư là số lần đấu tay đôi giữa Cường và Quang tăng lên dày đặc. Ngay trang tiếp theo là bảng đối chiếu đầy đủ mười bảy tiêu chí.',
  },
  {
    index: 8,
    shortTitle: 'Bảng so sánh 17 tiêu chí',
    sectionId: 'sec-comparison-table',
    speakerNote:
      'Đây là bảng đối chiếu đầy đủ mười bảy khác biệt giữa phim điện ảnh năm 2025 và tiểu thuyết năm 2016. Các thành viên Tổ 4 đã chia thành bốn nhóm gồm nhân dạng, tình huống, lược bỏ và biểu tượng để cả lớp dễ tra cứu. Khi thuyết trình trên lớp có thể để chế độ từng phần chữ lớn, hoặc bấm nút hiện đủ mười bảy dòng để quan sát toàn cảnh cùng lúc.',
  },
  {
    index: 9,
    shortTitle: 'Biểu tượng chuyển mã',
    sectionId: 'sec-symbols',
    speakerNote:
      'Trong số những chi tiết thêm mới, hai biểu tượng chuyển mã đáng chú ý nhất là bản giao hưởng “Mưa đỏ” và chiếc khăn hình chữ S. Ở truyện, Cường viết thư và nhật ký gửi mẹ bên Pháp, còn lên phim anh viết bản giao hưởng để dàn nhạc trình diễn ở cuối phim. Riêng hình ảnh hai người lính ở hai phía cùng nắm hai đầu chiếc khăn tạo thành chữ S gợi lên nỗi đau chia cắt đất nước.',
  },
  {
    index: 10,
    shortTitle: 'Kỷ lục 714 tỷ',
    sectionId: 'sec-impact',
    speakerNote:
      'Về sức lan tỏa, bộ phim rời rạp ngày 29/09/2025 với doanh thu 714 tỷ đồng và hơn 8,1 triệu vé bán ra, mức doanh thu cao nhất phòng vé Việt Nam tính đến cuối năm 2025. Phim còn giành Bông Sen Vàng tại Liên hoan phim Việt Nam lần thứ 24, Cánh diều vàng 2025, sáu giải Ngôi Sao Xanh và được gửi dự sơ tuyển hạng mục Phim quốc tế hay nhất tại giải Oscar lần thứ 98.',
  },
  {
    index: 11,
    shortTitle: 'Tranh cãi đa chiều',
    sectionId: 'sec-debate',
    speakerNote:
      'Để bài nghiên cứu giữ thái độ khách quan, Tổ 4 cũng nêu những ý kiến phản biện bên cạnh lời khen. Nhà thơ, cựu chiến binh Lê Bá Dương cho rằng lối đánh giặc trong phim chưa sát thực tế chiến trường Quảng Trị, còn cựu chiến binh Trịnh Hòa Bình bày tỏ lo ngại về cảnh đốt tù binh vì có thể gây tổn thương tinh thần hòa hợp dân tộc. Song song đó, nhiều cựu chiến binh khác vẫn ghi nhận bộ phim gợi lại niềm tự hào về thế hệ đi trước.',
  },
  {
    index: 12,
    shortTitle: 'Câu hỏi ôn tập',
    sectionId: 'sec-quiz',
    speakerNote:
      'Bây giờ Tổ 4 mời cả lớp cùng tham gia tám câu hỏi trắc nghiệm ngắn để ôn lại nội dung vừa nghe. Mỗi lần màn hình chỉ hiện một câu thật lớn để ngồi cuối lớp vẫn đọc rõ. Sau khi chọn đáp án, phần giải thích và mục tham chiếu sẽ hiện lên ngay để cả lớp đối chiếu.',
  },
  {
    index: 13,
    shortTitle: 'Kết luận',
    sectionId: 'sec-conclusion',
    speakerNote:
      'Nhìn chung, sự tương đồng và khác biệt giữa tiểu thuyết và phim “Mưa đỏ” không triệt tiêu nhau mà bổ sung giá trị nhận thức, mở ra hai con đường để thế hệ trẻ hôm nay chạm vào ký ức lịch sử và trân trọng hòa bình. Khi thực hiện chuyên đề trong Tổ 4 lớp 12C14, các thành viên rèn được thói quen kiểm chứng tư liệu và lắng nghe nhiều góc nhìn trước khi nhận xét. Xin cảm ơn cô và cả lớp đã lắng nghe.',
  },
];

export const RESEARCH_OBJECTIVES = [
  {
    num: '01',
    text: 'Hệ thống hóa cơ sở lý luận về việc chuyển thể tác phẩm văn học thành điện ảnh.',
  },
  {
    num: '02',
    text: 'Giới thiệu khái quát tiểu thuyết nguyên tác năm 2016 và bộ phim chuyển thể năm 2025.',
  },
  {
    num: '03',
    text: 'Chỉ ra những yếu tố được giữ nguyên, thay đổi, lược bỏ, thêm thắt và chuyển đổi phương tiện biểu đạt.',
  },
  {
    num: '04',
    text: 'Đánh giá thành công, hạn chế, tác động xã hội và rút ra bài học kinh nghiệm.',
  },
];

export const RESEARCH_METHODS = [
  {
    title: 'Nghiên cứu tài liệu',
    desc: 'Thu thập và tổng hợp tư liệu từ tiểu thuyết gốc, bộ phim, báo chí chính thống cùng các buổi phỏng vấn tác giả và đạo diễn.',
  },
  {
    title: 'So sánh và đối chiếu',
    desc: 'Đặt nguyên tác cạnh bản phim để nhận diện điểm giống và điểm khác, sau đó lập thành bảng theo dõi.',
  },
  {
    title: 'Phân tích và tổng hợp',
    desc: 'Khảo sát từng yếu tố chuyển thể rồi khái quát thành nhận định chung về giá trị nghệ thuật và giới hạn.',
  },
  {
    title: 'Phương pháp liên ngành',
    desc: 'Kết hợp kiến thức văn học, điện ảnh, lịch sử và văn hóa học để lý giải hiện tượng chuyển thể.',
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '2010',
    stage: 'Khởi nguồn',
    title: 'Kịch bản điện ảnh gốc',
    detail:
      'Nhà văn Chu Lai phá lệ viết câu chuyện Thành cổ Quảng Trị dưới dạng kịch bản điện ảnh, sớm hơn sáu năm so với ngày tiểu thuyết ra đời.',
    badgeNote: 'Văn bản đầu tiên',
  },
  {
    year: '2016',
    stage: 'Văn học',
    title: 'Tiểu thuyết “Mưa đỏ” xuất bản',
    detail:
      'Nhà xuất bản Quân đội nhân dân ấn hành cuốn sách dày 332 trang sau ba năm đi thực tế; tác phẩm giành giải A cuộc thi tiểu thuyết của Hội Nhà văn Việt Nam năm 2016.',
    badgeNote: 'Tái bản các năm 2017, 2019 và 2025',
  },
  {
    year: '2019-2021',
    stage: 'Ghi nhận',
    title: 'Giải A Bộ Quốc phòng và sân khấu',
    detail:
      'Tiểu thuyết đoạt giải A của Bộ Quốc phòng (giai đoạn 2014-2019). Đến năm 2021, kịch bản chèo cùng tên của Chu Lai đoạt giải A của Hội Nghệ sĩ Sân khấu Việt Nam.',
    badgeNote: 'Lan tỏa sang loại hình sân khấu',
  },
  {
    year: '2022',
    stage: 'Kịch nói',
    title: 'Vở kịch “Bản giao hưởng máu”',
    detail:
      'Nhà hát Kịch nói Quân đội dàn dựng dưới sự chỉ đạo của đạo diễn, Nghệ sĩ Nhân dân Lê Hùng.',
    badgeNote: 'Lần đưa lên sân khấu thứ nhất',
  },
  {
    year: '2023',
    stage: 'Chèo truyền thống',
    title: 'Vở chèo “Mưa đỏ”',
    detail:
      'Soạn giả Đức Minh chuyển thể, Nghệ sĩ Nhân dân Trịnh Thúy Mùi đạo diễn và Đoàn Chèo Hải Phòng dàn dựng.',
    badgeNote: 'Lần đưa lên sân khấu thứ hai',
  },
  {
    year: '2024-2025',
    stage: 'Điện ảnh',
    title: 'Khởi quay và công chiếu',
    detail:
      'Đoàn phim ghi hình từ ngày 02/11/2024 đến ngày 21/01/2025 (52 ngày quay trong tổng số 81 ngày bám phim trường 50 héc-ta tại Quảng Trị), sau đó công chiếu ngày 22/08/2025.',
    badgeNote: 'Khép lại vòng chuyển thể',
  },
];

export const THEORY_COMPARISON = {
  literature: {
    heading: 'Ngôn ngữ văn học',
    medium: 'Chữ viết và trí tưởng tượng',
    traits: [
      'Dùng miêu tả, trần thuật, độc thoại nội tâm và giọng điệu riêng.',
      'Mang tính gián tiếp nên mỗi người đọc tự hình dung gương mặt và không gian theo cách của mình.',
      'Đào sâu hồi ức phức tạp và những chuyển biến tâm lý kéo dài.',
      'Ví dụ, nỗi nhớ mẹ của người lính hiện lên qua nhiều trang thư và nhật ký.',
    ],
  },
  cinema: {
    heading: 'Ngôn ngữ điện ảnh',
    medium: 'Hình ảnh và âm thanh tổng hợp',
    traits: [
      'Dùng khuôn hình, góc quay, ánh sáng, màu sắc, dựng phim, diễn xuất và tiếng động.',
      'Tác động trực quan vào thị giác và thính giác của người xem ngay tức thời.',
      'Chịu giới hạn thời lượng chiếu rạp 124 phút nên ưu tiên nhịp dựng cô đọng và kịch tính.',
      'Ví dụ, nỗi nhớ mẹ được gợi lại bằng một ánh mắt, một kỷ vật hoặc bản nhạc không lời.',
    ],
  },
};

export const ADAPTATION_CRITERIA = [
  {
    title: 'Giữ tinh thần nguyên tác',
    desc: 'Bảo toàn giá trị nhân văn và tư tưởng cốt lõi thay vì sao chép cơ học từng dòng chữ.',
  },
  {
    title: 'Phát huy ngôn ngữ điện ảnh',
    desc: 'Kể lại câu chuyện hiệu quả bằng hình ảnh, âm thanh, ánh sáng và diễn xuất.',
  },
  {
    title: 'Sáng tạo có cơ sở',
    desc: 'Mọi phần lược bỏ, thêm thắt hay thay đổi chi tiết đều cần phục vụ nhịp phim và logic thẩm mỹ.',
  },
  {
    title: 'Tác động tích cực tới công chúng',
    desc: 'Khơi gợi suy ngẫm lịch sử, cảm xúc nhân văn và thúc đẩy người xem tìm đọc nguyên tác.',
  },
];

export const NOVEL_HIGHLIGHTS = [
  { label: 'Tác giả', value: 'Nhà văn Chu Lai (Đại tá, cựu lính đặc công)' },
  {
    label: 'Vị trí sáng tác',
    value: 'Tiểu thuyết thứ mười bốn và là tác phẩm đầu tiên ông viết về Thành cổ Quảng Trị',
  },
  {
    label: 'Ấn hành',
    value: 'Nhà xuất bản Quân đội nhân dân, năm 2016, độ dài 332 trang',
  },
  {
    label: 'Giải thưởng',
    value: 'Giải A Hội Nhà văn Việt Nam năm 2016 và giải A Bộ Quốc phòng (2014-2019)',
  },
  {
    label: 'Góc nhìn đa chiều',
    value:
      'Viết về cả hai phía chiến tuyến và đưa vào các nhân vật lịch sử có thật như Võ Nguyên Giáp, Lê Đức Thọ, Xuân Thủy hay Nguyễn Thị Bình',
  },
];

export const FILM_CREDITS = [
  {
    label: 'Tên đầy đủ',
    value: 'Mưa đỏ, phụ đề Máu xương đổ xuống, Đất trời lưu danh (tên tiếng Anh là Red Rain)',
  },
  {
    label: 'Thể loại và nhãn',
    value: 'Lịch sử, chiến tranh, chính kịch; thời lượng 124 phút; gắn nhãn T13',
  },
  { label: 'Ngày công chiếu', value: 'Ngày 22/08/2025, nhân dịp kỷ niệm 80 năm Quốc khánh 2/9' },
  {
    label: 'Đạo diễn và biên kịch',
    value: 'Nghệ sĩ Ưu tú Đặng Thái Huyền đạo diễn; nhà văn Chu Lai viết kịch bản',
  },
  {
    label: 'Ê-kíp sáng tạo',
    value:
      'Sản xuất Nguyễn Trí Viễn, quay phim Nghệ sĩ Nhân dân Lý Thái Dũng, dựng phim Thân Thị Thu Hằng, âm nhạc Cao Đình Thắng và cố vấn Nghệ sĩ Nhân dân Nguyễn Thanh Vân',
  },
];

export const FILM_PRODUCTION_FACTS = [
  { value: '50 ha', label: 'Phim trường Quảng Trị', sub: 'Xã Hải Lệ và Triệu Thượng' },
  { value: '52/81', label: 'Ngày quay thực địa', sub: 'Gợi nhắc 81 ngày đêm năm 1972' },
  { value: '10+ tỉnh', label: 'Địa bàn khảo sát', sub: 'Có cảnh ghi hình tại Paris, Pháp' },
  { value: '67-56 kg', label: 'Đình Khang giảm cân', sub: 'Nhập vai Tú trong nửa tháng' },
];

export const FILM_MUSIC_NOTES = [
  {
    title: 'Nhạc nền giao hưởng',
    detail:
      'Nhạc sĩ Cao Đình Thắng soạn, phối cùng giảng viên Trường Đại học Văn hóa Nghệ thuật Quân đội, do Trung tá, ca sĩ Đỗ Thị Phương Mai thể hiện.',
  },
  {
    title: 'Ca khúc “Còn gì đẹp hơn”',
    detail:
      'Diễn viên Nguyễn Hùng sáng tác và thể hiện (bài hát đồng hành, không dùng trong phim), từng đứng đầu bảng xếp hạng Daily Viral Songs của Spotify tại Việt Nam.',
  },
  {
    title: 'Ca khúc “Nỗi đau giữa hòa bình”',
    detail:
      'Nhạc sĩ Nguyễn Văn Chung sáng tác và ca sĩ Hòa Minzy thể hiện, để lại dư âm sâu lắng sau giờ xem phim.',
  },
];

export const CHARACTERS: CharacterDossier[] = [
  {
    id: 'cuong',
    name: 'Cường',
    faction: 'Tiểu đội 1',
    actor: 'Đỗ Nhật Hoàng',
    novelVersion:
      'Đặng Huy Cường, 22 tuổi, sinh viên năm cuối Nhạc viện, quê Hưng Yên lớn lên ở Hà Nội. Anh từ bỏ cơ hội du học tại Nhạc viện Tchaikovsky để ra trận, thường viết thư và nhật ký gửi mẹ ở Paris.',
    filmVersion:
      'Vũ Kiên Cường, sinh viên năm ba Nhạc viện. Anh sáng tác bản giao hưởng “Mưa đỏ” (được dàn nhạc trình diễn ở phần hậu danh đề) và có nhiều cảnh đối đầu tay đôi với Quang.',
    keyInsight:
      'Việc đổi từ thư từ, nhật ký sang bản giao hưởng giúp tính cách sinh viên Nhạc viện của Cường phát huy đúng thế mạnh âm thanh của điện ảnh.',
    image: MEDIA_ASSETS.cuongNotebook.src,
    imageAlt: MEDIA_ASSETS.cuongNotebook.alt,
    imageCaption: MEDIA_ASSETS.cuongNotebook.caption,
    imagePosition: 'object-top',
    imageAspect: 'portrait',
  },
  {
    id: 'quang',
    name: 'Quang',
    faction: 'Phía bên kia',
    actor: 'Steven Nguyễn',
    novelVersion:
      'Nguyễn Văn Quang, chỉ huy Đại đội Hắc Báo phía Việt Nam Cộng hòa. Cảnh lư hương cháy không xảy ra tại nhà anh và cả hai ít khi giao chiến tay đôi (chỉ có hai cảnh).',
    filmVersion:
      'Nguyễn Phúc Quang. Cảnh lư hương tổ tiên cháy rụi diễn ra tại nhà Quang với hàm ý gia tiên phản đối; các màn đấu tay đôi với Cường xuất hiện dày đặc xuyên suốt phim.',
    keyInsight:
      'Tuyến đối trọng này tiếp tục giữ tinh thần nhìn chiến tranh từ hai phía để khắc rõ bi kịch chia cắt.',
    image: MEDIA_ASSETS.quangRuins.src,
    imageAlt: MEDIA_ASSETS.quangRuins.alt,
    imageCaption: MEDIA_ASSETS.quangRuins.caption,
    imagePosition: 'object-top',
    imageAspect: 'portrait',
  },
  {
    id: 'hong',
    name: 'Hồng',
    faction: 'Hậu phương và Sông Thạch Hãn',
    actor: 'Lê Hạ Anh',
    novelVersion:
      'Cô lái đò trên sông Thạch Hãn ở Quảng Trị, đồng thời là người yêu của Cường và điểm tựa tinh thần giữa bom đạn.',
    filmVersion:
      'Y tá kiêm người lái đò sông Thạch Hãn; cuối phim chị cùng mẹ Cường viếng mộ anh ở phần hậu danh đề.',
    keyInsight:
      'Nhân vật kết nối mạch tình cảm và sự gắn bó giữa hậu phương với chiến trường.',
    image: MEDIA_ASSETS.hongStage.src,
    imageAlt: MEDIA_ASSETS.hongStage.alt,
    imageCaption: MEDIA_ASSETS.hongStage.caption,
    imagePosition: 'object-top',
    imageAspect: 'landscape',
  },
  {
    id: 'ta',
    name: 'Tạ',
    faction: 'Tiểu đội 1',
    actor: 'Nguyễn Phương Nam',
    novelVersion:
      'Tiểu đội trưởng quê Cao Bằng, có con trai 13 tuổi. Ông hy sinh vì bị bắn lén ở ngã ba Long Hưng.',
    filmVersion:
      'Đổi quê sang Thanh Hóa và có con gái nhỏ 3-4 tuổi. Ông hy sinh khá sớm khi lao ra cứu Sen. Vai diễn này mang về cho Nguyễn Phương Nam giải Nam diễn viên phụ xuất sắc tại Liên hoan phim Việt Nam lần thứ 24 và Cánh diều 2025.',
    keyInsight:
      'Cách đổi quê và tình huống hy sinh làm tăng kịch tính trực diện, giúp người xem dễ đồng cảm ngay trong khung hình.',
    image: MEDIA_ASSETS.taTrench.src,
    imageAlt: MEDIA_ASSETS.taTrench.alt,
    imageCaption: MEDIA_ASSETS.taTrench.caption,
    imagePosition: 'object-top',
    imageAspect: 'landscape',
  },
  {
    id: 'sen',
    name: 'Sen',
    faction: 'Tiểu đội 1',
    actor: 'Lê Hoàng Long',
    novelVersion:
      'Chiến sĩ đặc công quê Sài Gòn. Trong truyện anh giả điên để đi hôi của trên xác lính, vì thế cái chết mang sắc thái bi tráng của sự chuộc lỗi.',
    filmVersion:
      'Bị điên thật sau cú sốc chiến trường, trở thành hình ảnh phơi bày chấn thương tâm lý nặng nề do chiến tranh.',
    keyInsight:
      'Thay đổi này làm giảm tầng tâm lý chuộc lỗi của văn học nhưng tạo sự thương cảm nhanh hơn trên màn ảnh.',
    image: '/assets/aistudio/sen_real.jpg',
    imageAlt: 'Diễn viên Lê Hoàng Long trong vai Sen dưới chiến hào phim Mưa đỏ',
    imageCaption: 'Sen (Lê Hoàng Long) dưới chiến hào Thành cổ trong phim “Mưa đỏ”.',
    imagePosition: 'object-top',
    imageAspect: 'portrait',
  },
  {
    id: 'binh',
    name: 'Bình “vẩu”',
    faction: 'Tiểu đội 1',
    actor: 'Lâm Thanh Nhã',
    novelVersion:
      'Sinh viên Mỹ thuật quê Quảng Trị. Trước lúc hy sinh, anh kịp trao lại các bản vẽ nhờ Cường mang về cho cha.',
    filmVersion:
      'Đổi quê sang Sài Gòn. Cảnh hy sinh diễn ra nhanh, không kịp trăn trối nên một số nhà phê bình nhận xét nhân vật chưa đủ chiều sâu.',
    keyInsight:
      'Chi tiết này cho thấy sự đánh đổi khó tránh khi rút gọn cuốn sách 332 trang vào 124 phút chiếu rạp.',
    image: '/assets/aistudio/binh_real.jpg',
    imageAlt: 'Diễn viên Lâm Thanh Nhã trong vai Bình vẩu cầm súng chiến đấu',
    imageCaption: 'Bình “vẩu” (Lâm Thanh Nhã) trong cảnh chiến đấu khốc liệt.',
    imagePosition: 'object-top',
    imageAspect: 'landscape',
  },
  {
    id: 'hai',
    name: 'Hải “gù”',
    faction: 'Tiểu đội 1',
    actor: 'Nguyễn Hùng',
    novelVersion: 'Công nhân điện nước quê Hà Tây, sát cánh cùng đồng đội trong Tiểu đội 1.',
    filmVersion:
      'Đổi quê sang Quảng Nam. Diễn viên Nguyễn Hùng cũng là tác giả kiêm ca sĩ của ca khúc đồng hành “Còn gì đẹp hơn”.',
    keyInsight:
      'Sự thay đổi quê quán mở rộng nét đại diện vùng miền của bảy chiến sĩ cùng hội tụ tại Quảng Trị.',
    image: '/assets/aistudio/hai_real.jpg',
    imageAlt: 'Diễn viên Nguyễn Hùng trong vai Hải gù mỉm cười',
    imageCaption: 'Hải “gù” (Nguyễn Hùng) với nụ cười hiền lành giữa khói lửa.',
    imagePosition: 'object-top',
    imageAspect: 'portrait',
  },
  {
    id: 'tu-tan',
    name: 'Tú và Tấn',
    faction: 'Tiểu đội 1',
    actor: 'Đình Khang (Tú) và Trần Gia Huy (Tấn)',
    novelVersion:
      'Tú là học sinh giỏi văn; Tấn trẻ tuổi nhất tiểu đội (mới 15 tuổi) và là người duy nhất sống sót.',
    filmVersion:
      'Giữ nguyên kết cục bi tráng khi lần lượt cả tiểu đội hy sinh, chỉ còn Tấn ở lại. Diễn viên Đình Khang giảm từ 67 kg xuống 56 kg trong nửa tháng để vào vai Tú.',
    keyInsight:
      'Nhờ giữ nguyên chứng nhân sống sót, bản phim bảo toàn được dư âm bi tráng của nguyên tác.',
    image: MEDIA_ASSETS.squadLaugh.src,
    imageAlt: MEDIA_ASSETS.squadLaugh.alt,
    imageCaption: 'Tinh thần lạc quan của các chiến sĩ trẻ trong Tiểu đội 1.',
    imagePosition: 'object-center',
    imageAspect: 'landscape',
  },
  {
    id: 'mothers',
    name: 'Hai người mẹ',
    faction: 'Biểu tượng hai phía',
    actor: 'Đinh Thúy Hà (bà Vân) và Thân Thúy Hà (bà Kiều)',
    novelVersion:
      'Mẹ Cường là bà Lan, Thứ trưởng Bộ Ngoại giao tham gia đàm phán Paris. Cuối truyện, hai người mẹ tình cờ gặp nhau khi viếng mộ con và cùng thắp hương.',
    filmVersion:
      'Phần hậu danh đề cho thấy Hồng cùng mẹ Cường (bà Vân) thăm mộ con, còn mẹ Quang (bà Kiều) thăm mộ Quang.',
    keyInsight:
      'Đây là hình tượng xúc động bậc nhất về nỗi đau chung của người mẹ và ước vọng hòa hợp dân tộc.',
    image: '/assets/aistudio/mothers_real.jpg',
    imageAlt: 'Đinh Thúy Hà vai bà Vân và Thân Thúy Hà vai bà Kiều trong phim Mưa đỏ',
    imageCaption: 'Hai người mẹ ở hai phía chiến tuyến: bà Vân (Đinh Thúy Hà) và bà Kiều (Thân Thúy Hà).',
    imagePosition: 'object-center',
    imageAspect: 'landscape',
  },
];

export const KEPT_PILLARS = [
  'Tư tưởng nhân văn về sự hy sinh tuổi trẻ vì độc lập, thống nhất, khát vọng hòa bình và hòa hợp dân tộc.',
  'Bối cảnh 81 ngày đêm bảo vệ Thành cổ Quảng Trị mùa hè năm 1972 gắn với bàn đàm phán Paris.',
  'Hệ thống nhân vật cốt lõi gồm Tiểu đội 1 (bảy người), cặp đối trọng Cường và Quang, Hồng cùng hai người mẹ.',
  'Kết cục bi tráng khi cả tiểu đội lần lượt hy sinh, Cường ngã xuống vào ngày cuối và chỉ còn Tấn sống sót.',
  'Cảnh vượt sông Thạch Hãn cùng lời thề “K3 Tam Đảo còn thì Thành cổ còn” (bản phim đổi tên đơn vị thành K3 Tam Sơn).',
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'cuong-name',
    criterion: 'Tên nhân vật Cường',
    category: 'identity',
    categoryLabel: 'Nhân dạng',
    film: 'Vũ Kiên Cường, sinh viên năm ba Nhạc viện',
    novel: 'Đặng Huy Cường, 22 tuổi, sinh viên năm cuối',
    note: 'Điều chỉnh tên gọi và tuổi đời nhân vật.',
  },
  {
    id: 'quang-name',
    criterion: 'Tên nhân vật Quang',
    category: 'identity',
    categoryLabel: 'Nhân dạng',
    film: 'Nguyễn Phúc Quang',
    novel: 'Nguyễn Văn Quang',
    note: 'Thay đổi tên đệm trên bản phim.',
  },
  {
    id: 'ta-home',
    criterion: 'Quê quán của Tạ',
    category: 'identity',
    categoryLabel: 'Nhân dạng',
    film: 'Thanh Hóa',
    novel: 'Cao Bằng',
    note: 'Giảm tính hồ sơ chiến sĩ cụ thể nhưng gần gũi hơn với người xem.',
  },
  {
    id: 'ta-child',
    criterion: 'Con của Tạ',
    category: 'identity',
    categoryLabel: 'Nhân dạng',
    film: 'Con gái 3-4 tuổi',
    novel: 'Con trai 13 tuổi',
    note: 'Tăng cảm giác xót xa khi người cha hy sinh lúc con còn nhỏ.',
  },
  {
    id: 'incense',
    criterion: 'Cảnh lư hương cháy',
    category: 'situation',
    categoryLabel: 'Tình huống',
    film: 'Diễn ra tại nhà Quang, hàm ý gia tiên phản đối',
    novel: 'Diễn ra tại nhà Cường, mang ý nghĩa tích cực',
    note: 'Đảo ngược điểm rơi và dụng ý biểu trưng.',
  },
  {
    id: 'river',
    criterion: 'Cảnh vượt sông Thạch Hãn',
    category: 'situation',
    categoryLabel: 'Tình huống',
    film: 'Dài khoảng 4 phút, chủ yếu là pháo bắn xuống sông',
    novel: 'Kéo dài cả chương với B52, pháo sáng, pháo chùm khốc liệt',
    note: 'Thời lượng 124 phút buộc phim phải nén trường đoạn.',
  },
  {
    id: 'duel',
    criterion: 'Đấu tay đôi Cường và Quang',
    category: 'situation',
    categoryLabel: 'Tình huống',
    film: 'Xuất hiện dày đặc, gần như xuyên suốt phim',
    novel: 'Rất hiếm khi xảy ra, chỉ có 2 cảnh',
    note: 'Tăng xung đột trực diện theo nhịp phim đại chúng.',
  },
  {
    id: 'sen',
    criterion: 'Nhân vật Sen',
    category: 'situation',
    categoryLabel: 'Tình huống',
    film: 'Bị điên thật do cú sốc chiến trường',
    novel: 'Giả điên để hôi của, cái chết mang nghĩa chuộc lỗi',
    note: 'Đơn giản hóa xung đột đạo đức, nhấn vào chấn thương tâm lý.',
  },
  {
    id: 'ta-death',
    criterion: 'Hoàn cảnh Tạ hy sinh',
    category: 'situation',
    categoryLabel: 'Tình huống',
    film: 'Hy sinh khá sớm khi lao ra cứu Sen',
    novel: 'Bị bắn lén tại ngã ba Long Hưng',
    note: 'Gắn sự hy sinh trực tiếp vào tình đồng đội trong khung hình.',
  },
  {
    id: 'binh-death',
    criterion: 'Bình trước khi mất',
    category: 'omission',
    categoryLabel: 'Lược bỏ',
    film: 'Diễn ra nhanh, không kịp trăn trối',
    novel: 'Trao lại bản vẽ nhờ Cường mang về cho cha',
    note: 'Rút gọn tuyến phụ nên nhân vật mờ nhạt hơn.',
  },
  {
    id: 'hai-home',
    criterion: 'Quê quán của Hải “gù”',
    category: 'identity',
    categoryLabel: 'Nhân dạng',
    film: 'Quảng Nam',
    novel: 'Hà Tây',
    note: 'Mở rộng nét đại diện vùng miền cho Tiểu đội 1.',
  },
  {
    id: 'binh-home',
    criterion: 'Quê quán của Bình “vẩu”',
    category: 'identity',
    categoryLabel: 'Nhân dạng',
    film: 'Sài Gòn',
    novel: 'Quảng Trị',
    note: 'Thay đổi quê quán để đủ ba miền Bắc, Trung, Nam.',
  },
  {
    id: 'unit-oath',
    criterion: 'Tên đơn vị và lời thề',
    category: 'identity',
    categoryLabel: 'Nhân dạng',
    film: '“K3 Tam Sơn còn, thành cổ còn”',
    novel: '“K3 Tam Đảo còn thì Thành cổ còn”',
    note: 'Đổi tên hư cấu từ đơn vị K3 Tam Đảo có thật.',
  },
  {
    id: 'mother-ending',
    criterion: 'Nhân vật mẹ Cường và kết phim',
    category: 'omission',
    categoryLabel: 'Lược bỏ',
    film: 'Bà Vân, cùng Hồng viếng mộ Cường; mẹ Quang (bà Kiều) viếng mộ Quang',
    novel: 'Bà Lan, Thứ trưởng Bộ Ngoại giao dự bàn đàm phán Paris; gặp mẹ Quang và cùng thắp hương',
    note: 'Tiết chế tuyến ngoại giao, giữ tinh thần hòa giải ở phần hậu danh đề.',
  },
  {
    id: 'history-figures',
    criterion: 'Nhân vật lịch sử có thật',
    category: 'omission',
    categoryLabel: 'Lược bỏ',
    film: 'Không nhắc trực tiếp và giảm cảnh bàn đàm phán',
    novel: 'Có nhắc tên Võ Nguyên Giáp, Lê Đức Thọ, Xuân Thủy, Nguyễn Thị Bình',
    note: 'Chịu ảnh hưởng từ thời lượng, kiểm duyệt và tinh thần hòa hợp.',
  },
  {
    id: 'symphony',
    criterion: 'Sáng tác của Cường',
    category: 'symbol',
    categoryLabel: 'Biểu tượng',
    film: 'Bản giao hưởng “Mưa đỏ” trình diễn ở cuối phim',
    novel: 'Thư và nhật ký gửi mẹ ở Paris',
    note: 'Chuyển đổi từ con chữ văn học sang âm nhạc điện ảnh.',
  },
  {
    id: 's-scarf',
    criterion: 'Biểu tượng khăn hình chữ S',
    category: 'symbol',
    categoryLabel: 'Biểu tượng',
    film: 'Thêm cảnh Cường và Quang lúc ngã xuống mỗi người cầm một đầu khăn tạo hình chữ S',
    novel: 'Không có chi tiết này',
    note: 'Sáng tạo điện ảnh nhấn mạnh nỗi đau chia cắt đất nước.',
  },
];

export interface ComparativePoint {
  code: string;
  title: string;
  detail: string;
  short: string;
}

export const COMPARATIVE_FRAMEWORK = {
  introFraming:
    'Theo tinh thần lý luận điện ảnh của André Bazin, phim chuyển thể được tạo ra để mở cuộc đối thoại mới với tác phẩm văn học bằng ngôn ngữ thị giác chứ không thay thế hay thu hẹp trang sách.',
  transitionQuote:
    'Nếu lớp nền lịch sử giúp tiểu thuyết và điện ảnh gặp nhau ở cùng một ký ức, thì chính ranh giới giữa trang sách và màn ảnh rộng lại tạo nên những cú rẽ riêng.',
  similarContent: [
    {
      code: '5a',
      title: 'Đề tài và chủ đề',
      short: 'Cùng khai thác 81 ngày đêm Thành cổ Quảng Trị (1972)',
      detail:
        'Cả hai đều đặt trọng tâm vào chiến tranh cách mạng mùa hè đỏ lửa năm 1972, ngợi ca lòng yêu nước, tình đồng đội, sự hy sinh tuổi trẻ và khát vọng hòa bình.',
    },
    {
      code: '5b',
      title: 'Hiện thực chiến trường',
      short: 'Bom đạn khốc liệt, ranh giới sống chết mong manh',
      detail:
        'Hai phiên bản cùng tái hiện bức tranh chiến tranh chân thực đến nghẹt thở với pháo dập, đổ nát và sự mong manh của mạng người nơi Thành cổ.',
    },
    {
      code: '5c',
      title: 'Hệ thống nhân vật nòng cốt',
      short: 'Giữ trọn Tiểu đội 1, Quang, Hồng và hai người mẹ',
      detail:
        'Bản phim trung thành giữ lại bảy chiến sĩ Tiểu đội 1 (Cường, Tạ, Sen, Bình, Hải, Tú, Tấn) cùng tuyến đối diện (Quang) và hậu phương (Hồng, hai người mẹ).',
    },
    {
      code: '5d',
      title: 'Tâm lý con người',
      short: 'Không thần thánh hóa người lính giữa lằn ranh sinh tử',
      detail:
        'Cả sách lẫn phim đều khắc họa sự giằng xé rất thật giữa bản năng sinh tồn với lý tưởng, đặt nỗi sợ đời thường cạnh ý chí kiên cường.',
    },
    {
      code: '5e',
      title: 'Thông điệp nhân văn',
      short: 'Cái giá đắt của độc lập và giá trị hòa bình',
      detail:
        'Hai tác phẩm khẳng định chiến tranh luôn đặt lý tưởng cạnh tình người, nhắc người đọc và người xem hiểu sâu giá trị của những năm tháng bình yên.',
    },
  ] as ComparativePoint[],
  similarArt: [
    {
      code: '6a',
      title: 'Tính toàn vẹn nguyên tác',
      short: 'Giữ vững “xương sống” cốt truyện từ Chu Lai',
      detail:
        'Dù lược giản tình tiết, bộ phim vẫn dựa chặt vào lõi xung đột và mạch câu chuyện do nhà văn Chu Lai xây dựng từ nguyên tác.',
    },
    {
      code: '6b',
      title: 'Hệ thống biểu tượng',
      short: 'Mưa đỏ, máu, đất đá Thành cổ và kỷ vật',
      detail:
        'Những hình ảnh giàu sức gợi như mưa đỏ, sông Thạch Hãn, kỷ vật hay lá thư và bản nhạc xuất hiện xuyên suốt để nối mạch cảm xúc.',
    },
    {
      code: '6c',
      title: 'Cấu trúc xung đột',
      short: 'Mở đầu, thắt nút, cao trào rồi lắng đọng',
      detail:
        'Cả hai vận hành theo mạch tự sự chặt chẽ, đẩy dần căng thẳng chiến trường lên đỉnh điểm rồi khép lại bằng dư âm mất mát.',
    },
    {
      code: '6d',
      title: 'Thủ pháp tương phản',
      short: 'Đặt bom đạn tàn bạo sát cạnh tuổi trẻ mềm mại',
      detail:
        'Khói lửa và cái chết luôn đứng ngay bên cạnh tình yêu, ước mơ học hành và sự sẻ chia chân thành giữa các đồng đội trẻ.',
    },
    {
      code: '6e',
      title: 'Nhịp cảm xúc bi tráng',
      short: 'Cài khoảng lặng quý giá sau mỗi đợt cao trào',
      detail:
        'Cả hai biết tiết chế tiết tấu để người tiếp nhận kịp lắng lại, thấm thía nỗi đau mất mát lẫn khí phách anh hùng ca.',
    },
  ] as ComparativePoint[],
  similarReason:
    'Những gặp gỡ chặt chẽ này bắt nguồn từ cùng một cội nguồn tư liệu lịch sử về mùa hè năm 1972, cùng bám vào “xương sống” câu chuyện của nhà văn Chu Lai và cùng mang cảm hứng tri ân thế hệ đã ngã xuống.',
  diffContent: [
    {
      code: '8a',
      title: 'Độ rộng cốt truyện',
      short: 'Đa tuyến, nhánh phụ so với tinh giản một trục chính',
      detail:
        'Tiểu thuyết mở nhiều nhánh phụ, đan xen quá khứ và hiện tại cùng nhiều không gian mặt trận lẫn hậu phương. Phim cắt hoặc gộp tình tiết phụ để dồn lực vào trục xung đột chính.',
    },
    {
      code: '8b',
      title: 'Chiều sâu tâm lý',
      short: 'Độc thoại dài hơi so với hành động và ánh mắt trực diện',
      detail:
        'Trang sách có dung lượng mổ xẻ giằng xé âm thầm và độc thoại kéo dài. Điện ảnh thu gọn nội tâm vào đối thoại ngắn, ánh mắt và khoảnh khắc bùng nổ trên khuôn hình.',
    },
    {
      code: '8c',
      title: 'Phủ sóng đời sống',
      short: 'Nhiều lát cắt xã hội so với nhóm nhân vật tiêu biểu',
      detail:
        'Tiểu thuyết phản ánh biên độ rộng gồm nhiều thế hệ và góc nhìn. Phim thu hẹp vào các gương mặt trung tâm để khán giả đồng cảm tức thì.',
    },
    {
      code: '8d',
      title: 'Tư liệu hậu phương',
      short: 'Dày dặn bối cảnh xã hội so với chắt lọc theo cảm xúc',
      detail:
        'Sách dung nạp nhiều mô tả cụ thể về bàn đàm phán Paris và hoàn cảnh từng gia đình. Phim chắt lọc chặt chẽ các chi tiết phục vụ trực tiếp cho mạch cảm xúc màn ảnh.',
    },
    {
      code: '8e',
      title: 'Tính kịch và đối đầu',
      short: 'Dàn trải, suy tư so với dồn nén kịch tính tức thì',
      detail:
        'Phim đẩy mạnh mâu thuẫn trực diện như các màn đấu tay đôi giữa Cường và Quang để tạo sức hút rạp. Tiểu thuyết phân bổ xung đột dàn trải, trầm lắng và thiên về suy ngẫm.',
    },
  ] as ComparativePoint[],
  diffArt: [
    {
      code: '9a',
      title: 'Góc máy và ánh sáng',
      short: 'Câu chữ gợi tưởng tượng so với khung hình và bảng màu',
      detail:
        'Tiểu thuyết dựng không gian qua ngôn từ để người đọc tự hình dung. Phim điều khiển cảm xúc bằng cận cảnh, toàn cảnh, chuyển động máy, ánh sáng và gam màu.',
    },
    {
      code: '9b',
      title: 'Kịch tính và sân khấu',
      short: 'Nút thắt bất ngờ, dàn dựng không gian theo trường đoạn',
      detail:
        'Phim chiếu rạp tận dụng bố cục trường đoạn, dàn dựng nhóm và nhịp tương tác mang sắc thái sân khấu để tạo điểm nhấn mạnh mẽ hơn.',
    },
    {
      code: '9c',
      title: 'Diễn xuất trực quan',
      short: 'Lời kể miêu tả so với hình thể, nét mặt và đài từ',
      detail:
        'Nhân vật trong sách hiện lên qua lời kể nhà văn, còn lên phim được thổi hồn trực tiếp bằng ánh mắt, cử chỉ và hành động sống động của diễn viên.',
    },
    {
      code: '9d',
      title: 'Kỹ xảo và phục trang',
      short: 'Bối cảnh 50 héc-ta, khói lửa, cháy nổ trực quan',
      detail:
        'Điện ảnh huy động hóa trang, phục trang, khói lửa và phim trường quy mô lớn để tái hiện chiến trường hoành tráng trước mắt khán giả.',
    },
    {
      code: '9e',
      title: 'Nhạc phim và âm thanh',
      short: 'Im lặng trên giấy so với nhạc giao hưởng và tiếng bom',
      detail:
        'Tiểu thuyết để người đọc tự tưởng tượng âm thanh từ chữ viết. Phim cộng hưởng nhạc nền giao hưởng với tiếng bom đạn, tiếng gió, tiếng thở và khoảng lặng.',
    },
    {
      code: '9f',
      title: 'Trần thuật và thời gian',
      short: 'Đa thanh co giãn so với tuyến tính 124 phút bằng ống kính',
      detail:
        'Sách có người kể chuyện linh hoạt, co giãn hồi ức và bình luận triết lý. Phim chịu giới hạn thời lượng tuyến tính, cắt dựng nhanh và dùng máy quay kể chuyện.',
    },
  ] as ComparativePoint[],
  diffReason:
    'Sự rẽ nhánh xuất phát từ quy luật loại hình (chữ viết đa tuyến đối lập nghe nhìn tuyến tính), giới hạn 124 phút chiếu rạp, điều kiện sản xuất và cơ chế tiếp nhận chủ động của người đọc so với tiếp nhận trực quan tức thì của khán giả rạp.',
  synthesisNote:
    'Mỗi phiên bản “Mưa đỏ” đều giữ giá trị riêng không thể thay thế. Tiểu thuyết của Chu Lai neo giữ chiều sâu tư tưởng cùng sức nặng tư liệu, còn bộ phim năm 2025 đưa lịch sử chạm trực tiếp tới giác quan và số đông công chúng. Tương đồng lẫn khác biệt cùng làm giàu nhận thức, nhắc người trẻ biết chọn lọc khi đọc và xem tác phẩm lịch sử để trân trọng hòa bình hôm nay.',
};

export const DIFFERENCE_REASONS = [
  {
    num: '01',
    title: 'Quy luật loại hình và thời lượng',
    desc: 'Chữ viết đa tuyến chuyển sang nghe nhìn tuyến tính, buộc phải chọn lọc cuốn sách 332 trang vào 124 phút chiếu rạp.',
  },
  {
    num: '02',
    title: 'Kiểm duyệt và tinh thần hòa hợp',
    desc: 'Tiết chế chi tiết nhạy cảm, quá khứ tàn nhẫn hoặc nhân vật lịch sử trực tiếp để hướng về sự hòa giải.',
  },
  {
    num: '03',
    title: 'Cơ chế tiếp nhận và ngân sách',
    desc: 'Người đọc tiếp nhận chậm rãi, chủ động còn khán giả rạp cần nhịp trực quan tức thì qua hình ảnh, diễn xuất và âm thanh.',
  },
  {
    num: '04',
    title: 'Thông điệp của thời đại mới',
    desc: 'Dịch chuyển từ một lát cắt bi tráng nguyên tác sang khúc ca giàu cảm xúc, đề cao hòa bình và lòng tri ân.',
  },
];

export const IMPACT_STATS = [
  {
    value: '714 tỷ',
    unit: 'đồng doanh thu',
    detail: 'Mức cao nhất lịch sử phòng vé Việt Nam tính đến lúc rời rạp ngày 29/09/2025, vượt phim “Mai”',
  },
  {
    value: '8,1+ triệu',
    unit: 'lượt vé bán ra',
    detail: 'Phim chiến tranh Việt Nam cán mốc 100 tỷ đồng nhanh nhất',
  },
  {
    value: '15 ngày',
    unit: 'chạm mốc 500 tỷ',
    detail: 'Tốc độ doanh thu kỷ lục của điện ảnh trong nước năm 2025',
  },
  {
    value: '9.9/10',
    unit: 'điểm trên MoMo',
    detail: 'Chiếu lại trên TV360, kênh Quốc phòng Việt Nam, VTV3 và VTV8',
  },
];

export const FILM_AWARDS = [
  {
    event: 'Liên hoan phim Việt Nam lần thứ 24',
    result:
      'Đoạt Bông Sen Vàng cho Phim truyện điện ảnh xuất sắc cùng bốn giải khác gồm Thiết kế mỹ thuật, Nam diễn viên phụ (Nguyễn Phương Nam), Kỹ xảo điện ảnh và Thiết kế âm thanh.',
  },
  {
    event: 'Giải Cánh diều năm 2025',
    result: 'Đoạt Cánh diều vàng, giải Đạo diễn xuất sắc và Nam diễn viên phụ xuất sắc.',
  },
  {
    event: 'Giải Ngôi Sao Xanh lần thứ 12',
    result:
      'Giành sáu giải thưởng, trong đó có Phim điện ảnh hay nhất và Đạo diễn điện ảnh xuất sắc nhất (Đặng Thái Huyền).',
  },
  {
    event: 'Giải Mai Vàng 2025 và Oscar lần thứ 98',
    result:
      'Đoạt giải Phim điện ảnh tại Mai Vàng 2025. Phim đại diện Việt Nam gửi dự sơ tuyển hạng mục Phim quốc tế hay nhất tại giải Oscar lần thứ 98, tuy không lọt vào danh sách rút gọn 15 phim cuối cùng.',
  },
];

export const QUOTES = {
  chuLai: {
    text: '“380 ngàn tấn bom đánh xuống. Có tử sỹ một ngày ‘chết’ tới 7 lần. Số người hy sinh nhiều quá không đem sang sông được phải chôn tại chỗ, tiếp tục chịu pháo dập bom dồn... Viết kiểu gì cũng không bao giờ có thể lột tả hết tinh thần Quảng Trị. Bộ phim này có vạm vỡ tới mấy cũng chỉ là một lát cắt mà thôi.”',
    author: 'Nhà văn Chu Lai',
    source: 'Trả lời VietnamPlus, ngày 23/07/2025',
  },
  dangThaiHuyen: {
    text: '“Ngồi trong phòng đọc kịch bản lần đầu, nước mắt tôi không thể ngừng rơi. Chi tiết làm tôi khóc rất nhiều khi đọc kịch bản cũng như trên phim trường là cảnh những người lính vượt sông. Dưới pháo kích của địch, họ hy sinh chỉ có thể gọi ‘Mẹ ơi, chị ơi.’”',
    author: 'Đạo diễn Đặng Thái Huyền',
    source: 'Trả lời VietnamPlus, ngày 23/07/2025',
  },
  leBaDuong: {
    text: '“Lối đánh giặc trong phim không phải là lối đánh của chúng tôi thời đó, ít nhất tại chiến trường Quảng Trị.”',
    author: 'Nhà thơ Lê Bá Dương',
    source: 'Cựu chiến binh Thành cổ Quảng Trị',
  },
  trinhHoaBinh: {
    text: '“Cảnh lính VNCH đốt tù binh là không đúng, họ không làm thế đâu. Qua đoạn này người xem có thể nghĩ lính VNCH rất dã man, hung bạo. Thực tế thì họ cũng là người Việt, sống nhân văn.”',
    author: 'Cựu chiến binh Trịnh Hòa Bình',
    source: 'Ý kiến phản biện về tính lịch sử và hòa hợp',
  },
};

export const CRITICISM_POINTS = [
  {
    title: 'Tính xác thực chiến thuật và đời sống',
    desc: 'Một số cựu chiến binh nhận xét phần lớn trận đánh diễn ra quanh Thành cổ thay vì liên tục bên trong lòng thành. Các chi tiết ăn gạo sống, rắn sống, nuôi chim vành khuyên hay đấu võ tay đôi cũng bị xem là thiếu thực tế.',
  },
  {
    title: 'Tranh cãi về cảnh tra tấn tù binh',
    desc: 'Cảnh binh lính phía Việt Nam Cộng hòa đốt sống tù binh bị nhiều cựu chiến binh cho là chưa phù hợp với thực tế, dễ tạo hiểu lầm về những người lính cùng dòng máu Việt.',
  },
  {
    title: 'Nhận xét chuyên môn từ báo chí',
    desc: 'Các báo VnExpress, ELLE Man và Hoa Học Trò khen ngợi quy mô dàn dựng, kỹ xảo, âm thanh nhưng góp ý tuyến tình cảm, một số lời thoại còn mang tính minh họa, phần lồng tiếng nhuốm màu sân khấu và nhân vật phụ như Bình chưa sâu.',
  },
  {
    title: 'Ý kiến ghi nhận từ cựu chiến binh khác',
    desc: 'Song song với những phản biện, vẫn có nhiều cựu chiến binh đánh giá bộ phim tương đối sát với tình hình chiến trường và bày tỏ niềm tự hào vì câu chuyện giữ Thành cổ được kể lại.',
  },
];

export const LESSONS = [
  'Một tác phẩm chuyển thể thuyết phục cần giữ được tinh thần nhân văn của nguyên tác và khai thác thế mạnh riêng của điện ảnh chứ không phải sao chép từng chữ.',
  'Nhà làm phim cần cân bằng giữa sự chân thực lịch sử với sáng tạo nghệ thuật, đồng thời thận trọng trước những hư cấu dễ gây tổn thương tới tinh thần hòa hợp dân tộc.',
  'Người trẻ nên đọc nguyên tác trước hoặc song song khi xem phim để cảm nhận đầy đủ giá trị tác phẩm và rèn tư duy phản biện.',
];

export const RECOMMENDATIONS = [
  {
    audience: 'Nhà trường và giáo viên',
    detail:
      'Khuyến khích học sinh đọc nguyên tác trước khi xem phim chuyển thể, tổ chức thảo luận đối chiếu để bồi dưỡng tư duy phản biện cùng tình yêu văn học, lịch sử.',
  },
  {
    audience: 'Nhà làm phim',
    detail:
      'Cân nhắc kỹ các yếu tố hư cấu lịch sử, tham vấn cựu chiến binh và nhà sử học nhằm giữ thế cân bằng giữa sáng tạo và trách nhiệm xã hội.',
  },
  {
    audience: 'Học sinh',
    detail:
      'Chủ động tìm đọc các tác phẩm văn học được chuyển thể, trân trọng cả bản gốc lẫn bản phái sinh và tiếp nhận có chọn lọc.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Điểm đặc biệt nhất trong quá trình chuyển thể ngược dòng của “Mưa đỏ” là gì?',
    options: [
      'Phim được quay trước rồi mới viết kịch bản',
      'Chu Lai viết kịch bản điện ảnh (2010) trước khi in tiểu thuyết (2016)',
      'Tác phẩm vốn là một tập thơ dài rồi chuyển thành truyện tranh',
      'Phim chỉ dựa vào vở chèo 2023 chứ không liên quan tới tiểu thuyết',
    ],
    correctIndex: 1,
    explanation:
      'Nhà văn Chu Lai viết “Mưa đỏ” dưới dạng kịch bản điện ảnh từ năm 2010, sớm hơn sáu năm so với lúc tiểu thuyết ra mắt năm 2016. Sau khi đi qua kịch nói năm 2022 và chèo năm 2023, câu chuyện mới trở lại màn ảnh rộng năm 2025.',
    sectionRef: 'Mục 1.1 và 5.1',
  },
  {
    id: 'q2',
    question: 'Phim điện ảnh “Mưa đỏ” (2025) do ai đạo diễn và đạt doanh thu bao nhiêu?',
    options: [
      'Đạo diễn Lê Hùng, đạt 420 tỷ đồng',
      'Đạo diễn Nguyễn Thanh Vân, đạt 500 tỷ đồng',
      'Đạo diễn Đặng Thái Huyền, đạt 714 tỷ đồng',
      'Đạo diễn Trịnh Thúy Mùi, đạt 610 tỷ đồng',
    ],
    correctIndex: 2,
    explanation:
      'Phim do Nghệ sĩ Ưu tú Đặng Thái Huyền đạo diễn, công chiếu ngày 22/08/2025 và rời rạp ngày 29/09/2025 với doanh thu 714 tỷ đồng cùng hơn 8,1 triệu vé bán ra.',
    sectionRef: 'Mục 4.1 và 6.1',
  },
  {
    id: 'q3',
    question: 'Sáng tác của nhân vật Cường đã được chuyển đổi như thế nào khi lên phim?',
    options: [
      'Từ tranh sơn dầu sang phim hoạt hình ngắn',
      'Từ thư và nhật ký gửi mẹ ở Paris sang bản giao hưởng “Mưa đỏ”',
      'Từ thơ lục bát sang bài phát biểu tại bàn đàm phán',
      'Từ truyện ngắn sang chương trình phát thanh',
    ],
    correctIndex: 1,
    explanation:
      'Trong tiểu thuyết, Cường viết thư và nhật ký gửi mẹ ở Paris. Lên phim, anh sáng tác bản giao hưởng “Mưa đỏ” để dàn nhạc trình diễn ở phần hậu danh đề, dùng âm thanh thay cho con chữ.',
    sectionRef: 'Mục 5.3 và 5.4',
  },
  {
    id: 'q4',
    question: 'Nhân vật Sen thay đổi ra sao từ tiểu thuyết sang điện ảnh?',
    options: [
      'Trong truyện sống sót duy nhất, lên phim hy sinh đầu tiên',
      'Trong truyện giả điên để hôi của, lên phim bị điên thật',
      'Trong truyện quê Thanh Hóa, lên phim quê Cao Bằng',
      'Trong truyện là lính phía bên kia, lên phim là lính Giải phóng',
    ],
    correctIndex: 1,
    explanation:
      'Trong nguyên tác, Sen giả điên để hôi của trên xác lính nên cái chết mang sắc thái chuộc lỗi. Khi lên phim, Sen bị điên thật nhằm nhấn mạnh chấn thương tâm lý chiến tranh.',
    sectionRef: 'Mục 5.3',
  },
  {
    id: 'q5',
    question: 'Ai là người duy nhất sống sót trong Tiểu đội 1 gồm bảy chiến sĩ?',
    options: ['Cường', 'Hải “gù”', 'Tú', 'Tấn'],
    correctIndex: 3,
    explanation:
      'Cả Tiểu đội 1 lần lượt hy sinh, Cường ngã xuống vào ngày cuối cùng và chỉ còn Tấn, cậu lính trẻ tuổi nhất (15 tuổi trong truyện), sống sót ở cả hai phiên bản.',
    sectionRef: 'Mục 3.2 và 4.3',
  },
  {
    id: 'q6',
    question: 'Hoàn cảnh hy sinh của Tiểu đội trưởng Tạ khác nhau như thế nào giữa hai bản?',
    options: [
      'Truyện bị bắn lén ở ngã ba Long Hưng, phim hy sinh khi cứu Sen',
      'Truyện hy sinh trên sông Thạch Hãn, phim hy sinh tại Paris',
      'Truyện hy sinh khi cứu Bình, phim bị bắn lén ở Long Hưng',
      'Cả hai phiên bản đều giữ nguyên hoàn cảnh hy sinh',
    ],
    correctIndex: 0,
    explanation:
      'Ở bản phim, Tạ hy sinh khá sớm khi lao ra cứu Sen. Còn trong tiểu thuyết, ông bị bắn lén tại ngã ba Long Hưng.',
    sectionRef: 'Mục 5.3 và bảng đối chiếu',
  },
  {
    id: 'q7',
    question: 'Vở kịch nói chuyển thể từ “Mưa đỏ” năm 2022 còn có tên gọi nào khác?',
    options: [
      'Dòng sông đỏ',
      'Bản giao hưởng máu',
      'Tám mươi mốt ngày đêm',
      'Nỗi đau giữa hòa bình',
    ],
    correctIndex: 1,
    explanation:
      'Vở kịch nói năm 2022 do Nghệ sĩ Nhân dân Lê Hùng đạo diễn còn có tên là “Bản giao hưởng máu”. Riêng “Nỗi đau giữa hòa bình” là tên ca khúc của Nguyễn Văn Chung do Hòa Minzy thể hiện.',
    sectionRef: 'Mục 3.3 và 4.4',
  },
  {
    id: 'q8',
    question: 'Ý nào sau đây không nằm trong bốn nguyên nhân tạo nên sự khác biệt giữa phim và truyện?',
    options: [
      'Đặc trưng loại hình và giới hạn thời lượng 124 phút so với 332 trang',
      'Yêu cầu kiểm duyệt và chủ trương hòa hợp dân tộc',
      'Thị hiếu khán giả đại chúng và thông điệp thời đại mới',
      'Tác giả tiểu thuyết từ chối cho phép giữ nguyên bối cảnh Quảng Trị',
    ],
    correctIndex: 3,
    explanation:
      'Nhà văn Chu Lai là người trực tiếp chấp bút kịch bản phim và bối cảnh 81 ngày đêm Thành cổ Quảng Trị được giữ nguyên. Ba ý còn lại mới là những nguyên nhân được phân tích trong báo cáo.',
    sectionRef: 'Mục 5.5',
  },
];

export const BIBLIOGRAPHY = [
  'Chu Lai (2016), Mưa đỏ (tiểu thuyết), Nhà xuất bản Quân đội nhân dân, Hà Nội, 332 trang (tái bản các năm 2017, 2019 và 2025).',
  'Wikipedia tiếng Việt, mục từ “Mưa đỏ (tiểu thuyết)”. https://vi.wikipedia.org/wiki/Mưa_đỏ_(tiểu_thuyết)',
  'Wikipedia tiếng Việt, mục từ “Mưa đỏ (phim)”. https://vi.wikipedia.org/wiki/Mưa_đỏ_(phim)',
  'Minh Anh (23/07/2025), “Mưa đỏ: Nhà văn Chu Lai phá lệ, đạo diễn Thái Huyền khóc khi đọc kịch bản”, VietnamPlus (Thông tấn xã Việt Nam).',
  'Nguyễn Hoàng Sáu (29/04/2016), “Mưa đỏ, sức hấp dẫn vẹn nguyên của một mảng đề tài lớn”, Báo Quân đội nhân dân.',
  'Nguyệt Hà (24/04/2016), “Nhà văn Chu Lai: Món nợ chiến tranh chưa lúc nào vơi”, Báo Công an Nhân dân.',
  'Ngọc Ánh (30/09/2025), “Mưa đỏ tranh giải Oscar”, Báo điện tử Tiền Phong.',
  'Quế Chi (17/12/2025), “Mưa đỏ trượt đề cử Oscar”, Báo điện tử VnExpress.',
  'Box Office Vietnam, thống kê doanh thu phòng vé phim “Mưa đỏ” (2025), dẫn theo Wikipedia tiếng Việt.',
];
