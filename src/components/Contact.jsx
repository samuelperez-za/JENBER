import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Hash,
  Mail,
  MapPin,
  UserRound,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { serviceOptions, site } from '../data/site';

const emptyForm = {
  nombre: '',
  entidad: '',
  correo: '',
  telefono: '',
  servicio: '',
  mensaje: '',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact({ preset }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);
  const [presetActive, setPresetActive] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const copyTimer = useRef(null);
  const presetTimer = useRef(null);
  const autoMessageRef = useRef('');
  const submittingRef = useRef(false);

  useEffect(() => {
    if (!preset) return undefined;
    setForm((current) => {
      const next = { ...current, servicio: preset.service || current.servicio };

      if (preset.message) {
        // Mensaje sugerido por un botón del sitio (p. ej. «Quiero ser aliado»).
        next.mensaje = preset.message;
        autoMessageRef.current = preset.message;
      } else if (current.mensaje === autoMessageRef.current) {
        // No arrastrar el mensaje automático anterior a una nueva solicitud;
        // los textos escritos por la persona se conservan.
        next.mensaje = '';
        autoMessageRef.current = '';
      }

      return next;
    });
    setErrors((current) => ({ ...current, servicio: undefined, mensaje: undefined }));
    setStatus(null);
    setPresetActive(Boolean(preset.service || preset.message));

    if (presetTimer.current) window.clearTimeout(presetTimer.current);
    presetTimer.current = window.setTimeout(() => setPresetActive(false), 8000);

    // Llevar el foco al campo preseleccionado sin interrumpir el desplazamiento.
    const focusTimer = window.setTimeout(() => {
      document.getElementById('servicio')?.focus({ preventScroll: true });
    }, 180);

    return () => window.clearTimeout(focusTimer);
  }, [preset]);

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      if (presetTimer.current) window.clearTimeout(presetTimer.current);
    },
    [],
  );

  const updateField = (field) => (event) => {
    const { value } = event.target;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (field === 'mensaje' && value !== autoMessageRef.current) {
      // La persona editó el texto: ya no es un mensaje automático.
      autoMessageRef.current = '';
    }
    if (status) setStatus(null);
  };

  const validate = () => {
    const next = {};
    if (form.nombre.trim().length < 2) next.nombre = 'Escriba su nombre completo.';
    if (!emailPattern.test(form.correo.trim())) next.correo = 'Ingrese un correo válido.';
    if (!form.servicio) next.servicio = 'Seleccione una línea de servicio.';
    if (form.mensaje.trim().length < 10) {
      next.mensaje = 'Cuéntenos un poco más sobre su necesidad (mínimo 10 caracteres).';
    }
    return next;
  };

  // Respaldo si el envío directo falla (sin conexión, bloqueo del servicio…).
  const buildMailto = () => {
    const subject = `Solicitud de asesoría${form.servicio ? ` · ${form.servicio}` : ''}`;
    const body = [
      'Hola equipo JENBER,',
      '',
      `Nombre: ${form.nombre.trim() || 'No indicado'}`,
      `Entidad u organización: ${form.entidad.trim() || 'No indicada'}`,
      `Correo: ${form.correo.trim() || 'No indicado'}`,
      `Teléfono: ${form.telefono.trim() || 'No indicado'}`,
      `Servicio de interés: ${form.servicio || 'No indicado'}`,
      '',
      'Mensaje:',
      form.mensaje.trim() || 'Sin mensaje.',
      '',
      'Enviado desde el sitio web de JENBER Gestión Pública Inteligente SAS.',
    ].join('\n');

    return (
      `mailto:${site.email}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      setStatus({ type: 'error', text: 'Revise los campos marcados para continuar.' });
      const firstField = Object.keys(nextErrors)[0];
      window.requestAnimationFrame(() => document.getElementById(firstField)?.focus());
      return;
    }

    // Campo trampa para bots: si viene diligenciado, no se envía nada.
    if (honeypot.trim()) return;

    submittingRef.current = true;
    setSubmitting(true);
    setStatus({ type: 'info', text: 'Enviando su solicitud…' });

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          nombre: form.nombre.trim(),
          entidad: form.entidad.trim() || 'No indicada',
          email: form.correo.trim(),
          telefono: form.telefono.trim() || 'No indicado',
          servicio: form.servicio,
          mensaje: form.mensaje.trim(),
          _subject: `Solicitud de asesoría · ${form.servicio}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || String(result?.success) !== 'true') {
        throw new Error(result?.message || `HTTP ${response.status}`);
      }

      setStatus({
        type: 'success',
        text: '¡Gracias! Su solicitud fue enviada. Le responderemos muy pronto.',
      });
      setForm(emptyForm);
      setErrors({});
      setPresetActive(false);
      setHoneypot('');
      autoMessageRef.current = '';
    } catch {
      setStatus({
        type: 'error',
        text: 'No pudimos enviar la solicitud. Intente de nuevo o escríbanos directamente al correo.',
      });
    } finally {
      window.clearTimeout(timeoutId);
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const markCopied = () => {
    setCopied(true);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2400);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      markCopied();
      return;
    } catch {
      // Algunos navegadores o contextos sin HTTPS restringen la API de portapapeles.
    }

    try {
      const helper = document.createElement('textarea');
      helper.value = site.email;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      const success = document.execCommand('copy');
      document.body.removeChild(helper);
      if (success) markCopied();
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="section contact" id="contacto">
      <div className="contact__backdrop" aria-hidden="true" />
      <div className="container">
        <SectionHeading
          light
          index="06"
          label="Contacto"
          title={
            <>
              Hablemos de su <em>próximo proyecto.</em>
            </>
          }
          lead="Cuéntenos qué necesita su entidad y le responderemos con una propuesta a la medida, con el profesionalismo, la ética y la confidencialidad que nos caracterizan."
        />

        <div className="contact__layout">
          <aside className="contact__info" data-reveal>
            <h3>Información de contacto</h3>

            <div className="contact__rows">
              <div className="contact-row">
                <span className="contact-row__icon">
                  <Mail size={17} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div className="contact-row__body">
                  <span className="contact-row__label">Correo electrónico</span>
                  <a className="contact-row__value" href={`mailto:${site.email}`}>
                    <span>
                      jenbergestionpublicainteligent<wbr />@gmail.com
                    </span>
                  </a>
                </div>
                <button
                  className={`copy-button ${copied ? 'is-copied' : ''}`}
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? 'Correo copiado' : 'Copiar correo electrónico'}
                >
                  {copied ? (
                    <Check size={15} strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Copy size={15} strokeWidth={1.8} aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>

              <div className="contact-row">
                <span className="contact-row__icon">
                  <MapPin size={17} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div className="contact-row__body">
                  <span className="contact-row__label">Dirección</span>
                  <span className="contact-row__value">
                    {site.addressLine1}
                    <br />
                    {site.addressLine2}
                  </span>
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-row__icon">
                  <Hash size={17} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div className="contact-row__body">
                  <span className="contact-row__label">NIT</span>
                  <span className="contact-row__value">{site.nit}</span>
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-row__icon">
                  <UserRound size={17} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div className="contact-row__body">
                  <span className="contact-row__label">Representante legal</span>
                  <span className="contact-row__value">
                    {site.representative}
                    <small>{site.representativeId}</small>
                  </span>
                </div>
              </div>
            </div>

            <blockquote className="contact__quote">
              La transparencia y la excelencia técnica guían cada proyecto que acompañamos.
            </blockquote>

            <p className="contact__note">
              Atendemos entidades públicas, privadas e institucionales.
              <br />
              {site.company}
            </p>
          </aside>

          <form
            className={`contact__form ${presetActive ? 'is-preset' : ''}`}
            id="form-solicitud"
            onSubmit={handleSubmit}
            noValidate
            data-reveal
            aria-busy={submitting}
          >
            <div className="form-honeypot">
              <label htmlFor="website">No completar este campo</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </div>

            <div className="contact__form-head">
              <div className="contact__form-title">
                <h3>Solicite una asesoría</h3>
                {presetActive ? (
                  <span className="preset-badge">
                    <Check size={11} strokeWidth={2.6} aria-hidden="true" />
                    Servicio preseleccionado
                  </span>
                ) : null}
              </div>
              <p>Los campos marcados con * son obligatorios.</p>
            </div>

            <div className="form-row">
              <div className={`field ${errors.nombre ? 'has-error' : ''}`}>
                <label htmlFor="nombre">
                  Nombre completo <span aria-hidden="true">*</span>
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  autoComplete="name"
                  placeholder="Su nombre"
                  value={form.nombre}
                  onChange={updateField('nombre')}
                  aria-invalid={Boolean(errors.nombre)}
                  aria-describedby={errors.nombre ? 'error-nombre' : undefined}
                  required
                />
                {errors.nombre ? (
                  <span className="field__error" id="error-nombre">
                    {errors.nombre}
                  </span>
                ) : null}
              </div>

              <div className="field">
                <label htmlFor="entidad">Entidad u organización</label>
                <input
                  id="entidad"
                  name="entidad"
                  type="text"
                  autoComplete="organization"
                  placeholder="Nombre de la entidad"
                  value={form.entidad}
                  onChange={updateField('entidad')}
                />
              </div>
            </div>

            <div className="form-row">
              <div className={`field ${errors.correo ? 'has-error' : ''}`}>
                <label htmlFor="correo">
                  Correo electrónico <span aria-hidden="true">*</span>
                </label>
                <input
                  id="correo"
                  name="correo"
                  type="email"
                  autoComplete="email"
                  placeholder="correo@entidad.gov.co"
                  value={form.correo}
                  onChange={updateField('correo')}
                  aria-invalid={Boolean(errors.correo)}
                  aria-describedby={errors.correo ? 'error-correo' : undefined}
                  required
                />
                {errors.correo ? (
                  <span className="field__error" id="error-correo">
                    {errors.correo}
                  </span>
                ) : null}
              </div>

              <div className="field">
                <label htmlFor="telefono">Teléfono</label>
                <input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Número de contacto"
                  value={form.telefono}
                  onChange={updateField('telefono')}
                />
              </div>
            </div>

            <div className={`field ${errors.servicio ? 'has-error' : ''}`}>
              <label htmlFor="servicio">
                Servicio de interés <span aria-hidden="true">*</span>
              </label>
              <select
                id="servicio"
                name="servicio"
                value={form.servicio}
                onChange={updateField('servicio')}
                aria-invalid={Boolean(errors.servicio)}
                aria-describedby={errors.servicio ? 'error-servicio' : undefined}
                required
              >
                <option value="" disabled>
                  Seleccione servicio
                </option>
                {serviceOptions.map((option) => (
                  <option value={option} key={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.servicio ? (
                <span className="field__error" id="error-servicio">
                  {errors.servicio}
                </span>
              ) : null}
            </div>

            <div className={`field ${errors.mensaje ? 'has-error' : ''}`}>
              <label htmlFor="mensaje">
                Mensaje <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows="5"
                placeholder="Cuéntenos brevemente qué necesita su entidad"
                value={form.mensaje}
                onChange={updateField('mensaje')}
                aria-invalid={Boolean(errors.mensaje)}
                aria-describedby={errors.mensaje ? 'error-mensaje' : undefined}
                required
              />
              {errors.mensaje ? (
                <span className="field__error" id="error-mensaje">
                  {errors.mensaje}
                </span>
              ) : null}
            </div>

            <button
              className="btn btn--primary btn--block"
              type="submit"
              aria-disabled={submitting}
            >
              {submitting ? 'Enviando…' : 'Enviar solicitud'}
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </button>

            <p className="form-note">
              Su solicitud se envía directamente a{' '}
              <a href={`mailto:${site.email}`}>
                jenbergestionpublicainteligent
                <wbr />@gmail.com
              </a>
              . Si el envío falla,{' '}
              <a href={buildMailto()}>envíela desde su cliente de correo</a>.
            </p>

            <p
              className={`form-status ${status ? `is-${status.type}` : ''}`}
              role="status"
              aria-live="polite"
            >
              {status ? (
                <>
                  {status.type === 'success' ? (
                    <CheckCircle2 size={16} strokeWidth={1.9} aria-hidden="true" />
                  ) : null}
                  {status.type === 'error' ? (
                    <AlertCircle size={16} strokeWidth={1.9} aria-hidden="true" />
                  ) : null}
                  {status.text}
                </>
              ) : null}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
