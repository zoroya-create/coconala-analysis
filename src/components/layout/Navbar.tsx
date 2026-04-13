
import { NavLink } from 'react-router-dom';
import { LineChart, LayoutDashboard, Image as ImageIcon } from 'lucide-react';
import './Layout.css'; // Will create specific styles or rely on index.css

export default function Navbar() {
    const navItems = [
        { name: 'ダッシュボード', path: '/', icon: <LayoutDashboard size={20} /> },
        { name: 'サムネイル・シミュレーター', path: '/simulator', icon: <ImageIcon size={20} /> },
        { name: 'ポジショニング・マップ', path: '/positioning', icon: <LineChart size={20} /> },
    ];

    return (
        <nav className="navbar glass-panel">
            <div className="navbar-brand">
                <h1>ゾロ屋式 ココナラ分析</h1>
                <span className="badge">「戦略的HP」発見ツール</span>
            </div>
            <ul className="navbar-nav">
                {navItems.map((item) => (
                    <li key={item.path}>
                        <NavLink
                            to={item.path}
                            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                        >
                            {item.icon}
                            <span>{item.name}</span>
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
