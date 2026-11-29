import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Bell, CheckCircle2, Lock } from 'lucide-react';
import {
  subscriptionSchema,
  FREQUENCY_OPTIONS,
  TOPIC_OPTIONS,
  OCCUPATION_OPTIONS,
  EXPERIENCE_OPTIONS,
  OWN_EQUIPMENT_OPTIONS,
  REFERRAL_OPTIONS,
  SUBSCRIPTION_FIELD_LABELS,
  type SubscriptionFormValues,
} from '../../schemas/subscriptionSchema';
import { registerSubscriber } from '../../services/subscribersService';
import { FormField } from '../citizen/FormField';

const DEFAULT_VALUES: SubscriptionFormValues = {
  firstName: '',
  lastName: '',
  birthDate: '',
  email: '',
  phone: '',
  nationality: '',
  country: 'España',
  city: '',
  occupation: 'estudiante',
  experienceLevel: 'intermedio',
  observationEquipment: 'ninguno',
  referralSource: 'universidad',
  frequency: 'semanal',
  favoriteTopic: 'todos',
  acceptsPrivacy: false,
};

export function SubscribeView() {
  const successRef = useRef<HTMLDivElement | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, submitCount },
  } = useForm<SubscriptionFormValues>({
    resolver: zodResolver(subscriptionSchema),
    defaultValues: DEFAULT_VALUES,
    shouldFocusError: true,
  });

  const subscribeMutation = useMutation({
    mutationFn: (values: SubscriptionFormValues) => registerSubscriber(values),
    onSuccess: () => {
      reset(DEFAULT_VALUES);
      requestAnimationFrame(() => {
        successRef.current?.focus();
      });
    },
  });

  const handleInteraction = () => {
    if (subscribeMutation.isSuccess || subscribeMutation.isError) {
      subscribeMutation.reset();
    }
  };

  const focusField = (fieldKey: string) => {
    document.getElementById(fieldKey)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setFocus(fieldKey as keyof SubscriptionFormValues);
  };

  const errorEntries = Object.entries(errors);
  const hasErrors = submitCount > 0 && errorEntries.length > 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-hover dark:bg-brand-light/15 dark:text-brand-light">
          <Bell className="size-3.5" aria-hidden="true" />
          Notificaciones de Space Explorer
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl dark:text-starlight">
          Suscríbete a nuevos descubrimientos y actualizaciones
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base dark:text-starlight-muted">
          Recibe avisos gratuitos adaptados a tu perfil y ubicación cuando incorporemos nuevos
          módulos o se publiquen hallazgos relevantes sobre el universo.
        </p>
      </header>

      <form
        className="astro-form"
        lang="es"
        spellCheck={false}
        onChange={handleInteraction}
        onSubmit={handleSubmit((data) => subscribeMutation.mutate(data))}
        noValidate
      >
        {hasErrors && (
          <div role="alert" className="estado-mensaje error-box">
            <strong>⚠ Revisa los {errorEntries.length} campos con errores:</strong>
            <ul className="mt-2 list-disc pl-5 text-sm">
              {errorEntries.map(([key, err]) => (
                <li key={key}>
                  <button
                    type="button"
                    className="error-summary-link"
                    onClick={() => focusField(key)}
                  >
                    <strong>{SUBSCRIPTION_FIELD_LABELS[key] ?? key}:</strong> {err?.message}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <fieldset className="astro-fieldset">
          <legend>1. Datos Personales y Ubicación (Privados)</legend>
          <div className="form-row-2">
            <FormField id="firstName" label="Nombre *" errorMessage={errors.firstName?.message}>
              <input
                id="firstName"
                type="text"
                autoComplete="given-name"
                placeholder="Ej: Alonso"
                aria-invalid={Boolean(errors.firstName)}
                aria-describedby={errors.firstName ? 'error-firstName' : undefined}
                {...register('firstName')}
              />
            </FormField>

            <FormField id="lastName" label="Apellidos *" errorMessage={errors.lastName?.message}>
              <input
                id="lastName"
                type="text"
                autoComplete="family-name"
                placeholder="Ej: García López"
                aria-invalid={Boolean(errors.lastName)}
                aria-describedby={errors.lastName ? 'error-lastName' : undefined}
                {...register('lastName')}
              />
            </FormField>
          </div>

          <div className="form-row-2">
            <FormField id="birthDate" label="Fecha de nacimiento *" errorMessage={errors.birthDate?.message}>
              <input
                id="birthDate"
                type="date"
                aria-invalid={Boolean(errors.birthDate)}
                aria-describedby={errors.birthDate ? 'error-birthDate' : undefined}
                {...register('birthDate')}
              />
            </FormField>

            <FormField id="nationality" label="Nacionalidad *" errorMessage={errors.nationality?.message}>
              <input
                id="nationality"
                type="text"
                placeholder="Ej: Española"
                aria-invalid={Boolean(errors.nationality)}
                aria-describedby={errors.nationality ? 'error-nationality' : undefined}
                {...register('nationality')}
              />
            </FormField>
          </div>

          <div className="form-row-2">
            <FormField id="country" label="País de residencia *" errorMessage={errors.country?.message}>
              <input
                id="country"
                type="text"
                autoComplete="country-name"
                placeholder="Ej: España"
                aria-invalid={Boolean(errors.country)}
                aria-describedby={errors.country ? 'error-country' : undefined}
                {...register('country')}
              />
            </FormField>

            <FormField
              id="city"
              label="Ciudad / Localidad (para avisos de eventos visibles) *"
              errorMessage={errors.city?.message}
            >
              <input
                id="city"
                type="text"
                autoComplete="address-level2"
                placeholder="Ej: Madrid"
                aria-invalid={Boolean(errors.city)}
                aria-describedby={errors.city ? 'error-city' : undefined}
                {...register('city')}
              />
            </FormField>
          </div>
        </fieldset>

        <fieldset className="astro-fieldset">
          <legend>2. Perfil Científico y Comunidad</legend>
          <div className="form-row-2">
            <FormField id="occupation" label="Perfil / Ocupación *" errorMessage={errors.occupation?.message}>
              <select
                id="occupation"
                aria-invalid={Boolean(errors.occupation)}
                aria-describedby={errors.occupation ? 'error-occupation' : undefined}
                {...register('occupation')}
              >
                {OCCUPATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField
              id="experienceLevel"
              label="Nivel de experiencia en astronomía *"
              errorMessage={errors.experienceLevel?.message}
            >
              <select
                id="experienceLevel"
                aria-invalid={Boolean(errors.experienceLevel)}
                aria-describedby={errors.experienceLevel ? 'error-experienceLevel' : undefined}
                {...register('experienceLevel')}
              >
                {EXPERIENCE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <div className="form-row-2">
            <FormField
              id="observationEquipment"
              label="¿Dispones de equipo de observación? *"
              errorMessage={errors.observationEquipment?.message}
            >
              <select
                id="observationEquipment"
                aria-invalid={Boolean(errors.observationEquipment)}
                aria-describedby={errors.observationEquipment ? 'error-observationEquipment' : undefined}
                {...register('observationEquipment')}
              >
                {OWN_EQUIPMENT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField
              id="referralSource"
              label="¿Cómo conociste Space Explorer? *"
              errorMessage={errors.referralSource?.message}
            >
              <select
                id="referralSource"
                aria-invalid={Boolean(errors.referralSource)}
                aria-describedby={errors.referralSource ? 'error-referralSource' : undefined}
                {...register('referralSource')}
              >
                {REFERRAL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </FormField>
          </div>
        </fieldset>

        <fieldset className="astro-fieldset">
          <legend>3. Contacto y Preferencias de Aviso</legend>
          <div className="form-row-2">
            <FormField id="email" label="Correo electrónico *" errorMessage={errors.email?.message}>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="tu-correo@ejemplo.es"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'error-email' : undefined}
                {...register('email')}
              />
            </FormField>

            <FormField id="phone" label="Teléfono (Opcional)" errorMessage={errors.phone?.message}>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+34 600 112 233"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'error-phone' : undefined}
                {...register('phone')}
              />
            </FormField>
          </div>

          <div className="form-row-2">
            <FormField id="favoriteTopic" label="Tema principal de interés *" errorMessage={errors.favoriteTopic?.message}>
              <select
                id="favoriteTopic"
                aria-invalid={Boolean(errors.favoriteTopic)}
                aria-describedby={errors.favoriteTopic ? 'error-favoriteTopic' : undefined}
                {...register('favoriteTopic')}
              >
                {TOPIC_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField id="frequency" label="Frecuencia de notificaciones *" errorMessage={errors.frequency?.message}>
              <select
                id="frequency"
                aria-invalid={Boolean(errors.frequency)}
                aria-describedby={errors.frequency ? 'error-frequency' : undefined}
                {...register('frequency')}
              >
                {FREQUENCY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <div className="form-checkbox-row">
            <label htmlFor="acceptsPrivacy" className="checkbox-label">
              <input
                id="acceptsPrivacy"
                type="checkbox"
                aria-invalid={Boolean(errors.acceptsPrivacy)}
                aria-describedby={errors.acceptsPrivacy ? 'error-acceptsPrivacy' : undefined}
                {...register('acceptsPrivacy')}
              />
              <span>
                Acepto que mis datos se guarden de forma privada únicamente para enviarme avisos de
                Space Explorer. Nunca se mostrarán públicamente. *
              </span>
            </label>
            {errors.acceptsPrivacy && (
              <p id="error-acceptsPrivacy" role="alert" className="field-error">
                {errors.acceptsPrivacy.message}
              </p>
            )}
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="flex items-center gap-1.5 text-xs text-ink-muted dark:text-starlight-muted">
            <Lock className="size-3.5" aria-hidden="true" />
            Registro privado · Tus datos nunca se publican en la web
          </p>
          <div className="astro-form-actions m-0">
            <button type="submit" disabled={subscribeMutation.isPending}>
              {subscribeMutation.isPending ? 'Registrando suscripción...' : 'Confirmar suscripción'}
            </button>
          </div>
        </div>

        {subscribeMutation.isError && (
          <div role="alert" className="estado-mensaje error-box error-retry-row">
            <span>
              ⚠ {subscribeMutation.error instanceof Error ? subscribeMutation.error.message : 'Error al suscribirse'}
            </span>
            {subscribeMutation.variables && (
              <button
                type="button"
                className="recent-clear-btn"
                onClick={() => {
                  if (subscribeMutation.variables) {
                    subscribeMutation.mutate(subscribeMutation.variables);
                  }
                }}
              >
                Reintentar
              </button>
            )}
          </div>
        )}

        {subscribeMutation.isSuccess && (
          <div
            ref={successRef}
            tabIndex={-1}
            role="status"
            className="estado-mensaje success-box flex items-center gap-3"
          >
            <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
            <span>
              ¡Suscripción completada con éxito! Tus datos se han guardado de forma privada y
              recibirás nuestras próximas novedades espaciales.
            </span>
          </div>
        )}
      </form>
    </div>
  );
}