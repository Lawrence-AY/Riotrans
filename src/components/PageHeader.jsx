import { Link } from 'react-router-dom';
export default function PageHeader({eyebrow,title,description}){return <section className="page-header"><div className="container"><div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>{eyebrow}</span></div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div></section>}

