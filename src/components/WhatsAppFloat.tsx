import { getWhatsAppBase } from '@/lib/whatsapp';

const WhatsAppFloat = () => {
  return (
    <a
      href={getWhatsAppBase()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center px-5 py-3 rounded-full bg-whatsapp text-whatsapp-foreground font-semibold shadow-lg hover:opacity-90 transition-opacity"
    >
      WhatsApp
    </a>
  );
};

export default WhatsAppFloat;
