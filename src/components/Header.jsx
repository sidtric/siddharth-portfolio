import { Menu, X } from './Icon.jsx'
import { useState } from 'react'

const links = [['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Experience', 'experience'], ['Contact', 'contact']]

export default function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><div className="nav-wrap">
    <a className="wordmark" href="#home" aria-label="Siddharth Fuloria home">SF<span>.</span></a>
    <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
      {links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
  </div></header>
}
