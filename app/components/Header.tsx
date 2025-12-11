import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <div className="container" style={{display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 0'}}>
        <div style={{display:'flex', alignItems:'center', gap:12}}>
          <img src="/logo.png" alt="Sri Gayathri Hospital" style={{height:48}}/>
          <div>
            <div style={{fontWeight:700, color:'#0e1412'}}>Sri Gayathi Hospital</div>
            <div style={{fontSize:15, color:'#0e1412', marginTop:2}}> Quality & Compassionate Care •</div>
          </div>
        </div>

        <nav style={{display:'flex', gap:20, alignItems:'center'}}>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/doctors">Doctors</Link>
          <Link href="/testimonials">Testimonials</Link>
          <Link href="/contact" >Contact</Link>
          <Link href="/gallary">Gallary</Link>
          
        </nav>
      </div>
    </header>
  );
}