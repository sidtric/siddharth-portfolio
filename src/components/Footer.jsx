import { profile } from '../data/portfolio.js'
export default function Footer() { return <footer className="site-footer"><div className="section-shell footer-inner"><a className="footer-brand" href="#home">{profile.name}<span>.</span></a><span>Software Engineer · India</span><span>© {new Date().getFullYear()} {profile.name}</span></div></footer> }
