import { useState } from 'react';
import { Search, TrendingUp, Star, Award, ChevronDown, Play } from 'lucide-react';
import './Dashboard.css';

// ダミーデータ
const DUMMY_SERVICES = [
    {
        id: 1,
        seller: 'Web制作プロ',
        title: '売上アップに貢献！戦略的ホームページ制作します',
        price: 150000,
        rating: 5.0,
        reviews: 120,
        thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400&h=300',
        tags: ['SEO対策', '丸投げOK', 'スマホ対応'],
        content: 'マーケティング視点で売上に直結するサイトを制作。構成からデザイン、コーディングまで全てお任せください。'
    },
    {
        id: 2,
        seller: 'Design Studio A',
        title: '高品質でおしゃれなコーポレートサイト作ります',
        price: 80000,
        rating: 4.8,
        reviews: 85,
        thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400&h=300',
        tags: ['デザイン特化', '格安', '修正無制限'],
        content: 'テンプレート不使用。完全オリジナルの美しいデザインで企業ブランディングを支援します。'
    },
    {
        id: 3,
        seller: '集客マスター',
        title: '【集客特化】予約が止まらないLP制作',
        price: 200000,
        rating: 4.9,
        reviews: 210,
        thumbnail: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=400&h=300',
        tags: ['LP特化', 'CVR改善', '広告運用サポート'],
        content: '心理学に基づいた構成で、アクセスを顧客に変えるランディングページを構築します。'
    }
];

export default function Dashboard() {
    const [competitorCount, setCompetitorCount] = useState<number>(50);
    const [marketSize, setMarketSize] = useState<number>(500);
    const [priceRange, setPriceRange] = useState<number>(100000);

    // ぞろ屋式「稼げる度」の計算
    const score = (competitorCount / marketSize) * (priceRange / 10000);

    return (
        <div className="dashboard flex-col gap-8">
            <header className="page-header">
                <div>
                    <h2>リサーチフロー・ダッシュボード</h2>
                    <p className="text-muted">市場のポテンシャルを算出し、上位陣の訴求ポイント（サムネイル・価格・タイトル・評価・内容）を分析します。</p>
                </div>
            </header>

            {/* 稼げる度 計算モジュール */}
            <section className="score-calculator glass-card">
                <div className="score-header flex items-center gap-4">
                    <div className="icon-badge">
                        <TrendingUp size={24} color="var(--primary)" />
                    </div>
                    <div>
                        <h3>ぞろ屋式「稼げる度」チェッカー</h3>
                        <p className="text-muted text-sm">市場の収益性を公式（出品者数 ÷ サービス数 × 価格振幅）で自動計算します。</p>
                    </div>
                </div>

                <div className="calculator-grid">
                    <div className="input-group">
                        <label>競合の多さ(出品者数)</label>
                        <input
                            type="number"
                            value={competitorCount}
                            onChange={(e) => setCompetitorCount(Number(e.target.value))}
                        />
                    </div>
                    <div className="input-group">
                        <label>÷ マーケットの大きさ(件数)</label>
                        <input
                            type="number"
                            value={marketSize}
                            onChange={(e) => setMarketSize(Number(e.target.value))}
                        />
                    </div>
                    <div className="input-group">
                        <label>× 価格の振り幅 (円)</label>
                        <input
                            type="number"
                            value={priceRange}
                            onChange={(e) => setPriceRange(Number(e.target.value))}
                            step="10000"
                        />
                    </div>
                    <div className="result-box">
                        <h4>スコア (稼げる度)</h4>
                        <div className="score-value">{score.toFixed(1)}</div>
                    </div>
                </div>
            </section>

            {/* 解説動画 */}
            <section className="video-section glass-card">
                <div className="video-header flex items-center gap-4">
                    <div className="icon-badge">
                        <Play size={24} color="var(--primary)" />
                    </div>
                    <div>
                        <h3>ぞろ屋式「ココナラ攻略」解説動画</h3>
                        <p className="text-muted text-sm">このツールの使い方と、ココナラで稼ぐための戦略を動画で解説しています。</p>
                    </div>
                </div>
                <div className="video-container">
                    <iframe
                        src="https://www.youtube.com/embed/6troqRZcZ98"
                        title="ぞろ屋式ココナラ攻略 解説動画"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    ></iframe>
                </div>
            </section>

            {/* 競合データ一覧 */}
            <section className="competitor-list">
                <div className="list-header flex justify-between items-center">
                    <h3>トップ競合リスト (上位60位分析)</h3>
                    <div className="search-bar flex items-center">
                        <Search size={16} />
                        <input type="text" placeholder="キーワードで絞り込み..." />
                    </div>
                </div>

                <div className="competitor-cards flex-col gap-6">
                    {DUMMY_SERVICES.map((service, index) => (
                        <div key={service.id} className="competitor-card glass-panel">
                            <div className="rank-badge">#{index + 1}</div>

                            {/* 1. サムネイル */}
                            <div className="card-thumb">
                                <img src={service.thumbnail} alt="thumbnail" loading="lazy" />
                            </div>

                            <div className="card-details">
                                {/* 2. 価格 & 4. 評価 */}
                                <div className="flex justify-between items-center mb-2">
                                    <div className="card-price">¥{service.price.toLocaleString()}</div>
                                    <div className="card-rating flex items-center gap-1">
                                        <Star size={16} fill="#fbbf24" color="#fbbf24" />
                                        <span>{service.rating}</span>
                                        <span className="reviews">({service.reviews})</span>
                                    </div>
                                </div>

                                {/* 3. タイトル */}
                                <h4 className="card-title">{service.title}</h4>
                                <div className="card-seller flex items-center gap-2 mb-4 text-sm text-muted">
                                    <Award size={14} />
                                    {service.seller}
                                </div>

                                {/* 5. 内容とタグ */}
                                <div className="card-tags flex gap-2 mb-3">
                                    {service.tags.map(tag => (
                                        <span key={tag} className="tag">{tag}</span>
                                    ))}
                                </div>
                                <p className="card-desc text-sm">{service.content}</p>

                                <button className="btn-expand flex items-center justify-center gap-2 mt-4">
                                    詳細分析を見る <ChevronDown size={14} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
