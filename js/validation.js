export const RULES = {
  name:     { regex: /^[A-Za-zÀ-ÿ0-9\s'-]{2,50}$/, message: 'Nom invalide (2 à 50 caractères).' },
  price:    { regex: /^\d+(\.\d{1,2})?$/,           message: 'Prix invalide (nombre positif).' },
  quantity: { regex: /^\d+$/,                       message: 'Quantité invalide (entier).' },
  category: { regex: /^[A-Za-zÀ-ÿ0-9\s'-]{2,50}$/, message: 'Catégorie invalide (2 à 50 caractères).' },
};