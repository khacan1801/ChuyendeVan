import {
  ADAPTATION_CRITERIA,
  BIBLIOGRAPHY,
  CHARACTERS,
  COMPARATIVE_FRAMEWORK,
  COVER_METADATA,
  CRITICISM_POINTS,
  DIFFERENCE_REASONS,
  FILM_AWARDS,
  FILM_CREDITS,
  FILM_MUSIC_NOTES,
  FILM_PRODUCTION_FACTS,
  IMPACT_STATS,
  KEPT_PILLARS,
  LESSONS,
  MEDIA_ASSETS,
  NOVEL_HIGHLIGHTS,
  QUOTES,
  RECOMMENDATIONS,
  REPORT_TITLE,
  RESEARCH_METHODS,
  RESEARCH_OBJECTIVES,
  SLIDES_META,
  THEORY_COMPARISON,
  TIMELINE_MILESTONES,
  type GroupInfo,
} from '../data/reportData';
import { AdaptationBridgeDiagram } from './CitadelArt';
import { CharacterExplorer, ComparisonTable } from './InteractiveWidgets';
import { MiniQuiz } from './MiniQuiz';

interface ReportViewProps {
  groupInfo: GroupInfo;
  onOpenGroupModal: () => void;
  forcePrintLayout?: boolean;
}

