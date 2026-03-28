import { getWhatsAppBase } from '@/lib/whatsapp';
import whatsappIcon from '@/assets/whatsapp-icon.png';

const WhatsAppFloat = () => {
  return (
    <a
      href={getWhatsAppBase()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-whatsapp text-whatsapp-foreground font-semibold shadow-lg hover:opacity-90 transition-opacity"
    >
      <img src={whatsappIcon} alt="WhatsApp" className="w-5 h-5" />
      WhatsApp
    </a>
  );
};

export default WhatsAppFloat;
