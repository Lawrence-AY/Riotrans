import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Operations from './pages/Operations';
import Contact from './pages/Contact';
export default function App(){return <><a className="skip-link" href="#main">Skip to content</a><ScrollToTop/><Navbar/><main id="main"><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/operations" element={<Operations/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<section className="container section"><h1>Page not found</h1><Link className="button" to="/">Return home</Link></section>}/></Routes></main><Footer/></>}

