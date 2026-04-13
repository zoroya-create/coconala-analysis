import { useState } from 'react';
import { Upload, Shuffle } from 'lucide-react';
import './ThumbnailSimulator.css';

// ダミーの競合画像（フリー素材のプレースホルダー）
const DUMMY_COMPETITORS = [
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=400&h=300',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400&h=300',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400&h=300',
    'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=400&h=300',
    'https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&q=80&w=400&h=300',
    'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=400&h=300',
    'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=400&h=300',
    'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=400&h=300',
];

export default function ThumbnailSimulator() {
    const [myThumbnail, setMyThumbnail] = useState<string | null>(null);
    const [competitors, setCompetitors] = useState(DUMMY_COMPETITORS);
    const [myPosition, setMyPosition] = useState<number>(4);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setMyThumbnail(url);
        }
    };

    const shuffleGrid = () => {
        const shuffled = [...competitors].sort(() => Math.random() - 0.5);
        setCompetitors(shuffled);
        setMyPosition(Math.floor(Math.random() * (shuffled.length + 1)));
    };

    // myThumbnailが存在する場合、指定の位置に挿入して表示用配列を作る
    const displayThumbnails = [...competitors];
    if (myThumbnail) {
        displayThumbnails.splice(myPosition, 0, myThumbnail);
    }

    return (
        <div className="simulator flex-col gap-8">
            <header className="page-header">
                <div>
                    <h2>サムネイル・相対的目立ち度チェッカー</h2>
                    <p className="text-muted">
                        「他のサービスと並んだ時に、クリックしたくなるか？」<br />
                        あなたのサムネイルを競合一覧の中に混ぜて、相対的な強さを直感的に検証しましょう。
                    </p>
                </div>
                <div className="actions flex gap-4">
                    <label className="btn-primary flex items-center gap-2" style={{ cursor: 'pointer' }}>
                        <Upload size={18} />
                        自社サムネイルをアップロード
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden-input"
                            onChange={handleFileUpload}
                        />
                    </label>
                    <button className="btn-secondary flex items-center gap-2" onClick={shuffleGrid}>
                        <Shuffle size={18} />
                        位置をシャッフル
                    </button>
                </div>
            </header>

            <div className="simulator-grid">
                {displayThumbnails.map((url, index) => {
                    const isMine = myThumbnail === url;
                    return (
                        <div key={index} className={`thumbnail-card glass-card ${isMine ? 'is-mine' : ''}`}>
                            <div className="image-wrapper">
                                <img src={url} alt={`Thumbnail ${index}`} loading="lazy" />
                                {isMine && <div className="mine-badge">Your Thumbnail</div>}
                            </div>
                            <div className="dummy-info">
                                <h3>{isMine ? '【テスト】戦略的HP制作' : '売れるホームページ制作します'}</h3>
                                <div className="price-rating flex justify-between">
                                    <span className="price">¥{isMine ? '150,000' : '100,000'}</span>
                                    <span className="rating">★ 5.0 (12)</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
