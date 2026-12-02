import { Link } from 'react-router-dom';
import { Brand, links } from './Navbar';
import '../styles/Footer.css';
export default function Footer(){return <footer><div className="container footer-grid"><div><Brand logo="/images/Riotrans_Ventures_Logo-bg.png"/><h3>Moving Business Forward.</h3><p>Transportation and logistics support focused on dependable coordination and customer service.</p></div><div><h3>Explore</h3>{links.map(([to,label])=><Link key={to} to={to}>{label}</Link>)}</div><div><h3>Let’s talk logistics</h3><a href="mailto:info@riotrans.ke">info@riotrans.ke</a><span>www.riotrans.ke</span><p>Discuss your next transport requirement with us.</p></div></div><div className="container footer-bottom"><span>© 2026 Riotrans Ventures. All rights reserved.</span><div><span>Privacy Policy — coming soon</span><span>Terms & Conditions — coming soon</span></div></div></footer>}