export function ReportView({
  groupInfo,
  onOpenGroupModal,
  forcePrintLayout = false,
}: ReportViewProps) {
  return (
    <div className="mx-auto max-w-[1320px] px-5 pb-20 pt-8 md:px-8 md:pt-12">
      <div className="report-main-grid grid gap-10 lg:grid-cols-12">
        {/* Sticky Left Table of Contents Rail */}
        <aside className="report-toc-rail no-print hidden lg:col-span-3 lg:block">
          <div className="sticky top-[132px] border-t border-[var(--border-strong)] pt-4">
            <p className="font-mono text-xs text-[var(--muted)]">Mục lục báo cáo</p>
            <nav aria-label="Mục lục báo cáo" className="mt-3 space-y-1">
              {SLIDES_META.map((item) => (
                <a
                  key={item.sectionId}
                  href={`#${item.sectionId}`}
                  className="flex items-baseline gap-2.5 py-1.5 text-sm text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                >
                  <span className="font-mono text-xs tabular-nums text-[var(--accent)]">
                    {String(item.index + 1).padStart(2, '0')}
                  </span>
                  <span>{item.shortTitle}</span>
                </a>
              ))}
            </nav>

            <div className="mt-6 border-t border-[var(--border)] pt-4 text-xs text-[var(--muted)]">
              <p className="font-medium text-[var(--ink-secondary)]">{groupInfo.school}</p>
              <p className="mt-0.5">
                {groupInfo.team}, lớp {groupInfo.className} · Năm học {groupInfo.schoolYear}
              </p>
              <button
                type="button"
                onClick={onOpenGroupModal}
                className="mt-2 cursor-pointer text-[var(--accent)] underline underline-offset-4 hover:opacity-80"
              >
                Chỉnh sửa thông tin nhóm
              </button>
            </div>
          </div>
        </aside>

        {/* Main Continuous Long-Form Editorial Column */}
        <main className="space-y-14 lg:col-span-9">
          {/* 01. Cover */}
          <section
            id="sec-cover"
            className="report-section scroll-mt-36 border-b border-[var(--border)] pb-12"
          >
            <div className="grid items-stretch gap-8 md:grid-cols-12">
              <div className="flex flex-col justify-between md:col-span-7">
                <div>
                  <p className="text-xs font-medium text-[var(--muted)]">
                    {groupInfo.school} · Lớp {groupInfo.className} · {groupInfo.team} · Năm học {groupInfo.schoolYear}
                  </p>
                  <p className="mt-4 font-mono text-xs text-[var(--accent)]">
                    {REPORT_TITLE.eyebrow}
                  </p>
                  <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.12] text-[var(--ink)] sm:text-5xl">
                    {REPORT_TITLE.main}
                  </h1>
                  <p className="mt-4 text-lg leading-relaxed text-[var(--ink-secondary)]">
                    {REPORT_TITLE.subtitle}
                  </p>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    Lĩnh vực {REPORT_TITLE.field}
                  </p>
                  <p className="mt-4 border-y border-[var(--border)] py-2.5 text-xs leading-relaxed text-[var(--muted)]">
                    {REPORT_TITLE.statusNotice}
                  </p>
                </div>

                <div className="mt-6 space-y-1.5 text-sm text-[var(--ink-secondary)]">
                  <p>
                    <span className="text-[var(--muted)]">Người thực hiện</span>{' '}
                    <span className="font-medium text-[var(--ink)]">{groupInfo.members}</span>
                  </p>
                  <p>
                    <span className="text-[var(--muted)]">Giáo viên hướng dẫn</span>{' '}
                    <span className="font-medium text-[var(--ink)]">{groupInfo.teacher}</span>
                  </p>
                </div>
              </div>

              <figure className="flex flex-col md:col-span-5">
                <div className="overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)] shadow-md">
                  <img
                    src={MEDIA_ASSETS.poster.src}
                    alt={MEDIA_ASSETS.poster.alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[2/3] max-h-[430px] w-full object-cover object-center"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[var(--muted)]">
                  Hình 1. {MEDIA_ASSETS.poster.caption}
                </figcaption>
              </figure>
            </div>

            <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-[var(--border)] pt-6 sm:grid-cols-2 lg:grid-cols-3">
              {COVER_METADATA.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs text-[var(--muted)]">{item.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-[var(--ink)]">{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* 02. Introduction */}
          <section
            id="sec-intro"
            className="report-section scroll-mt-36 space-y-6 border-b border-[var(--border)] pb-12"
          >
            <div>
              <p className="font-mono text-xs text-[var(--accent)]">Chương 1</p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)]">
                Lý do chọn đề tài và phương pháp nghiên cứu
              </h2>
            </div>

            <div className="max-w-3xl space-y-4 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
              <p className="drop-cap">
                Chuyển thể văn học thành điện ảnh cho thấy mối gắn bó giữa hai loại hình nghệ thuật.
                Văn học trao cho tác phẩm chất liệu tư tưởng cùng cốt truyện, còn điện ảnh kể lại
                câu chuyện ấy bằng hình ảnh và âm thanh riêng. Trong đời sống văn hóa Việt Nam hiện
                nay, phim “Mưa đỏ” (2025) do Đặng Thái Huyền đạo diễn tạo sức lan tỏa rất rộng khi
                đạt doanh thu 714 tỷ đồng, mức cao nhất lịch sử phòng vé trong nước tính đến cuối
                năm 2025.
              </p>
              <p>
                {COMPARATIVE_FRAMEWORK.introFraming}
              </p>
              <p>
                Đề tài càng đáng tìm hiểu vì “Mưa đỏ” đi theo một đường chuyển thể ngược dòng. Nhà
                văn Chu Lai viết kịch bản điện ảnh ngay từ năm 2010, sáu năm trước khi tiểu thuyết
                ra đời vào năm 2016. Sau khi đi qua kịch nói năm 2022 và chèo năm 2023, tác phẩm mới
                trở lại màn ảnh rộng năm 2025. Nhờ đó, người học hiểu rõ hơn vì sao cùng một câu
                chuyện mà mỗi loại hình lại chọn một cách kể khác nhau.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
                <h3 className="font-sans text-sm font-semibold text-[var(--ink)]">
                  Bốn mục tiêu nghiên cứu
                </h3>
                <ol className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {RESEARCH_OBJECTIVES.map((o) => (
                    <li key={o.num}>
                      <span className="mr-2 font-mono text-xs font-semibold text-[var(--accent)]">
                        {o.num}.
                      </span>
                      {o.text}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
                <h3 className="font-sans text-sm font-semibold text-[var(--ink)]">
                  Bốn phương pháp nghiên cứu
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {RESEARCH_METHODS.map((m) => (
                    <li key={m.title}>
                      <span className="font-semibold text-[var(--ink)]">{m.title}</span>, {m.desc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 03. Journey */}
          <section
            id="sec-journey"
            className="report-section scroll-mt-36 space-y-6 border-b border-[var(--border)] pb-12"
          >
            <div>
              <p className="font-mono text-xs text-[var(--accent)]">Khái quát quá trình hình thành</p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)]">
                Mười lăm năm đi qua bốn loại hình nghệ thuật (2010-2025)
              </h2>
            </div>

            <div className="divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--surface)]">
              {TIMELINE_MILESTONES.map((item) => (
                <div
                  key={item.year}
                  className="print-avoid-break grid gap-3 p-5 sm:grid-cols-12 sm:items-baseline"
                >
                  <div className="sm:col-span-3">
                    <span className="font-mono text-lg font-semibold tabular-nums text-[var(--accent)]">
                      {item.year}
                    </span>
                    <p className="text-xs text-[var(--muted)]">{item.stage}</p>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-display text-xl font-semibold text-[var(--ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 04. Theory */}
          <section
            id="sec-theory"
            className="report-section scroll-mt-36 space-y-6 border-b border-[var(--border)] pb-12"
          >
            <div>
              <p className="font-mono text-xs text-[var(--accent)]">Chương 2</p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)]">
                Cơ sở lý luận về chuyển thể văn học thành điện ảnh
              </h2>
            </div>

            <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--ink-secondary)]">
              Chuyển thể không phải là chép lại nguyên xi mà là diễn giải lại tác phẩm gốc. Người
              làm phim giữ tinh thần nhân văn và cốt lõi tư tưởng, rồi tạo thêm yếu tố mới phù hợp
              với đặc trưng điện ảnh và bối cảnh tiếp nhận hôm nay.
            </p>

            <AdaptationBridgeDiagram />

            <div className="grid gap-6 md:grid-cols-2">
              {[THEORY_COMPARISON.literature, THEORY_COMPARISON.cinema].map((col, idx) => (
                <div
                  key={col.heading}
                  className="print-avoid-break border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <p
                    className={`font-mono text-xs font-medium ${
                      idx === 0 ? 'text-[var(--accent-secondary)]' : 'text-[var(--accent)]'
                    }`}
                  >
                    {col.medium}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--ink)]">
                    {col.heading}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {col.traits.map((t) => (
                      <li key={t}>• {t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              {ADAPTATION_CRITERIA.map((c, idx) => (
                <div key={c.title} className="border-t border-[var(--border)] pt-3">
                  <p className="font-mono text-xs text-[var(--muted)]">Tiêu chí 0{idx + 1}</p>
                  <p className="mt-1 text-sm font-semibold text-[var(--ink)]">{c.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{c.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 05. Novel */}
          <section
            id="sec-novel"
            className="report-section scroll-mt-36 space-y-6 border-b border-[var(--border)] pb-12"
          >
            <div>
              <p className="font-mono text-xs text-[var(--accent)]">Chương 3</p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)]">
                Tiểu thuyết “Mưa đỏ” của nhà văn Chu Lai (2016)
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <figure className="print-avoid-break">
                <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                  <img
                    src={MEDIA_ASSETS.bookCover.src}
                    alt={MEDIA_ASSETS.bookCover.alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[3/4] w-full object-cover object-center"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[var(--muted)]">
                  Hình 2. {MEDIA_ASSETS.bookCover.caption}
                </figcaption>
              </figure>
              <figure className="print-avoid-break">
                <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                  <img
                    src={MEDIA_ASSETS.chuLaiClassic.src}
                    alt={MEDIA_ASSETS.chuLaiClassic.alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[var(--muted)]">
                  Hình 3. {MEDIA_ASSETS.chuLaiClassic.caption}
                </figcaption>
              </figure>
              <figure className="print-avoid-break">
                <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                  <img
                    src={MEDIA_ASSETS.chuLaiField.src}
                    alt={MEDIA_ASSETS.chuLaiField.alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[var(--muted)]">
                  Hình 4. {MEDIA_ASSETS.chuLaiField.caption}
                </figcaption>
              </figure>
            </div>

            <dl className="divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--surface)]">
              {NOVEL_HIGHLIGHTS.map((row) => (
                <div key={row.label} className="grid gap-1 px-5 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-medium text-[var(--muted)]">{row.label}</dt>
                  <dd className="text-sm text-[var(--ink)] sm:col-span-2">{row.value}</dd>
                </div>
              ))}
            </dl>

            <figure className="print-avoid-break border-y border-[var(--border-strong)] py-6">
              <blockquote className="font-display text-xl italic leading-relaxed text-[var(--ink)]">
                {QUOTES.chuLai.text}
              </blockquote>
              <figcaption className="mt-3 text-xs text-[var(--muted)]">
                <span className="font-semibold text-[var(--ink-secondary)]">
                  {QUOTES.chuLai.author}
                </span>
                , {QUOTES.chuLai.source}
              </figcaption>
            </figure>
          </section>

          {/* 06. Film */}
          <section
            id="sec-film"
            className="report-section scroll-mt-36 space-y-6 border-b border-[var(--border)] pb-12"
          >
            <div>
              <p className="font-mono text-xs text-[var(--accent)]">Chương 4</p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)]">
                Phim “Mưa đỏ” do Đặng Thái Huyền đạo diễn (2025)
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FILM_PRODUCTION_FACTS.map((stat) => (
                <div
                  key={stat.label}
                  className="print-avoid-break border border-[var(--border)] bg-[var(--surface)] p-4"
                >
                  <p className="font-display text-2xl font-semibold tabular-nums text-[var(--accent)]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--ink)]">{stat.label}</p>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">{stat.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-5 md:grid-cols-12">
              <figure className="print-avoid-break md:col-span-5">
                <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                  <img
                    src={MEDIA_ASSETS.director.src}
                    alt={MEDIA_ASSETS.director.alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[var(--muted)]">
                  Hình 5. {MEDIA_ASSETS.director.caption}
                </figcaption>
              </figure>
              <figure className="print-avoid-break md:col-span-7">
                <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                  <img
                    src={MEDIA_ASSETS.setGroup.src}
                    alt={MEDIA_ASSETS.setGroup.alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[16/10] w-full object-cover object-center"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[var(--muted)]">
                  Hình 6. {MEDIA_ASSETS.setGroup.caption}
                </figcaption>
              </figure>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <figure className="print-avoid-break">
                <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                  <img
                    src={MEDIA_ASSETS.battleArch.src}
                    alt={MEDIA_ASSETS.battleArch.alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[16/10] w-full object-cover object-center"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[var(--muted)]">
                  Hình 7. {MEDIA_ASSETS.battleArch.caption}
                </figcaption>
              </figure>
              <figure className="print-avoid-break">
                <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                  <img
                    src={MEDIA_ASSETS.cuongHongWhite.src}
                    alt={MEDIA_ASSETS.cuongHongWhite.alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[var(--muted)]">
                  Hình 8. {MEDIA_ASSETS.cuongHongWhite.caption}
                </figcaption>
              </figure>
            </div>

            <dl className="divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--surface)]">
              {FILM_CREDITS.map((row) => (
                <div key={row.label} className="grid gap-1 px-5 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-medium text-[var(--muted)]">{row.label}</dt>
                  <dd className="text-sm text-[var(--ink)] sm:col-span-2">{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="grid gap-5 md:grid-cols-3">
              {FILM_MUSIC_NOTES.map((m) => (
                <div key={m.title} className="border-t border-[var(--border)] pt-3">
                  <h3 className="text-sm font-semibold text-[var(--ink)]">{m.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {m.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 07. Similarities & Characters */}
          <section
            id="sec-characters"
            className="report-section scroll-mt-36 space-y-6 border-b border-[var(--border)] pb-12"
          >
            <div>
              <p className="font-mono text-xs text-[var(--accent)]">
                Điểm giống nhau và tuyến nhân vật
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)]">
                Những yếu tố giữ nguyên và hồ sơ đối chiếu nhân vật
              </h2>
            </div>

            <div className="border-t border-[var(--border)] pt-4">
              <p className="max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                Trước tiên, cả tiểu thuyết lẫn bộ phim đều giữ trọn nền tảng tư tưởng và kết cấu
                chính, bắt nguồn từ cùng một câu chuyện lịch sử về mùa hè năm 1972.
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {KEPT_PILLARS.map((p, i) => (
                  <li key={p}>
                    <span className="mr-2 font-mono text-xs font-semibold text-[var(--accent)]">
                      0{i + 1}.
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            {!forcePrintLayout ? (
              <CharacterExplorer />
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {CHARACTERS.map((c) => (
                  <div
                    key={c.id}
                    className="print-avoid-break border border-[var(--border)] bg-[var(--surface)] p-4"
                  >
                    <p className="text-xs text-[var(--muted)]">
                      {c.faction} · {c.actor}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[var(--ink)]">
                      {c.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      <strong>Truyện</strong> {c.novelVersion}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      <strong>Phim</strong> {c.filmVersion}
                    </p>
                  </div>
                ))}
              </div>
            )}
            <div className="space-y-3 pt-2">
              <h3 className="font-display text-xl font-semibold text-[var(--ink)]">
                Một số tạo hình chiến sĩ Tiểu đội 1 trong phim
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { num: 9, asset: MEDIA_ASSETS.soldierBunkerWrite, aspect: 'aspect-[4/3]' },
                  { num: 10, asset: MEDIA_ASSETS.soldierSmileHat, aspect: 'aspect-[3/4]' },
                  { num: 11, asset: MEDIA_ASSETS.soldierProfile, aspect: 'aspect-[3/4]' },
                  { num: 12, asset: MEDIA_ASSETS.soldierTrenchStand, aspect: 'aspect-[3/4]' },
                ].map((item) => (
                  <figure key={item.asset.src} className="print-avoid-break">
                    <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                      <img
                        src={item.asset.src}
                        alt={item.asset.alt}
                        referrerPolicy="no-referrer"
                        className={`${item.aspect} max-h-[260px] w-full object-cover object-top`}
                      />
                    </div>
                    <figcaption className="mt-1.5 text-xs text-[var(--muted)]">
                      Hình {item.num}. {item.asset.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          {/* 07b. 13-Point Comparative Framework */}
          <section
            id="sec-framework"
            className="report-section scroll-mt-36 space-y-8 border-b border-[var(--border)] pb-12"
          >
            <div>
              <p className="font-mono text-xs text-[var(--accent)]">
                Chương 5 (Khung so sánh 13 ý trọng tâm)
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)]">
                Đối chiếu theo hai trục Nội dung và Nghệ thuật
              </h2>
            </div>

            {/* Similarities: 5a-5e & 6a-6e */}
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                Điểm tương đồng (Ý 5 đến Ý 7)
              </h3>
              <div className="grid gap-5 md:grid-cols-2">
                <div className="print-avoid-break border border-[var(--border)] bg-[var(--surface)] p-5">
                  <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                    Ý 5 · Giống về Nội dung (5a đến 5e)
                  </p>
                  <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {COMPARATIVE_FRAMEWORK.similarContent.map((pt) => (
                      <li key={pt.code}>
                        <span className="mr-2 font-mono text-xs font-semibold text-[var(--accent)]">
                          {pt.code}.
                        </span>
                        <strong className="text-[var(--ink)]">{pt.title}.</strong> {pt.detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="print-avoid-break border border-[var(--border)] bg-[var(--surface)] p-5">
                  <p className="font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                    Ý 6 · Giống về Nghệ thuật (6a đến 6e)
                  </p>
                  <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {COMPARATIVE_FRAMEWORK.similarArt.map((pt) => (
                      <li key={pt.code}>
                        <span className="mr-2 font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                          {pt.code}.
                        </span>
                        <strong className="text-[var(--ink)]">{pt.title}.</strong> {pt.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="border-l-2 border-[var(--accent)] bg-[var(--surface)] px-4 py-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                <strong className="text-[var(--ink)]">Lý giải sự tương đồng (Ý 7). </strong>
                {COMPARATIVE_FRAMEWORK.similarReason}
              </p>
            </div>

            {/* Transition Quote */}
            <blockquote className="print-avoid-break border-y border-[var(--border-strong)] py-5 font-display text-xl italic leading-relaxed text-[var(--ink)]">
              “{COMPARATIVE_FRAMEWORK.transitionQuote}”
            </blockquote>

            {/* Differences: 8a-8e & 9a-9f */}
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                Điểm khác biệt (Ý 8 đến Ý 10)
              </h3>
              <div className="grid gap-5 md:grid-cols-2">
                <div className="print-avoid-break border border-[var(--border)] bg-[var(--surface)] p-5">
                  <p className="font-mono text-xs font-semibold text-[var(--accent)]">
                    Ý 8 · Khác về Nội dung (8a đến 8e)
                  </p>
                  <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {COMPARATIVE_FRAMEWORK.diffContent.map((pt) => (
                      <li key={pt.code}>
                        <span className="mr-2 font-mono text-xs font-semibold text-[var(--accent)]">
                          {pt.code}.
                        </span>
                        <strong className="text-[var(--ink)]">{pt.title}.</strong> {pt.detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="print-avoid-break border border-[var(--border)] bg-[var(--surface)] p-5">
                  <p className="font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                    Ý 9 · Khác về Nghệ thuật (9a đến 9f)
                  </p>
                  <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {COMPARATIVE_FRAMEWORK.diffArt.map((pt) => (
                      <li key={pt.code}>
                        <span className="mr-2 font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                          {pt.code}.
                        </span>
                        <strong className="text-[var(--ink)]">{pt.title}.</strong> {pt.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="border-l-2 border-[var(--accent-secondary)] bg-[var(--surface)] px-4 py-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                <strong className="text-[var(--ink)]">Lý giải sự khác biệt (Ý 10). </strong>
                {COMPARATIVE_FRAMEWORK.diffReason}
              </p>
            </div>
          </section>

          {/* 08. Differences Table */}
          <section
            id="sec-comparison"
            className="report-section print-break-before scroll-mt-36 space-y-6 border-b border-[var(--border)] pb-12"
          >
            <div>
              <p className="font-mono text-xs text-[var(--accent)]">Chương 5 (Điểm khác nhau)</p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)]">
                Bảng đối chiếu 17 khác biệt giữa phim và tiểu thuyết
              </h2>
            </div>
            <div id="sec-comparison-table" className="scroll-mt-36">
              <ComparisonTable forceAll={forcePrintLayout} />
            </div>
          </section>

          {/* 09. Symbols & Reasons */}
          <section
            id="sec-symbols"
            className="report-section scroll-mt-36 space-y-6 border-b border-[var(--border)] pb-12"
          >
            <div>
              <p className="font-mono text-xs text-[var(--accent)]">Lí giải sự khác biệt</p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)]">
                Chuyển mã biểu tượng và bốn nguyên nhân chính
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="print-avoid-break border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="font-mono text-xs text-[var(--accent)]">Biểu tượng thứ nhất</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--ink)]">
                  Bản giao hưởng “Mưa đỏ”
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Trong truyện, Cường viết thư và nhật ký gửi mẹ ở Paris. Lên phim, anh sáng tác bản
                  giao hưởng “Mưa đỏ” để dàn nhạc trình diễn ở phần hậu danh đề. Âm nhạc thay thế
                  con chữ, biến nỗi đau chiến trường thành giai điệu giàu sức lay động.
                </p>
              </div>
              <div className="print-avoid-break border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="font-mono text-xs text-[var(--accent)]">Biểu tượng thứ hai</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--ink)]">
                  Hình ảnh khăn chữ S
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Phim thêm cảnh Cường và Quang lúc ngã xuống mỗi người cầm một đầu khăn tạo thành
                  hình chữ S, gợi lên hình ảnh đất nước từng chia cắt và nỗi đau chung của cả dân
                  tộc.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {DIFFERENCE_REASONS.map((r) => (
                <div key={r.num} className="border-t border-[var(--border)] pt-3">
                  <p className="font-mono text-xs text-[var(--accent)]">{r.num}</p>
                  <p className="mt-1 text-sm font-semibold text-[var(--ink)]">{r.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {r.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <figure className="print-avoid-break">
                <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                  <img
                    src={MEDIA_ASSETS.riverNight.src}
                    alt={MEDIA_ASSETS.riverNight.alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[16/10] w-full object-cover object-center"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[var(--muted)]">
                  Hình 13. {MEDIA_ASSETS.riverNight.caption}
                </figcaption>
              </figure>
              <figure className="print-avoid-break">
                <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                  <img
                    src={MEDIA_ASSETS.cuongHongClose.src}
                    alt={MEDIA_ASSETS.cuongHongClose.alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[var(--muted)]">
                  Hình 14. {MEDIA_ASSETS.cuongHongClose.caption}
                </figcaption>
              </figure>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <figure className="print-avoid-break">
                <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                  <img
                    src={MEDIA_ASSETS.cuongStanding.src}
                    alt={MEDIA_ASSETS.cuongStanding.alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[3/4] max-h-[340px] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[var(--muted)]">
                  Hình 15. {MEDIA_ASSETS.cuongStanding.caption}
                </figcaption>
              </figure>
              <figure className="print-avoid-break">
                <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                  <img
                    src={MEDIA_ASSETS.quangPistol.src}
                    alt={MEDIA_ASSETS.quangPistol.alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[3/4] max-h-[340px] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-[var(--muted)]">
                  Hình 16. {MEDIA_ASSETS.quangPistol.caption}
                </figcaption>
              </figure>
            </div>

            <figure className="print-avoid-break border-y border-[var(--border-strong)] py-5">
              <blockquote className="font-display text-lg italic leading-relaxed text-[var(--ink)]">
                {QUOTES.dangThaiHuyen.text}
              </blockquote>
              <figcaption className="mt-3 text-xs text-[var(--muted)]">
                <span className="font-semibold text-[var(--ink-secondary)]">
                  {QUOTES.dangThaiHuyen.author}
                </span>
                , {QUOTES.dangThaiHuyen.source}
              </figcaption>
            </figure>
          </section>

          {/* 10. Impact & Criticism */}
          <section
            id="sec-impact"
            className="report-section scroll-mt-36 space-y-6 border-b border-[var(--border)] pb-12"
          >
            <div>
              <p className="font-mono text-xs text-[var(--accent)]">Chương 6</p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)]">
                Thành công, hạn chế và tác động xã hội
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {IMPACT_STATS.map((s) => (
                <div
                  key={s.unit}
                  className="print-avoid-break border border-[var(--border)] bg-[var(--surface)] p-4"
                >
                  <p className="font-display text-2xl font-semibold tabular-nums text-[var(--accent)]">
                    {s.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--ink)]">{s.unit}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{s.detail}</p>
                </div>
              ))}
            </div>

            <div className="divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--surface)]">
              {FILM_AWARDS.map((a) => (
                <div key={a.event} className="print-avoid-break p-4">
                  <p className="text-sm font-semibold text-[var(--ink)]">{a.event}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {a.result}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                { num: 17, asset: MEDIA_ASSETS.awardsBanner },
                { num: 18, asset: MEDIA_ASSETS.awardsLift },
                { num: 19, asset: MEDIA_ASSETS.awardsSelfie },
              ].map((item) => (
                <figure key={item.asset.src} className="print-avoid-break">
                  <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                    <img
                      src={item.asset.src}
                      alt={item.asset.alt}
                      referrerPolicy="no-referrer"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-1.5 text-xs text-[var(--muted)]">
                    Hình {item.num}. {item.asset.caption}
                  </figcaption>
                </figure>
              ))}
            </div>

            <div id="sec-debate" className="scroll-mt-36 space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                Hạn chế và tranh cãi
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                {CRITICISM_POINTS.map((c) => (
                  <div key={c.title} className="border-t border-[var(--border)] pt-3">
                    <p className="text-sm font-semibold text-[var(--ink)]">{c.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {c.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid gap-6 border-y border-[var(--border-strong)] py-5 md:grid-cols-2">
                <blockquote className="text-sm italic leading-relaxed text-[var(--ink-secondary)]">
                  {QUOTES.leBaDuong.text}
                  <footer className="mt-2 not-italic text-xs text-[var(--muted)]">
                    {QUOTES.leBaDuong.author}, {QUOTES.leBaDuong.source}
                  </footer>
                </blockquote>
                <blockquote className="text-sm italic leading-relaxed text-[var(--ink-secondary)]">
                  {QUOTES.trinhHoaBinh.text}
                  <footer className="mt-2 not-italic text-xs text-[var(--muted)]">
                    {QUOTES.trinhHoaBinh.author}, {QUOTES.trinhHoaBinh.source}
                  </footer>
                </blockquote>
              </div>
            </div>
          </section>

          {/* 11. Mini-Quiz */}
          <section
            id="sec-quiz"
            className="report-section print-break-before scroll-mt-36 space-y-6 border-b border-[var(--border)] pb-12"
          >
            <div>
              <p className="font-mono text-xs text-[var(--accent)]">Câu hỏi ôn tập</p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)]">
                Kiểm tra nhanh kiến thức chuyển thể “Mưa đỏ”
              </h2>
            </div>
            <MiniQuiz compact />
          </section>

          {/* 12. Conclusion & Bibliography */}
          <section id="sec-conclusion" className="report-section scroll-mt-36 space-y-8">
            <div>
              <p className="font-mono text-xs text-[var(--accent)]">Chương 7 (Đánh giá chung)</p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)]">
                Kết luận, kiến nghị và tài liệu tham khảo
              </h2>
            </div>

            <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--ink-secondary)]">
              {COMPARATIVE_FRAMEWORK.synthesisNote} Khi thực hiện báo cáo trong {groupInfo.team} lớp{' '}
              {groupInfo.className}, các thành viên rèn được thói quen kiểm chứng tư liệu cẩn thận
              thay vì chỉ nhận xét theo cảm tính, đồng thời mạnh dạn trao đổi và góp ý xây dựng với
              nhau.
            </p>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <h3 className="font-display text-xl font-semibold text-[var(--ink)]">
                  Bài học về chuyển thể
                </h3>
                <ul className="space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {LESSONS.map((l, i) => (
                    <li key={l} className="border-t border-[var(--border)] pt-3">
                      <span className="mr-2 font-mono text-xs font-semibold text-[var(--accent)]">
                        0{i + 1}.
                      </span>
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-display text-xl font-semibold text-[var(--ink)]">Kiến nghị</h3>
                <div className="divide-y divide-[var(--border)] border border-[var(--border)] bg-[var(--surface)]">
                  {RECOMMENDATIONS.map((r) => (
                    <div key={r.audience} className="p-4">
                      <p className="text-sm font-semibold text-[var(--accent)]">{r.audience}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {r.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--border)] pt-6">
              <h3 className="font-display text-xl font-semibold text-[var(--ink)]">
                Tài liệu tham khảo
              </h3>
              <ol className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {BIBLIOGRAPHY.map((ref, idx) => (
                  <li key={ref}>
                    <span className="mr-2 font-mono text-xs text-[var(--muted)]">[{idx + 1}]</span>
                    {ref}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
