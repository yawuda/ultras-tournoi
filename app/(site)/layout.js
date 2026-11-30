import Link from 'next/link';
import Nav from '@/components/Nav.js';
import AutoRefresh from '@/components/AutoRefresh.js';
import { loadT } from '@/lib/page.js';
import { CREDIT_NAME, CREDIT_WHATSAPP } from '@/lib/links.js';

export const dynamic = 'force-dynamic';

export default async function SiteLayout({ children }) {
  const T = await loadT();
  const name = T.settings.name || 'Ultras Tournoi';
  return (
    <div className="site" style={T.settings.banner_url ? { '--bg-photo': `url("${T.settings.banner_url}")` } : undefined}>
      {T.settings.demo === '1' ? <div className="demo-bar">Données de démonstration : équipes, joueurs et résultats fictifs</div> : null}
      <header className="top">
        <div className="wrap">
          <Link href="/" className="brand">
            <img src={T.settings.logo_url || '/logo.png'} alt="" />
            {name}
          </Link>
          <Nav />
        </div>
      </header>
      <main>{children}</main>
      <footer className="foot">
        <div className="wrap">
          {name} · {T.settings.subtitle || 'Football 8 contre 8'} · <Link href="/admin">Espace organisateurs</Link>
          <p className="credit">
            Site réalisé par <a href={CREDIT_WHATSAPP} target="_blank" rel="noopener noreferrer">{CREDIT_NAME}</a> · Vous voulez un site ?{' '}
            <a href={CREDIT_WHATSAPP} target="_blank" rel="noopener noreferrer">Contactez-moi sur WhatsApp</a>
          </p>
        </div>
      </footer>
      <AutoRefresh seconds={10} />
    </div>
  );
}
