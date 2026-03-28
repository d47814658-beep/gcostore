import { X, MessageCircle, Monitor } from 'lucide-react';
import type { Produit } from '@/lib/supabase';
import { formatPrice, getWhatsAppUrl } from '@/lib/whatsapp';

interface ProductModalProps {
  product: Produit;
  onClose: () => void;
}

const ProductModal = ({ product, onClose }: ProductModalProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/20 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-background rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-fade-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-square bg-secondary/50 flex items-center justify-center p-12 rounded-t-xl">
          {product.image_url ? (
            <img src={product.image_url} alt={`${product.nom} ${product.marque} - Disponible chez GCO Store Cotonou`} className="w-full h-full object-contain" />
          ) : (
            <Monitor className="w-24 h-24 text-muted-foreground/30" />
          )}
        </div>

        <div className="p-6">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {product.marque}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-foreground">{product.nom}</h2>
          <p className="mt-2 text-2xl font-bold text-primary">{formatPrice(product.prix)} FCFA</p>

          {product.description && (
            <p className="mt-4 text-muted-foreground font-light leading-relaxed">
              {product.description}
            </p>
          )}

          <a
            href={getWhatsAppUrl(product.nom, product.prix)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            <MessageCircle className="w-5 h-5" />
            Commander via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
