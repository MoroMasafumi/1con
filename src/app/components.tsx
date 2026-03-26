/* ─── Shared UI helpers ─── */

function SectionTitle({
  id,
  number,
  title,
  subtitle,
}: {
  id: string;
  number: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div id={id} className="scroll-mt-24 mb-8">
      <p className="text-sm font-semibold tracking-widest text-[var(--color-accent)] uppercase">
        Section {number}
      </p>
      <h2 className="mt-1 text-3xl font-bold text-[var(--color-primary)]">
        {title}
      </h2>
      <p className="mt-2 text-[var(--color-text-light)]">{subtitle}</p>
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

function MetricCard({
  name,
  formula,
  description,
  benchmark,
  color = "blue",
}: {
  name: string;
  formula: string;
  description: string;
  benchmark: string;
  color?: "blue" | "green" | "orange" | "purple";
}) {
  const colorMap = {
    blue: "border-l-blue-500",
    green: "border-l-green-500",
    orange: "border-l-orange-500",
    purple: "border-l-purple-500",
  };
  return (
    <Card className={`border-l-4 ${colorMap[color]}`}>
      <h4 className="text-lg font-bold text-[var(--color-primary)]">{name}</h4>
      <div className="mt-3 rounded-lg bg-gray-50 p-3 font-mono text-sm">
        {formula}
      </div>
      <p className="mt-3 text-sm text-[var(--color-text-light)]">{description}</p>
      <p className="mt-2 text-xs font-medium text-[var(--color-secondary)]">
        目安: {benchmark}
      </p>
    </Card>
  );
}

/* ─── Header ─── */

export function Header() {
  const links = [
    { href: "#statements", label: "財務諸表" },
    { href: "#profitability", label: "収益性" },
    { href: "#safety", label: "安全性" },
    { href: "#efficiency", label: "効率性" },
    { href: "#growth", label: "成長性" },
    { href: "#valuation", label: "バリュエーション" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <span className="text-xl font-bold text-[var(--color-primary)]">
          📊 財務分析ガイド
        </span>
        <nav className="hidden md:flex gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-[var(--color-text-light)] hover:text-[var(--color-primary)] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

/* ─── Hero ─── */

export function Hero() {
  return (
    <section className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-white">
      <div className="mx-auto max-w-6xl px-4 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          財務分析の基礎を
          <br className="hidden sm:block" />
          体系的に学ぶ
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
          財務諸表の読み方から主要な財務指標の計算・解釈まで、
          企業の実力を見抜くための分析フレームワークを解説します。
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {["収益性", "安全性", "効率性", "成長性", "バリュエーション"].map(
            (tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/15 px-5 py-2 text-sm font-medium backdrop-blur"
              >
                {tag}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── 1. 財務諸表 ─── */

export function FinancialStatements() {
  return (
    <section>
      <SectionTitle
        id="statements"
        number="01"
        title="財務三表の基礎"
        subtitle="企業の経営状態を映し出す3つの財務諸表を理解する"
      />

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
            📋
          </div>
          <h3 className="text-xl font-bold text-[var(--color-primary)]">
            貸借対照表（B/S）
          </h3>
          <p className="mt-2 text-sm text-[var(--color-text-light)]">
            ある時点における企業の財政状態を示します。左側に資産、右側に負債と純資産が記載され、
            「資産 = 負債 + 純資産」の等式が常に成り立ちます。
          </p>
          <div className="mt-4 rounded-lg bg-gray-50 p-4 text-sm">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <p className="font-semibold text-blue-700">資産の部</p>
                <ul className="mt-1 space-y-1 text-[var(--color-text-light)]">
                  <li>・流動資産</li>
                  <li>・固定資産</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-red-600">負債の部</p>
                <ul className="mt-1 space-y-1 text-[var(--color-text-light)]">
                  <li>・流動負債</li>
                  <li>・固定負債</li>
                </ul>
                <p className="mt-2 font-semibold text-green-700">純資産の部</p>
                <ul className="mt-1 space-y-1 text-[var(--color-text-light)]">
                  <li>・株主資本</li>
                </ul>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-2xl">
            💰
          </div>
          <h3 className="text-xl font-bold text-[var(--color-primary)]">
            損益計算書（P/L）
          </h3>
          <p className="mt-2 text-sm text-[var(--color-text-light)]">
            一定期間の経営成績（収益と費用）を示します。売上高から各種費用を差し引いて、
            最終的な当期純利益を算出します。
          </p>
          <div className="mt-4 space-y-2 rounded-lg bg-gray-50 p-4 text-sm">
            <div className="flex justify-between">
              <span>売上高</span>
              <span className="font-semibold">1,000</span>
            </div>
            <div className="flex justify-between text-[var(--color-text-light)]">
              <span>− 売上原価</span>
              <span>▲600</span>
            </div>
            <div className="flex justify-between font-semibold border-t pt-1">
              <span>売上総利益</span>
              <span>400</span>
            </div>
            <div className="flex justify-between text-[var(--color-text-light)]">
              <span>− 販管費</span>
              <span>▲250</span>
            </div>
            <div className="flex justify-between font-semibold border-t pt-1">
              <span>営業利益</span>
              <span>150</span>
            </div>
            <div className="flex justify-between text-[var(--color-text-light)]">
              <span>± 営業外損益</span>
              <span>▲10</span>
            </div>
            <div className="flex justify-between font-semibold border-t pt-1">
              <span>経常利益</span>
              <span>140</span>
            </div>
            <div className="flex justify-between text-[var(--color-text-light)]">
              <span>± 特別損益</span>
              <span>▲20</span>
            </div>
            <div className="flex justify-between font-bold border-t pt-1 text-[var(--color-primary)]">
              <span>当期純利益</span>
              <span>120</span>
            </div>
          </div>
        </Card>

        <Card>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-2xl">
            🔄
          </div>
          <h3 className="text-xl font-bold text-[var(--color-primary)]">
            キャッシュフロー計算書（C/F）
          </h3>
          <p className="mt-2 text-sm text-[var(--color-text-light)]">
            一定期間の現金の増減を3つの活動に分類して示します。
            利益が出ていても現金がなければ企業は存続できません。
          </p>
          <div className="mt-4 space-y-3 rounded-lg bg-gray-50 p-4 text-sm">
            <div>
              <p className="font-semibold text-blue-700">営業CF</p>
              <p className="text-[var(--color-text-light)]">
                本業による現金の収支。プラスが望ましい。
              </p>
            </div>
            <div>
              <p className="font-semibold text-orange-600">投資CF</p>
              <p className="text-[var(--color-text-light)]">
                設備投資・M&A等による収支。成長企業はマイナスになりやすい。
              </p>
            </div>
            <div>
              <p className="font-semibold text-purple-600">財務CF</p>
              <p className="text-[var(--color-text-light)]">
                借入・返済・配当等による収支。資金調達方針を反映。
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="mt-8">
        <h3 className="text-lg font-bold text-[var(--color-primary)]">
          財務三表の繋がり
        </h3>
        <p className="mt-2 text-sm text-[var(--color-text-light)]">
          3つの財務諸表は互いに連動しています。P/Lの当期純利益はB/Sの利益剰余金に加算され、
          C/Fの期末現金残高はB/Sの現金及び預金と一致します。
          単独の表だけでなく、三表を総合的に読むことが重要です。
        </p>
        <div className="mt-4 flex flex-col md:flex-row items-center justify-center gap-4 text-sm">
          <div className="rounded-lg bg-blue-50 px-6 py-3 text-center font-semibold text-blue-800">
            B/S（財政状態）
          </div>
          <span className="text-[var(--color-text-light)]">⇄</span>
          <div className="rounded-lg bg-green-50 px-6 py-3 text-center font-semibold text-green-800">
            P/L（経営成績）
          </div>
          <span className="text-[var(--color-text-light)]">⇄</span>
          <div className="rounded-lg bg-orange-50 px-6 py-3 text-center font-semibold text-orange-800">
            C/F（現金収支）
          </div>
        </div>
      </Card>
    </section>
  );
}

/* ─── 2. 収益性分析 ─── */

export function ProfitabilitySection() {
  return (
    <section>
      <SectionTitle
        id="profitability"
        number="02"
        title="収益性分析"
        subtitle="企業がどれだけ効率よく利益を上げているかを測る"
      />

      <div className="grid gap-6 md:grid-cols-2">
        <MetricCard
          name="売上高営業利益率"
          formula="営業利益 ÷ 売上高 × 100（%）"
          description="本業でどれだけ利益を生み出しているかを示します。業種間比較では製造業は10%以上、小売業は3〜5%程度が一般的です。"
          benchmark="業種平均と比較。高いほど本業の競争力が強い"
          color="blue"
        />
        <MetricCard
          name="売上高経常利益率"
          formula="経常利益 ÷ 売上高 × 100（%）"
          description="営業外収益・費用を含めた経常的な収益力を示します。財務費用の影響を含むため、資金調達の効率性も反映されます。"
          benchmark="5%以上で優良、10%以上で非常に優良"
          color="blue"
        />
        <MetricCard
          name="ROE（自己資本利益率）"
          formula="当期純利益 ÷ 自己資本 × 100（%）"
          description="株主が投下した資本に対するリターンを示す、投資家が最も重視する指標の一つです。デュポン分析で3要素に分解できます。"
          benchmark="8〜10%以上が望ましい（日本企業の平均は約8%）"
          color="green"
        />
        <MetricCard
          name="ROA（総資産利益率）"
          formula="当期純利益 ÷ 総資産 × 100（%）"
          description="全ての資産をどれだけ効率的に使って利益を生んでいるかを示します。負債の多寡に左右されないため、ROEと併用して分析します。"
          benchmark="5%以上で優良"
          color="green"
        />
      </div>

      <Card className="mt-8">
        <h3 className="text-lg font-bold text-[var(--color-primary)]">
          デュポン分析（ROEの3分解）
        </h3>
        <p className="mt-2 text-sm text-[var(--color-text-light)]">
          ROEを3つの要素に分解することで、収益性の源泉を特定できます。
        </p>
        <div className="mt-4 overflow-x-auto">
          <div className="flex items-center justify-center gap-2 text-sm min-w-[500px]">
            <div className="rounded-lg bg-blue-50 px-4 py-3 text-center">
              <p className="font-bold text-blue-800">ROE</p>
            </div>
            <span className="font-bold">=</span>
            <div className="rounded-lg bg-green-50 px-4 py-3 text-center">
              <p className="font-semibold text-green-800">利益率</p>
              <p className="text-xs text-green-600">純利益÷売上高</p>
            </div>
            <span className="font-bold">×</span>
            <div className="rounded-lg bg-orange-50 px-4 py-3 text-center">
              <p className="font-semibold text-orange-800">回転率</p>
              <p className="text-xs text-orange-600">売上高÷総資産</p>
            </div>
            <span className="font-bold">×</span>
            <div className="rounded-lg bg-purple-50 px-4 py-3 text-center">
              <p className="font-semibold text-purple-800">レバレッジ</p>
              <p className="text-xs text-purple-600">総資産÷自己資本</p>
            </div>
          </div>
        </div>
        <p className="mt-4 text-sm text-[var(--color-text-light)]">
          高ROEでもレバレッジ（借入）に依存している場合はリスクが高くなります。
          利益率と回転率の改善による持続的なROE向上が理想です。
        </p>
      </Card>
    </section>
  );
}

/* ─── 3. 安全性分析 ─── */

export function SafetySection() {
  return (
    <section>
      <SectionTitle
        id="safety"
        number="03"
        title="安全性分析"
        subtitle="企業の財務健全性と倒産リスクを評価する"
      />

      <div className="grid gap-6 md:grid-cols-2">
        <MetricCard
          name="流動比率"
          formula="流動資産 ÷ 流動負債 × 100（%）"
          description="1年以内に現金化できる資産で、1年以内に返済すべき負債をどの程度カバーできるかを示します。"
          benchmark="200%以上が理想、最低でも120%以上"
          color="orange"
        />
        <MetricCard
          name="当座比率"
          formula="当座資産 ÷ 流動負債 × 100（%）"
          description="棚卸資産を除いた、より換金性の高い資産でのカバー率です。流動比率よりも厳格な安全性指標です。"
          benchmark="100%以上が望ましい"
          color="orange"
        />
        <MetricCard
          name="自己資本比率"
          formula="自己資本 ÷ 総資産 × 100（%）"
          description="総資産のうち返済不要な自己資本がどれだけあるかを示します。高いほど財務的に安定しています。"
          benchmark="40%以上が望ましい（業種により異なる）"
          color="purple"
        />
        <MetricCard
          name="D/Eレシオ"
          formula="有利子負債 ÷ 自己資本（倍）"
          description="自己資本に対する有利子負債の比率です。低いほど借入依存度が低く、財務の安全性が高いことを示します。"
          benchmark="1.0倍以下が望ましい"
          color="purple"
        />
      </div>

      <Card className="mt-8">
        <h3 className="text-lg font-bold text-[var(--color-primary)]">
          インタレスト・カバレッジ・レシオ
        </h3>
        <div className="mt-3 rounded-lg bg-gray-50 p-3 font-mono text-sm">
          （営業利益 + 受取利息・配当金） ÷ 支払利息（倍）
        </div>
        <p className="mt-3 text-sm text-[var(--color-text-light)]">
          利払い能力を示す指標です。営業利益で利息をどれだけカバーできるかを測ります。
          <strong>3倍以上</strong>あれば安全、<strong>1倍を下回る</strong>
          と利息すら払えない危険な状態です。
        </p>
      </Card>
    </section>
  );
}

/* ─── 4. 効率性分析 ─── */

export function EfficiencySection() {
  return (
    <section>
      <SectionTitle
        id="efficiency"
        number="04"
        title="効率性分析"
        subtitle="資産や資本をどれだけ有効に活用しているかを測る"
      />

      <div className="grid gap-6 md:grid-cols-3">
        <MetricCard
          name="総資産回転率"
          formula="売上高 ÷ 総資産（回）"
          description="総資産を使って1年間にどれだけの売上を生んだかを示します。高いほど資産効率が良い。"
          benchmark="1.0回以上（業種により大きく異なる）"
          color="blue"
        />
        <MetricCard
          name="売上債権回転期間"
          formula="売上債権 ÷ 売上高 × 365（日）"
          description="売上が発生してから代金を回収するまでの日数です。短いほど資金効率が良いことを示します。"
          benchmark="業種平均と比較。短いほど良い"
          color="green"
        />
        <MetricCard
          name="棚卸資産回転期間"
          formula="棚卸資産 ÷ 売上原価 × 365（日）"
          description="在庫を仕入れてから販売するまでの日数です。長期化は不良在庫や過剰在庫のリスクを示唆します。"
          benchmark="業種平均と比較。短いほど良い"
          color="orange"
        />
      </div>

      <Card className="mt-8">
        <h3 className="text-lg font-bold text-[var(--color-primary)]">
          CCC（キャッシュ・コンバージョン・サイクル）
        </h3>
        <div className="mt-3 rounded-lg bg-gray-50 p-4 text-sm">
          <div className="flex flex-col md:flex-row items-center justify-center gap-2 font-mono">
            <span className="rounded bg-blue-100 px-3 py-1">棚卸資産回転期間</span>
            <span className="font-bold">+</span>
            <span className="rounded bg-green-100 px-3 py-1">売上債権回転期間</span>
            <span className="font-bold">−</span>
            <span className="rounded bg-orange-100 px-3 py-1">仕入債務回転期間</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-[var(--color-text-light)]">
          仕入れから現金回収までに要する日数を示します。
          CCCが短いほど資金効率が良く、マイナスの場合は仕入代金の支払い前に
          販売代金を回収できている理想的な状態です（例：Amazonのビジネスモデル）。
        </p>
      </Card>
    </section>
  );
}

/* ─── 5. 成長性分析 ─── */

export function GrowthSection() {
  return (
    <section>
      <SectionTitle
        id="growth"
        number="05"
        title="成長性分析"
        subtitle="企業の成長力とその持続可能性を評価する"
      />

      <div className="grid gap-6 md:grid-cols-2">
        <MetricCard
          name="売上高成長率"
          formula="（当期売上高 − 前期売上高） ÷ 前期売上高 × 100（%）"
          description="前年比での売上増加率です。市場全体の成長率と比較することで、シェアの拡大・縮小が分かります。"
          benchmark="業界の成長率を上回っているかが重要"
          color="green"
        />
        <MetricCard
          name="営業利益成長率"
          formula="（当期営業利益 − 前期営業利益） ÷ 前期営業利益 × 100（%）"
          description="本業の利益がどれだけ成長したかを示します。売上成長率を上回る場合、利益率が改善していることを意味します。"
          benchmark="売上高成長率以上なら利益体質が改善"
          color="blue"
        />
        <MetricCard
          name="EPS成長率"
          formula="（当期EPS − 前期EPS） ÷ 前期EPS × 100（%）"
          description="1株当たり利益の成長率です。自社株買いなどで株数が変わると、純利益の成長率とは異なる場合があります。"
          benchmark="安定的に10%以上で成長株"
          color="purple"
        />
        <MetricCard
          name="CAGR（年平均成長率）"
          formula="（最終年の値 ÷ 初年の値）^(1/年数) − 1"
          description="複数年にわたる平均的な成長率を算出します。単年の変動に左右されず、中長期のトレンドを把握できます。"
          benchmark="5年以上で算出し、持続可能性を判断"
          color="orange"
        />
      </div>
    </section>
  );
}

/* ─── 6. バリュエーション ─── */

export function ValuationSection() {
  return (
    <section>
      <SectionTitle
        id="valuation"
        number="06"
        title="バリュエーション指標"
        subtitle="株価の割安・割高を判断するための指標"
      />

      <div className="grid gap-6 md:grid-cols-2">
        <MetricCard
          name="PER（株価収益率）"
          formula="株価 ÷ EPS  または  時価総額 ÷ 当期純利益（倍）"
          description="利益に対して株価が何倍まで買われているかを示します。成長期待が高い企業ほどPERが高くなる傾向があります。"
          benchmark="15〜20倍が標準。業種・成長性で大きく異なる"
          color="blue"
        />
        <MetricCard
          name="PBR（株価純資産倍率）"
          formula="株価 ÷ BPS  または  時価総額 ÷ 純資産（倍）"
          description="純資産（解散価値）に対する株価の倍率です。1倍を下回ると、理論上は解散した方が価値がある状態です。"
          benchmark="1.0倍が底値の目安。東証は1倍割れ改善を要請"
          color="green"
        />
        <MetricCard
          name="EV/EBITDA"
          formula="EV（時価総額+純有利子負債） ÷ EBITDA（倍）"
          description="企業価値がキャッシュフロー創出力の何年分かを示します。国際比較やM&Aで広く使われる指標です。"
          benchmark="8〜12倍が標準的"
          color="orange"
        />
        <MetricCard
          name="配当利回り"
          formula="1株当たり配当金 ÷ 株価 × 100（%）"
          description="投資額に対するインカムリターンを示します。高配当でも減配リスクがないか、配当性向と合わせて確認が必要です。"
          benchmark="2〜4%が一般的。配当性向30〜50%が健全"
          color="purple"
        />
      </div>
    </section>
  );
}

/* ─── 7. 実践的なヒント ─── */

export function PracticalTips() {
  const tips = [
    {
      title: "複数期間で比較する",
      description:
        "単年のデータだけでなく、最低3〜5年のトレンドを見ることで、一時的な変動と構造的な変化を見分けられます。",
    },
    {
      title: "同業他社と比較する",
      description:
        "業種によって指標の水準は大きく異なります。必ず同業他社やセクター平均と比較しましょう。",
    },
    {
      title: "財務三表を総合的に読む",
      description:
        "P/Lだけ見て利益が出ているように見えても、B/Sの負債が膨らんでいたり、C/Fがマイナスだったりするケースがあります。",
    },
    {
      title: "定性情報も組み合わせる",
      description:
        "数字だけでなく、ビジネスモデル・競争優位性・経営者の質・市場環境などの定性情報も重要です。",
    },
    {
      title: "注記・会計方針に注意する",
      description:
        "会計方針の変更や特殊な処理が数値に影響を与えることがあります。有価証券報告書の注記事項も必ず確認しましょう。",
    },
    {
      title: "フリーキャッシュフローに注目する",
      description:
        "営業CF − 投資CF で算出されるFCFは、企業が自由に使える現金を示します。配当・自社株買い・借入返済の原資となります。",
    },
  ];

  return (
    <section>
      <SectionTitle
        id="tips"
        number="07"
        title="実践的な分析のポイント"
        subtitle="財務分析をより効果的に行うためのヒント"
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tips.map((tip, i) => (
          <Card key={i}>
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-sm font-bold text-white">
                {i + 1}
              </span>
              <div>
                <h4 className="font-bold text-[var(--color-primary)]">
                  {tip.title}
                </h4>
                <p className="mt-1 text-sm text-[var(--color-text-light)]">
                  {tip.description}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

/* ─── Footer ─── */

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--color-border)] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 text-center text-sm text-[var(--color-text-light)]">
        <p>
          ※ 本ページは財務分析の一般的な解説を目的としたものであり、
          特定の投資判断を推奨するものではありません。
        </p>
        <p className="mt-4">
          &copy; {new Date().getFullYear()} 財務分析ガイド. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
