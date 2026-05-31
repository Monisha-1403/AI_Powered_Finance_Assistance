"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

interface NewsArticle {
  id: string
  symbol: string
  title: string
  summary: string
  change: string
  isPositive: boolean
  fullArticle?: string
}

export function NewsSection() {
  const [selectedNews, setSelectedNews] = useState<NewsArticle | null>(null)

  const newsArticles: NewsArticle[] = [
    {
      id: "1",
      symbol: "AAPL",
      title: "Apple Reports Strong Q4 Earnings",
      summary:
        "Apple exceeded analyst expectations with record iPhone sales. The company projects continued growth for Q1 2024.",
      change: "+5.2%",
      isPositive: true,
      fullArticle: `Apple Inc. announced its Q4 2023 financial results, exceeding market expectations with revenue of $119.6 billion, an increase of 4% year-over-year. The strong performance was driven primarily by robust iPhone sales, which accounted for 52% of total revenue. Tim Cook, CEO, stated: "We are entering 2024 with tremendous momentum in our ecosystem and expanding services offerings. Our installed base continues to grow, providing a strong foundation for future growth." The company's Services segment reached an all-time high, reflecting growing customer engagement. Apple also announced a $110 billion share buyback program and increased dividend by 4%.`,
    },
    {
      id: "2",
      symbol: "MSFT",
      title: "Microsoft Cloud Division Shows Growth",
      summary:
        "Microsoft Azure revenue grew 29% YoY, driven by AI and cloud services. Investors remain optimistic about future prospects.",
      change: "+3.8%",
      isPositive: true,
      fullArticle: `Microsoft's Intelligent Cloud division reported stellar performance with Azure growing 29% year-over-year, significantly outpacing market expectations of 26%. The strong growth is attributed to increased enterprise adoption of AI capabilities integrated into Azure services. Revenue reached $24.3 billion in the quarter. CFO Amy Hood highlighted the "exceptional demand for AI infrastructure and services." The company is well-positioned as enterprises increasingly prioritize cloud transformation and artificial intelligence.`,
    },
    {
      id: "3",
      symbol: "GOOGL",
      title: "Google Faces Antitrust Investigation",
      summary:
        "Regulators have opened new investigation into Google search practices. Stock declined 2% following the announcement.",
      change: "-2.1%",
      isPositive: false,
      fullArticle: `The Department of Justice has initiated a new antitrust investigation into Google's search practices, focusing on alleged anti-competitive behavior in the search engine market. Regulators are examining whether Google has unlawfully maintained its market dominance through exclusionary practices. The investigation will examine contracts with device manufacturers and distribution agreements. Alphabet did not provide comment but stated they are committed to fair competition. Legal experts believe this could result in significant remedies or potential divestitures.`,
    },
    {
      id: "4",
      symbol: "AMZN",
      title: "Amazon Plans New Data Center Expansion",
      summary:
        "Amazon announced $10 billion investment in new data centers across North America. Market analysts view this positively.",
      change: "+4.3%",
      isPositive: true,
      fullArticle: `Amazon announced a major $10 billion capital investment to expand its data center footprint across North America, responding to soaring demand for cloud infrastructure and AI capabilities. The expansion will add 100,000+ jobs in construction and operations. CEO Andy Jassy stated: "This investment underscores our commitment to supporting customer innovation and economic growth across North America." The move is expected to strengthen AWS's competitive position as demand for computing power accelerates.`,
    },
    {
      id: "5",
      symbol: "TSLA",
      title: "Tesla Launches New Battery Technology",
      summary:
        "Tesla unveiled next-generation battery with 50% higher energy density. Stock surged 6% on the announcement.",
      change: "+6.1%",
      isPositive: true,
      fullArticle: `Tesla announced a breakthrough in battery technology featuring 50% higher energy density and 30% faster charging compared to current generation cells. The new battery is expected to debut in 2025 models, offering ranges exceeding 500 miles on a single charge. Elon Musk emphasized that this innovation strengthens Tesla's competitive moat and reinforces dominance in EV technology. Production will commence at Tesla's Berlin and Texas Gigafactories.`,
    },
    {
      id: "6",
      symbol: "META",
      title: "Meta Expands AI Initiatives",
      summary: "Meta increased AI investment to compete with OpenAI and Google in generative AI space.",
      change: "+2.9%",
      isPositive: true,
      fullArticle: `Meta announced a comprehensive AI expansion strategy with $5 billion capital allocation toward generative AI research and infrastructure. The company aims to develop large language models comparable to GPT-4. Mark Zuckerberg stated: "AI is foundational to our future strategy. We are committed to building world-class AI capabilities." The investment reflects Meta's determination to strengthen its position in the rapidly evolving AI landscape.`,
    },
    {
      id: "7",
      symbol: "NVDA",
      title: "Nvidia GPU Demand Remains Strong",
      summary:
        "Nvidia reported continued strong demand for AI accelerators across data centers. Stock reaches new highs.",
      change: "+7.2%",
      isPositive: true,
      fullArticle: `Nvidia's latest earnings report revealed unprecedented demand for their A100 and H100 GPUs, with backorders extending into Q3 2024. Enterprise customers are competing aggressively for GPU allocations to power AI initiatives. Revenue guidance exceeded expectations by 15%. CEO Jensen Huang stated: "We are witnessing a seismic shift in computing driven by AI." The company plans to increase production capacity by 40% in 2024.`,
    },
    {
      id: "8",
      symbol: "NFLX",
      title: "Netflix Announces Password Sharing Crackdown",
      summary: "Netflix begins enforcing restrictions on password sharing, targeting 100M additional subscribers.",
      change: "+1.5%",
      isPositive: true,
      fullArticle: `Netflix implemented stricter password sharing policies aimed at converting free users and shared account holders into paid subscribers. The company estimates 100 million households are using shared passwords. Early market data suggests 30% of affected users will convert to paid tiers. CFO Spencer Neumann expects this initiative to add $1.5B in revenue annually. Analysts view this as a critical step toward improved monetization.`,
    },
    {
      id: "9",
      symbol: "JPM",
      title: "JPMorgan Quarterly Profits Beat Expectations",
      summary: "JPMorgan Chase reported record quarterly profits of $13.2 billion, up 28% YoY.",
      change: "+4.1%",
      isPositive: true,
      fullArticle: `JPMorgan Chase released stellar Q4 results with net income of $13.2 billion, the highest quarterly profit in the bank's history. Investment banking fees surged 42% YoY on strong M&A activity. CEO Jamie Dimon stated: "Regardless of economic headwinds, we remain well-positioned for growth." The bank raised its dividend 6% and authorized $30 billion in new stock buybacks, signaling confidence in earnings power.`,
    },
    {
      id: "10",
      symbol: "XOM",
      title: "ExxonMobil Announces Record Dividends",
      summary: "ExxonMobil commits to record dividend payments as oil prices remain elevated.",
      change: "+3.3%",
      isPositive: true,
      fullArticle: `ExxonMobil announced a record dividend increase of 12%, reflecting strong cash generation from elevated oil prices. The company also accelerated share repurchases to $5 billion annually. CEO Darren Woods emphasized: "Our disciplined capital allocation prioritizes shareholder returns while maintaining flexibility for strategic investments." The dividend increase marks the 41st consecutive year of dividend growth.`,
    },
    {
      id: "11",
      symbol: "BA",
      title: "Boeing Secures Major Airlines Order",
      summary: "Boeing announces 200-aircraft order from major international airline consortium.",
      change: "+5.7%",
      isPositive: true,
      fullArticle: `Boeing announced a historic $40 billion order for 200 737 MAX and 777X aircraft from an international airline consortium led by Middle Eastern carriers. The order represents Boeing's largest commercial contract in over a decade. CEO Bob Kelly stated: "This order demonstrates strong market confidence in our aircraft and our ability to serve global aviation growth." Deliveries are scheduled to begin in 2026.`,
    },
    {
      id: "12",
      symbol: "INTC",
      title: "Intel Launches Advanced Chip Architecture",
      summary: "Intel unveiled new chip architecture aimed at competing with AMD and TSMC.",
      change: "+2.8%",
      isPositive: true,
      fullArticle: `Intel introduced its next-generation Falcon Cove processor architecture, representing a 40% performance improvement over current generation. The chips will be manufactured using Intel's advanced 18A process node. CEO Pat Gelsinger emphasized: "This marks our comeback in process technology leadership." Initial samples will reach selected customers in Q3 2024, with mass production commencing in 2025.`,
    },
    {
      id: "13",
      symbol: "AMD",
      title: "AMD Reports Strong Data Center Performance",
      summary: "AMD's data center revenue grew 60% as enterprises accelerate AI adoption.",
      change: "+4.6%",
      isPositive: true,
      fullArticle: `AMD reported exceptional Q4 results with data center revenue surging 60% year-over-year, driven by strong adoption of EPYC processors and MI series accelerators. Data center now represents 60% of total revenue. CEO Lisa Su stated: "We are capturing significant market share from competitors as enterprises build out AI infrastructure." Server CPU share increased from 24% to 30% in four quarters.`,
    },
    {
      id: "14",
      symbol: "PYPL",
      title: "PayPal Announces Strategic Partnerships",
      summary: "PayPal signs partnerships with major fintech companies to expand digital wallet usage.",
      change: "+3.2%",
      isPositive: true,
      fullArticle: `PayPal announced strategic partnerships with leading digital banking platforms to integrate its payment services into millions of new customer wallets. The partnerships are expected to drive 300 million new transaction users. CEO Dan Schulman commented: "These partnerships position us at the center of the digital payment ecosystem." Integration timelines begin in Q2 2024.`,
    },
    {
      id: "15",
      symbol: "SBUX",
      title: "Starbucks Expands Cloud-Based Loyalty Program",
      summary: "Starbucks launches AI-powered personalization for 50 million loyalty members.",
      change: "+2.1%",
      isPositive: true,
      fullArticle: `Starbucks unveiled an AI-driven loyalty program enhancement featuring personalized recommendations and exclusive offers for its 50 million members. The platform uses machine learning to optimize engagement and increase purchase frequency. President Howard Schultz stated: "This positions Starbucks at the forefront of retail innovation." Early tests show 25% increase in member transactions.`,
    },
    {
      id: "16",
      symbol: "ROKU",
      title: "Roku Beats Streaming Revenue Estimates",
      summary: "Roku reports 35% YoY growth in platform revenue from advertising.",
      change: "+5.8%",
      isPositive: true,
      fullArticle: `Roku exceeded expectations with platform revenue growing 35% year-over-year to $943 million. Advertising revenue surged due to strong advertiser demand and improved pricing power. CEO Anthony Wood stated: "Our independent platform is attracting advertisers seeking efficient reach and measurable ROI." Active users reached 75 million globally.`,
    },
    {
      id: "17",
      symbol: "SEMR",
      title: "SemiConductor ETF Rallies on AI Demand",
      summary: "Semiconductor sector ETF reaches new highs as AI infrastructure demand accelerates.",
      change: "+6.4%",
      isPositive: true,
      fullArticle: `The semiconductor sector experienced exceptional growth as enterprise demand for AI accelerators and processors reached unprecedented levels. The iShares Semiconductor ETF rallied 6.4% following strong earnings from major chip manufacturers. Analysts anticipate 30% sector growth in 2024 driven by AI infrastructure buildout. Supply constraints have eased, allowing manufacturers to capture strong pricing.`,
    },
    {
      id: "18",
      symbol: "RIOT",
      title: "Bitcoin Mining Companies See Strong Profitability",
      summary: "Riot Blockchain reports record mining profitability amid Bitcoin price recovery.",
      change: "+8.2%",
      isPositive: true,
      fullArticle: `Riot Blockchain reported record profitability in Q4 2023, mining 1,250 BTC with production costs under $15,000 per coin. Rising Bitcoin prices above $45,000 have significantly improved margins. CEO Jason Les stated: "We are experiencing exceptional profitability conditions. Our growth investments position us for sustained success." The company plans to increase hash rate by 40% through Q2 2024.`,
    },
    {
      id: "19",
      symbol: "MSTR",
      title: "Microstrategy Holdings Bitcoin Reserves",
      summary: "Microstrategy increases Bitcoin holdings to 214,000 BTC, surpassing El Salvador.",
      change: "+9.1%",
      isPositive: true,
      fullArticle: `Microstrategy announced accumulation of 214,000 BTC (valued at $9.6 billion), making it the largest corporate Bitcoin holder. CEO Michael Saylor stated: "Bitcoin is digital property. Our Bitcoin strategy is a hedge against monetary debasement." The company used $6 billion in convertible debt offerings to fund purchases. Bitcoin's 120% YoY appreciation has generated significant unrealized gains.`,
    },
    {
      id: "20",
      symbol: "COIN",
      title: "Coinbase Reports Exceptional Trading Volume",
      summary: "Coinbase exceeds profitability expectations with record trading volumes in January 2024.",
      change: "+7.3%",
      isPositive: true,
      fullArticle: `Coinbase reported record January trading volumes of $600 billion across crypto assets, driving strong profitability. Subscription and services revenue grew 45% YoY. CEO Brian Armstrong stated: "Market conditions and regulatory clarity are driving unprecedented adoption." The platform's 150 million users represent 3x growth over 18 months. Market observers expect continued crypto market growth in 2024.`,
    },
    {
      id: "21",
      symbol: "MU",
      title: "Micron Technology Memory Demand Increases",
      summary: "Micron Reports 40% YoY growth in AI memory chip demand, stock reaches new highs.",
      change: "+6.9%",
      isPositive: true,
      fullArticle: `Micron Technology reported exceptional demand for high-bandwidth memory (HBM) chips used in AI accelerators, with demand increasing 40% year-over-year. Revenue guidance exceeded expectations by 20%. CEO Sanjay Mehrotra stated: "Memory is fundamental to AI infrastructure. Our HBM and GDDR products are essential components." Gross margins expanded due to favorable product mix and strong pricing.`,
    },
    {
      id: "22",
      symbol: "KLAC",
      title: "KLA Reports Record Semiconductor Equipment Orders",
      summary: "KLA Tencor records highest equipment orders in 5 years, reflecting fab expansion.",
      change: "+5.3%",
      isPositive: true,
      fullArticle: `KLA Tencor, a leading semiconductor equipment manufacturer, reported record equipment orders exceeding $4.5 billion, the highest in five years. Strong orders reflect global foundry expansion and advanced node capacity buildout. CEO Rick Wallace stated: "We are in a structural period of fab buildout driven by AI infrastructure and semiconductor supply chain resilience initiatives." Backlog extends into 2026.`,
    },
    {
      id: "23",
      symbol: "AMAT",
      title: "Applied Materials Q1 Revenue Guidance Raised",
      summary: "Applied Materials raises revenue guidance 18% on strong semiconductor equipment demand.",
      change: "+4.7%",
      isPositive: true,
      fullArticle: `Applied Materials raised Q1 revenue guidance to $6.8 billion (from $5.8 billion), citing exceptional demand for semiconductor manufacturing equipment. Strong order patterns across memory and logic customers reflect continued fab buildout. CEO Gary Dickerson stated: "We are experiencing a multi-year equipment cycle driven by AI infrastructure, advanced node transitions, and supply chain resilience." Book-to-bill ratio reached 1.8x.`,
    },
    {
      id: "24",
      symbol: "LRCX",
      title: "Lam Research Reports Strong Equipment Orders",
      summary: "Lam Research guidance indicates 25% YoY growth as semiconductor equipment demand remains robust.",
      change: "+4.2%",
      isPositive: true,
      fullArticle: `Lam Research provided forward guidance indicating 25% year-over-year revenue growth, driven by strong semiconductor equipment orders. Memory and foundry customers are actively expanding capacity for AI infrastructure. CEO Tim Archer stated: "We expect sustained equipment spending over the multi-year horizon as customers build out for next-generation AI systems." Capital intensity metrics support continued growth.`,
    },
    {
      id: "25",
      symbol: "CDNS",
      title: "Cadence Design Systems Grows Software Revenue",
      summary: "Cadence reports 32% growth in AI-related design software tools, attracting chip designers.",
      change: "+3.9%",
      isPositive: true,
      fullArticle: `Cadence Design Systems reported 32% year-over-year growth in AI-related design software revenue as chip designers accelerate AI processor development. The company's advanced design tools are essential for creating next-generation AI accelerators. CEO Lip-Bu Tan stated: "AI-driven semiconductor design is creating unprecedented demand for our tools. We are capturing significant market share." Software subscriptions reached 70% of total revenue, improving recurring revenue visibility.`,
    },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Stock Market News</h1>
      <p className="text-muted-foreground mb-6">Latest news and updates from the financial markets</p>

      <div className="space-y-4">
        {newsArticles.map((news) => (
          <Card
            key={news.id}
            className="p-6 hover:border-blue-500/50 transition cursor-pointer"
            onClick={() => setSelectedNews(news)}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <span className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 font-bold">
                  {news.symbol}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2">{news.title}</h3>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{news.summary}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span
                    className={`font-medium flex items-center gap-1 ${news.isPositive ? "text-green-600" : "text-red-600"}`}
                  >
                    {news.isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {news.change}
                  </span>
                  <span className="text-muted-foreground">Today</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {selectedNews && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <Card className="w-full max-w-2xl p-8 relative my-8">
            <button
              onClick={() => setSelectedNews(null)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground text-2xl"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center justify-center w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 font-bold">
                {selectedNews.symbol}
              </span>
              <span
                className={`font-medium flex items-center gap-1 ${selectedNews.isPositive ? "text-green-600" : "text-red-600"}`}
              >
                {selectedNews.isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {selectedNews.change}
              </span>
            </div>

            <h2 className="text-3xl font-bold mb-6">{selectedNews.title}</h2>

            <div className="prose dark:prose-invert max-w-none mb-6">
              <p className="text-foreground whitespace-pre-line leading-relaxed">
                {selectedNews.fullArticle || selectedNews.summary}
              </p>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <p className="text-sm text-foreground">
                This is generated market news content. Always consult with a financial advisor before making investment
                decisions.
              </p>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
