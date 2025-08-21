import React, { useMemo, useState } from 'react'
import { Globe2, Briefcase, MapPin, Languages, CheckCircle2, Sparkles, Building2, Phone, Mail, LineChart, BadgeCheck } from 'lucide-react'

// ===== 初期求人（ここにコピペ追加してください） =====
const initialJobs = [
  {
    id: "job-001",
    title_ja: "介護職(特定技能)",
    title_vi: "Nhân viên chăm sóc (Kỹ năng đặc định)",
    company: "メディフロー提携 介護ホーム",
    city_ja: "東京都・板橋区",
    city_vi: "Quận Itabashi, Tokyo",
    tags: ["特定技能", "介護", "JLPT N3+", "寮あり"],
    salary_ja: "月給 240,000〜290,000円",
    salary_vi: "Lương 240,000–290,000 yên/tháng",
    visa_friendly: true,
    hotline: "+81-90-1234-5678",
    email: "apply@mediflow.jp",
    line: "https://lin.ee/vjwhNHU",
    desc_ja: "仕事内容: 入浴・食事・排泄介助、記録。シフト制。OJTあり。",
    desc_vi: "Nội dung: hỗ trợ tắm/ăn/vệ sinh, ghi chép. Làm theo ca. Có OJT."
  },
  {
    id: "job-002",
    title_ja: "訪問介護スタッフ",
    title_vi: "Nhân viên chăm sóc tại nhà",
    company: "ケア・サポート相模原",
    city_ja: "神奈川県・相模原市",
    city_vi: "TP. Sagamihara, Kanagawa",
    tags: ["介護", "運転できる方歓迎", "JLPT N2", "日勤のみ"],
    salary_ja: "時給 1,300〜1,800円 + 交通費",
    salary_vi: "Lương giờ 1,300–1,800 yên + phí đi lại",
    visa_friendly: true,
    hotline: "+81-90-8888-0000",
    email: "hello@care.example.jp",
    line: "https://lin.ee/vjwhNHU",
    desc_ja: "仕事内容: ご自宅へ訪問し生活支援。日本語会話できる方。",
    desc_vi: "Nội dung: thăm nhà hỗ trợ sinh hoạt. Yêu cầu giao tiếp tiếng Nhật."
  }
]

// ===== UI辞書 =====
const UI = {
  ja: {
    brand: "Mediflow Jobs",
    heroTitle: "外国人介護士のためのミニマル求人",
    heroBody: "シンプルで見やすい、信頼できる情報だけ。東京・神奈川中心に随時更新。",
    searchPlaceholder: "キーワードで探す (例: 介護, N3, 寮あり)",
    visaFriendly: "ビザ支援あり",
    salary: "給与",
    city: "勤務地",
    hotline: "電話",
    email: "メール",
    line: "LINE",
    jobs: "求人一覧",
    filters: "簡易フィルタ",
    lang: "言語",
    ja: "日本語",
    vi: "ベトナム語",
    unique: "独自ポイント",
    unique1: "超シンプル: 求人に集中",
    unique2: "二言語ワンタップ切替",
    unique3: "“特定技能/JLPT”タグで直感検索",
    footer: "© Mediflow — 外国人と日本企業の懸け橋",
  },
  vi: {
    brand: "Mediflow Jobs",
    heroTitle: "Bảng tin việc làm tối giản cho điều dưỡng viên",
    heroBody: "Gọn gàng, dễ nhìn, chỉ thông tin đáng tin cậy. Tập trung khu vực Tokyo & Kanagawa.",
    searchPlaceholder: "Tìm theo từ khóa (VD: Kaigo, N3, có ký túc)",
    visaFriendly: "Hỗ trợ visa",
    salary: "Lương",
    city: "Nơi làm việc",
    hotline: "Điện thoại",
    email: "Email",
    line: "LINE",
    jobs: "Danh sách việc làm",
    filters: "Bộ lọc nhẹ",
    lang: "Ngôn ngữ",
    ja: "Tiếng Nhật",
    vi: "Tiếng Việt",
    unique: "Điểm khác biệt",
    unique1: "Siêu tối giản: tập trung vào việc làm",
    unique2: "Chuyển đổi 2 ngôn ngữ 1 chạm",
    unique3: "Thẻ 'Kỹ năng đặc định/JLPT' để tìm nhanh",
    footer: "© Mediflow — Cầu nối giữa lao động nước ngoài và doanh nghiệp Nhật",
  },
}

