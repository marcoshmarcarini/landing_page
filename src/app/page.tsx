import Hero from '../components/Hero/page';
import ServiceCards from '../components/ServicesCard/page';
import Faq from '../components/Faq/page';
import Footer from '../components/theme/footer/page';
import clientConfig from '../config/client-data';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero data={clientConfig.hero} whatsapp={clientConfig.whatsapp} />
      <ServiceCards services={clientConfig.services} />
      <Faq faq={clientConfig.faq} />
      <Footer info={{...clientConfig.info, whatsapp: clientConfig.whatsapp}} />
    </main>
  );
}