import { useState } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Map, Zap, Target, BookOpen, Award } from 'lucide-react';
import './PositioningMap.css';

// ダミーデータ（競合の分布）
// x: 価格帯、y: サービスの包括度（デザイン特化〜マーケティング・集客まで）
const data = [
    { name: 'A社', x: 50000, y: 30, color: '#94a3b8' }, // 格安・テンプレ
    { name: 'B社', x: 80000, y: 40, color: '#94a3b8' },
    { name: 'Cさん', x: 100000, y: 55, color: '#94a3b8' }, // 中価格帯・デザイン重視
    { name: 'D社', x: 150000, y: 60, color: '#94a3b8' },
    { name: 'Eさん', x: 200000, y: 70, color: '#94a3b8' },
    { name: 'F社', x: 300000, y: 85, color: '#94a3b8' }, // 高価格・コンサル込み
    { name: 'Gさん', x: 60000, y: 20, color: '#94a3b8' },
    { name: 'H社', x: 250000, y: 80, color: '#94a3b8' },
    { name: 'Iさん', x: 120000, y: 45, color: '#94a3b8' },
    { name: '戦略的HP', x: 150000, y: 90, color: '#3b82f6', isTarget: true }, // ブルーオーシャン例
];

export default function PositioningMap() {
    const [activeTab, setActiveTab] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');

    return (
        <div className="positioning flex-col gap-8">
            <header className="page-header">
                <div>
                    <h2>ポジショニング・マップ & レベル別戦略</h2>
                    <p className="text-muted">
                        競合のサービスが「価格」と「提供価値」のどの位置にいるかを可視化し、<br />
                        誰も手をつけていないブルーオーシャン（例：戦略的HP）を発見します。
                    </p>
                </div>
            </header>

            <div className="grid grid-cols-2 gap-8 map-layout">
                {/* 左側: マップ */}
                <section className="map-section glass-card">
                    <div className="flex items-center gap-2 mb-4">
                        <Map size={24} color="var(--primary)" />
                        <h3>ポジショニング・マップ</h3>
                    </div>
                    <p className="text-sm text-muted mb-6">X軸: 価格 (0〜30万円) / Y軸: 提供価値 (デザインのみ 〜 マーケ・集客まで)</p>

                    <div className="chart-container" style={{ height: 400, width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                <XAxis
                                    type="number"
                                    dataKey="x"
                                    name="価格"
                                    unit="円"
                                    stroke="var(--text-muted)"
                                    tickFormatter={(val) => `${val / 10000}万`}
                                />
                                <YAxis
                                    type="number"
                                    dataKey="y"
                                    name="提供価値"
                                    stroke="var(--text-muted)"
                                />
                                <Tooltip
                                    cursor={{ strokeDasharray: '3 3' }}
                                    contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                                />
                                <Scatter name="Competitors" data={data} fill="#8884d8">
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Scatter>
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-4 flex gap-4 text-sm justify-center">
                        <div className="flex items-center gap-2">
                            <span className="dot bg-muted"></span> 競合他社 (レッドオーシャン)
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="dot bg-primary"></span> 戦略的HP (ブルーオーシャン)
                        </div>
                    </div>
                </section>

                {/* 右側: ぞろ屋コメント・戦略レポート */}
                <section className="strategy-section glass-panel flex-col">
                    <div className="strategy-header flex items-center gap-2">
                        <BookOpen size={24} color="var(--accent)" />
                        <h3>ぞろ屋式・レベル別戦略レポート</h3>
                    </div>

                    <div className="tabs flex mt-4">
                        <button
                            className={`tab-btn ${activeTab === 'beginner' ? 'active' : ''}`}
                            onClick={() => setActiveTab('beginner')}
                        >
                            初心者
                        </button>
                        <button
                            className={`tab-btn ${activeTab === 'intermediate' ? 'active' : ''}`}
                            onClick={() => setActiveTab('intermediate')}
                        >
                            中級者
                        </button>
                        <button
                            className={`tab-btn ${activeTab === 'advanced' ? 'active' : ''}`}
                            onClick={() => setActiveTab('advanced')}
                        >
                            上級者
                        </button>
                    </div>

                    <div className="tab-content mt-6">
                        {activeTab === 'beginner' && (
                            <div className="animate-fade-in">
                                <h4 className="flex items-center gap-2 text-accent mb-4"><Zap size={18} /> 初心者の勝ち筋（0→1）</h4>
                                <div className="report-card">
                                    <p><strong>【ポジション】</strong> 最低価格帯（3万〜5万円）</p>
                                    <p><strong>【対象】</strong> とにかく予算がない、急ぎで作ってほしい層</p>
                                    <p className="mt-4"><strong>🔥 ぞろ屋コメント:</strong><br />
                                        「最初は利益を追うな、実績を作れ！最低価格帯で出し、納品物のクオリティではなく『即レス』と『圧倒的な丁寧さ』で評価★5を稼ぐのが最優先。プロフィールとサムネイルだけはプロ級に整えるべし。」</p>
                                </div>
                            </div>
                        )}

                        {activeTab === 'intermediate' && (
                            <div className="animate-fade-in">
                                <h4 className="flex items-center gap-2 text-primary mb-4"><Target size={18} /> 中級者の勝ち筋（月20万〜）</h4>
                                <div className="report-card">
                                    <p><strong>【ポジション】</strong> 中価格帯（10万〜15万円）× 特定のニッチ</p>
                                    <p><strong>【対象】</strong> 安かろう悪かろうを避けたいが、大手には頼めない個人事業主・小規模法人</p>
                                    <p className="mt-4"><strong>🔥 ぞろ屋コメント:</strong><br />
                                        「実績が10件を超えたら価格を上げる。ここでは『特定の業種（例：サロン専門、士業専門）』や『特定の機能（例：予約システム完備）』に絞った独自の切り口が刺さる。競合のサムネイルが青系なら赤系を使って相対的に目立たせろ！」</p>
                                </div>
                            </div>
                        )}

                        {activeTab === 'advanced' && (
                            <div className="animate-fade-in">
                                <h4 className="flex items-center gap-2 text-warning mb-4"><Award size={18} color="#fbbf24" /> 上級者の勝ち筋（「戦略的HP」の境地）</h4>
                                <div className="report-card border-warning">
                                    <p><strong>【ポジション】</strong> 高価格帯（20万円〜）× クライアントの売上コミット</p>
                                    <p><strong>【対象】</strong> Web集客を本気で強化したい法人</p>
                                    <p className="mt-4 text-warning"><strong>🔥 ぞろ屋コメント:</strong><br />
                                        「ここからが『戦略的HP』の領域。ただ綺麗なサイトを作るのではなく、『どうやって集客するか（SEO、MEO、SNS導線）』までをパッケージ化する。マップの左上（価格はそこそこ高いが、提供価値が圧倒的に高い）の完全に空いているポジションを狙え！」</p>
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
}
