
// Función que valida si un texto tiene contenido real (no solo espacios)
export const validateInput = (text) => {
    // .trim() quita espacios al inicio y al final; .length mide el tamaño
    return text.trim().length > 0;
};

// Convierte el rol interno en un nombre visible para el chat
export const formatRole = (role) => {
  return role === 'user' ? 'Tú' : 'Haru Urara';
};

// Formatea la hora en formato HH:MM
export const getTimestamp = (date) => {
  const h = date.getHours().toString().padStart(2, '0');
  const m = date.getMinutes().toString().padStart(2, '0');
  return `${h}:${m}`;
};