export default function App () {
  const [lang, setLang] = useState('ja')
  const t = UI[lang]
  const [q, setQ] = useState('')
  const [tab, setTab] = useState('all')

  const jobs = useMemo(() => {
    const key = q.trim().toLowerCase()
    return initialJobs.filter(j => {
      const text = (
        (lang === 'ja' ? j.title_ja + j.city_ja + j.desc_ja : j.title_vi + j.city_vi + j.desc_vi) +
        ' ' + j.company + ' ' + j.tags.join(' ') + ' ' + j.salary_ja + ' ' + j.salary_vi
      ).toLowerCase()
      const okKey = key === '' || text.includes(key)
      const okTab = tab === 'all' || j.tags.some(x => x.includes(tab))
      return okKey && okTab
    })
  }, [q, tab, lang])

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-black/30 border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-400 grid place-items-center shadow-inner">
              <Globe2 className="h-5 w-5" />
            </div>
            <span className="font-bold tracking-wide">{t.brand}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm opacity-90">
              <Languages className="h-4 w-4" />
              <span>{t.lang}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs opacity-80">{t.ja}</span>
                <input
                  type="checkbox"
                  checked={lang === 'vi'}
                  onChange={e => setLang(e.target.checked ? 'vi' : 'ja')}
                  className="accent-sky-400 h-4 w-8"
                  title="JA ⇄ VI"
                />
                <span className="text-xs opacity-80">{t.vi}</span>
              </div>
            </div>
            <button className="rounded-xl px-3 py-2 bg-white/10 border border-white/10 flex items-center gap-1">
              <Sparkles className="h-4 w-4" />
              {t.unique}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-6">
        <div className="grid md:grid-cols-5 gap-6 items-center">
          <div className="md:col-span-3">
            <h1 className="text-2xl md:text-4xl font-extrabold leading-tight">
              {t.heroTitle}
            </h1>
            <p className="mt-3 text-slate-300 max-w-2xl">
              {t.heroBody}
            </p>
            <div className="mt-5 flex gap-3 items-center">
              <span className="rounded-xl px-2 py-1 text-sm bg-white/10 border border-white/10 inline-flex items-center gap-1">
                <BadgeCheck className="h-4 w-4" /> N3+ / 特定技能 歓迎
              </span>
              <span className="rounded-xl px-2 py-1 text-sm bg-white/10 border border-white/10">寮・社宅あり</span>
              <span className="rounded-xl px-2 py-1 text-sm bg-white/10 border border-white/10">土日休み</span>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="rounded-2xl bg-white/5 border border-white/10 shadow-xl p-4 space-y-4">
              <div className="text-base font-semibold">{t.filters}</div>
              <input
                placeholder={t.searchPlaceholder}
                value={q}
                onChange={e => setQ(e.target.value)}
                className="w-full rounded-xl bg-white/10 border border-white/10 px-3 py-2 placeholder:text-slate-400 outline-none"
              />
              <div className="grid grid-cols-4 rounded-xl bg-white/10 overflow-hidden">
                {['all','特定技能','介護','JLPT'].map(v => (
                  <button
                    key={v}
                    onClick={() => setTab(v)}
                    className={`px-3 py-2 text-sm ${tab===v ? 'bg-white/20' : ''}`}
                  >
                    {v === 'all' ? 'All' : v}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unique */}
      <section className="mx-auto max-w-6xl px-4 py-2">
        <div className="grid md:grid-cols-3 gap-4">
          {[t.unique1, t.unique2, t.unique3].map((x, i) => (
            <div key={i} className="rounded-2xl p-4 bg-gradient-to-br from-white/10 to-white/5 border border-white/10 shadow">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 grid place-items-center rounded-xl bg-white/10">
                  {[Briefcase, Languages, LineChart][i]({ className: 'h-5 w-5' })}
                </div>
                <p className="text-sm font-medium opacity-90">{x}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Jobs */}
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Briefcase className="h-5 w-5" /> {t.jobs}
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          {jobs.map(j => (
            <div key={j.id} className="rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="p-5 border-b border-white/10">
                <div className="text-lg font-bold flex items-center justify-between">
                  <span>{lang === 'ja' ? j.title_ja : j.title_vi}</span>
                  {j.visa_friendly && (
                    <span className="rounded-xl px-2 py-1 text-xs bg-emerald-500/20 text-emerald-200 border border-emerald-500/30 inline-flex items-center gap-1">
                      <CheckCircle2 className="h-4 w-4" /> {t.visaFriendly}
                    </span>
                  )}
                </div>
                <div className="mt-1 text-sm text-slate-300 flex items-center gap-2">
                  <Building2 className="h-4 w-4" /> {j.company}
                </div>
                <div className="text-sm text-slate-300 flex items-center gap-2">
                  <MapPin className="h-4 w-4" /> {lang === 'ja' ? j.city_ja : j.city_vi}
                </div>
              </div>
              <div className="p-5 space-y-3">
                <p className="text-sm text-slate-200">{lang === 'ja' ? j.desc_ja : j.desc_vi}</p>
                <div className="flex flex-wrap gap-2">
                  {j.tags.map((tg, idx) => (
                    <span key={idx} className="rounded-xl px-2 py-1 text-xs bg-white/10 border border-white/10">{tg}</span>
                  ))}
                </div>
                <div className="text-sm">
                  <span className="opacity-75 mr-2">{t.salary}:</span>
                  <span>{lang === 'ja' ? j.salary_ja : j.salary_vi}</span>
                </div>
                <div className="pt-2 flex flex-wrap gap-2 text-sm">
                  {j.hotline && (
                    <a href={`tel:${j.hotline}`} className="inline-flex items-center gap-1 rounded-xl px-3 py-2 bg-white/10 border border-white/10 hover:bg-white/20">
                      <Phone className="h-4 w-4" /> {t.hotline}
                    </a>
                  )}
                  {j.email && (
                    <a href={`mailto:${j.email}`} className="inline-flex items-center gap-1 rounded-xl px-3 py-2 bg-white/10 border border-white/10 hover:bg-white/20">
                      <Mail className="h-4 w-4" /> {t.email}
                    </a>
                  )}
                  {j.line && (
                    <a href={j.line} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-xl px-3 py-2 bg-white/10 border border-white/10 hover:bg-white/20">
                      <img alt="LINE" src="https://static.line-scdn.net/line_add_friends/btn/ja.png" className="h-4 w-4 object-contain" /> {t.line}
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-10 mt-8 border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-slate-400 text-sm">{t.footer}</p>
            <div className="text-xs text-slate-500">
              追加方法: src/App.jsx の initialJobs に求人オブジェクトをコピペして保存。
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
