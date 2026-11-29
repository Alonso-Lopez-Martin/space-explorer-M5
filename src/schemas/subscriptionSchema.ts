import { z } from 'zod';

export const FREQUENCY_OPTIONS = [
  { value: 'inmediata', label: 'Inmediata (en cuanto haya un descubrimiento)' },
  { value: 'semanal', label: 'Resumen semanal' },
  { value: 'mensual', label: 'Boletín mensual' },
] as const;

export const TOPIC_OPTIONS = [
  { value: 'todos', label: 'Todos los descubrimientos y novedades de la web' },
  { value: 'lunas-planetas', label: 'Lunas y planetas del Sistema Solar' },
  { value: 'exoplanetas', label: 'Nuevos exoplanetas confirmados' },
  { value: 'espacio-profundo', label: 'Espacio profundo y astrofotografía' },
] as const;

export const OCCUPATION_OPTIONS = [
  { value: 'estudiante', label: 'Estudiante universitario / escolar' },
  { value: 'aficionado', label: 'Aficionado a la astronomía' },
  { value: 'docente-investigador', label: 'Docente o investigador científico' },
  { value: 'ingenieria-tech', label: 'Ingeniería / Sector tecnológico o aeroespacial' },
  { value: 'divulgador', label: 'Divulgación o comunicación científica' },
  { value: 'otro', label: 'Otro perfil' },
] as const;

export const EXPERIENCE_OPTIONS = [
  { value: 'principiante', label: 'Principiante curioso (empezando a explorar)' },
  { value: 'intermedio', label: 'Intermedio (sigo misiones y noticias habitualmente)' },
  { value: 'avanzado', label: 'Avanzado / Astrofotógrafo o astrónomo amateur' },
] as const;

export const OWN_EQUIPMENT_OPTIONS = [
  { value: 'ninguno', label: 'Sin equipo óptico (observación a simple vista)' },
  { value: 'prismaticos', label: 'Prismáticos astronómicos' },
  { value: 'telescopio', label: 'Telescopio de aficionado' },
  { value: 'astrofoto', label: 'Equipo dedicado de astrofotografía' },
] as const;

export const REFERRAL_OPTIONS = [
  { value: 'buscador', label: 'Buscador web (Google, DuckDuckGo...)' },
  { value: 'universidad', label: 'Universidad, clase o centro educativo' },
  { value: 'redes', label: 'Redes sociales o YouTube' },
  { value: 'recomendacion', label: 'Recomendación de un conocido' },
  { value: 'noticias', label: 'Artículo o noticia científica' },
] as const;

export const SUBSCRIPTION_FIELD_LABELS: Record<string, string> = {
  firstName: 'Nombre',
  lastName: 'Apellidos',
  birthDate: 'Fecha de nacimiento',
  email: 'Correo electrónico',
  phone: 'Teléfono',
  nationality: 'Nacionalidad',
  country: 'País de residencia',
  city: 'Ciudad / Localidad',
  occupation: 'Perfil / Ocupación',
  experienceLevel: 'Nivel de experiencia',
  observationEquipment: 'Equipo de observación propio',
  referralSource: 'Cómo nos conociste',
  frequency: 'Frecuencia de notificaciones',
  favoriteTopic: 'Tema principal de interés',
  acceptsPrivacy: 'Política de privacidad',
};

const PHONE_REGEX = /^\+?[0-9\s-]{7,16}$/;

function isValidBirthDate(dateStr: string): boolean {
  const parsed = Date.parse(dateStr);
  if (Number.isNaN(parsed)) return false;
  const birth = new Date(parsed);
  const now = new Date();
  if (birth > now) return false;
  const age = now.getFullYear() - birth.getFullYear();
  return age >= 13 && age <= 120;
}

export const subscriptionSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, { error: 'El nombre debe tener al menos 2 caracteres' })
    .max(50, { error: 'El nombre no puede superar los 50 caracteres' }),
  lastName: z
    .string()
    .trim()
    .min(2, { error: 'Los apellidos deben tener al menos 2 caracteres' })
    .max(60, { error: 'Los apellidos no pueden superar los 60 caracteres' }),
  birthDate: z
    .string()
    .min(1, { error: 'La fecha de nacimiento es obligatoria' })
    .refine(isValidBirthDate, {
      error: 'Introduce una fecha de nacimiento válida (edad mínima: 13 años)',
    }),
  email: z.email({ error: 'Introduce un correo electrónico válido (ej. nombre@dominio.es)' }),
  phone: z
    .string()
    .trim()
    .regex(PHONE_REGEX, {
      error: 'Formato telefónico no válido (ej. +34 600 112 233)',
    })
    .or(z.literal('')),
  nationality: z
    .string()
    .trim()
    .min(2, { error: 'Indica tu nacionalidad (mín. 2 caracteres)' })
    .max(50, { error: 'Máximo 50 caracteres' }),
  country: z
    .string()
    .trim()
    .min(2, { error: 'Indica tu país de residencia' })
    .max(60, { error: 'Máximo 60 caracteres' }),
  city: z
    .string()
    .trim()
    .min(2, { error: 'Indica tu ciudad o localidad (útil para avisos de eclipses locales)' })
    .max(60, { error: 'Máximo 60 caracteres' }),
  occupation: z.enum(
    ['estudiante', 'aficionado', 'docente-investigador', 'ingenieria-tech', 'divulgador', 'otro'],
    { error: 'Selecciona tu perfil u ocupación' }
  ),
  experienceLevel: z.enum(['principiante', 'intermedio', 'avanzado'], {
    error: 'Selecciona tu nivel de conocimiento astronómico',
  }),
  observationEquipment: z.enum(['ninguno', 'prismaticos', 'telescopio', 'astrofoto'], {
    error: 'Indica si dispones de equipo de observación',
  }),
  referralSource: z.enum(['buscador', 'universidad', 'redes', 'recomendacion', 'noticias'], {
    error: 'Indica cómo conociste Space Explorer',
  }),
  frequency: z.enum(['inmediata', 'semanal', 'mensual'], {
    error: 'Selecciona la frecuencia de notificaciones',
  }),
  favoriteTopic: z.enum(['todos', 'lunas-planetas', 'exoplanetas', 'espacio-profundo'], {
    error: 'Selecciona un tema de interés',
  }),
  acceptsPrivacy: z.boolean().refine((val) => val === true, {
    error: 'Debes aceptar el aviso de privacidad para completar la suscripción',
  }),
});

export type SubscriptionFormValues = z.infer<typeof subscriptionSchema>;