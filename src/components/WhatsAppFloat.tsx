import { getWhatsAppBase } from '@/lib/whatsapp';
import whatsappIcon from '@/assets/whatsapp-icon.png';

const WhatsAppFloat = () => {
  return (
    <a
      href={getWhatsAppBase()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full shadow-lg hover:scale-110 transition-transform"
    >
      <img src={whatsappIcon} alt="Contacter GCO Store sur WhatsApp" className="w-full h-full" />
    </a>
  );
};

export default WhatsAppFloat;
