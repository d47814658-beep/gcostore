import { useState } from 'react';
import { supabase, type Produit } from '@/lib/supabase';
import { uploadToCloudinary } from '@/lib/cloudinary';
import { Switch } from '@/components/ui/switch';
import { Loader2, Upload } from 'lucide-react';

const CATEGORIES = ['PC Portables', 'Refroidisseurs', 'Clés USB', 'Périphériques', 'Accessoires'];

interface ProductFormProps {
  product: Produit | null;
  onSave: () => void;
}

const ProductForm = ({ product, onSave }: ProductFormProps) => {
  const [nom, setNom] = useState(product?.nom || '');
  const [marque, setMarque] = useState(product?.marque || '');
  const [categorie, setCategorie] = useState(product?.categorie || CATEGORIES[0]);
  const [description, setDescription] = useState(product?.description || '');
  const [prix, setPrix] = useState(product?.prix?.toString() || '');
  const [disponible, setDisponible] = useState(product?.disponible ?? true);
  const [imageUrl, setImageUrl] = useState(product?.image_url || '');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const url = await uploadToCloudinary(file);
      setImageUrl(url);
    } catch {
      alert('Erreur lors du téléchargement de l\'image.');
    }
    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const data = {
      nom,
      marque,
      categorie,
      description: description || null,
      prix: parseFloat(prix),
      image_url: imageUrl || null,
      disponible,
    };

    if (product) {
      await supabase.from('produits').update(data).eq('id', product.id);
    } else {
      await supabase.from('produits').insert(data);
    }

    setSaving(false);
    onSave();
  };

  const inputClasses = "w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30";

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-5">
      <h2 className="text-xl font-bold text-foreground">
        {product ? 'Modifier le produit' : 'Ajouter un produit'}
      </h2>

      <div>
        <label className="block text-sm font-medium text-muted-foreground mb-1">Nom</label>
        <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} required className={inputClasses} />
      </div>

      <div>
        <label className="block text-sm font-medium text-muted-foreground mb-1">Marque</label>
        <input type="text" value={marque} onChange={(e) => setMarque(e.target.value)} required className={inputClasses} />
      </div>

      <div>
        <label className="block text-sm font-medium text-muted-foreground mb-1">Catégorie</label>
        <select value={categorie} onChange={(e) => setCategorie(e.target.value)} className={inputClasses}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-muted-foreground mb-1">Description</label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className={inputClasses} />
      </div>

      <div>
        <label className="block text-sm font-medium text-muted-foreground mb-1">Prix en FCFA</label>
        <input type="number" value={prix} onChange={(e) => setPrix(e.target.value)} required min="0" className={inputClasses} />
      </div>

      <div className="flex items-center gap-3">
        <Switch checked={disponible} onCheckedChange={setDisponible} />
        <label className="text-sm text-muted-foreground">Disponible</label>
      </div>

      <div>
        <label className="block text-sm font-medium text-muted-foreground mb-1">Image</label>
        <label className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-dashed border-border cursor-pointer hover:border-primary/50 transition-colors">
          {uploading ? <Loader2 className="w-4 h-4 animate-spin text-primary" /> : <Upload className="w-4 h-4 text-muted-foreground" />}
          <span className="text-sm text-muted-foreground">{uploading ? 'Téléchargement...' : 'Sélectionner une image'}</span>
          <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        </label>

        {imageUrl && (
          <div className="mt-3">
            <img src={imageUrl} alt="Aperçu" className="w-32 h-32 object-cover rounded-lg border border-border" />
            <input type="text" value={imageUrl} readOnly className="mt-2 w-full text-xs px-3 py-1.5 rounded border border-border bg-secondary/50 text-muted-foreground" />
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={saving || uploading}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {saving ? 'Enregistrement...' : product ? 'Mettre à jour' : 'Ajouter le produit'}
      </button>
    </form>
  );
};

export default ProductForm;
