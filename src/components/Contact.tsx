"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Check, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import Reveal from "./Reveal";

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof MapPin;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-4 border-b border-line py-5 first:pt-0 last:border-0">
      <Icon className="mt-0.5 size-6 shrink-0 text-pine" strokeWidth={1.5} aria-hidden />
      <div className="min-w-0 flex-1">
        <h2 className="text-sm">{label}</h2>
        <div className="mt-1 text-lg font-medium text-ink">{children}</div>
      </div>
    </div>
  );
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const successHeading = useRef<HTMLHeadingElement>(null);
  const t = useTranslations("contact");

  // The form is gone after sending, so move focus to the confirmation.
  useEffect(() => {
    if (submitted) successHeading.current?.focus();
  }, [submitted]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const weekdays = ["monday", "tuesday", "wednesday", "thursday", "friday"] as const;

  return (
    <section id="contact" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <Reveal variant="group">
            <InfoRow icon={MapPin} label={t("address.label")}>
              {t("address.value")}
            </InfoRow>
            <InfoRow icon={Phone} label={t("phone.label")}>
              <a href="tel:+97698009898" className="link-line mr-6 inline-block py-0.5">
                {t("phone.value")}
              </a>
              <a href="tel:+97699822129" className="link-line inline-block py-0.5">
                {t("phone2.value")}
              </a>
            </InfoRow>
            <InfoRow icon={Mail} label={t("email.label")}>
              <a href="mailto:anhnii.nahia@gmail.com" className="link-line break-all">
                {t("email.value")}
              </a>
            </InfoRow>
            <InfoRow icon={Clock} label={t("hours.label")}>
              <dl className="space-y-1 text-base font-normal">
                {weekdays.map((day) => (
                  <div key={day} className="flex justify-between gap-4">
                    <dt>{t(`hours.${day}`)}</dt>
                    <dd className="tabular-nums">09:00 - 18:00</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4 text-body">
                  <dt>
                    {t("hours.saturday")}, {t("hours.sunday")}
                  </dt>
                  <dd>{t("hours.closed")}</dd>
                </div>
              </dl>
            </InfoRow>
          </Reveal>

          <Reveal>
            <div className="leaf bg-mist p-6 sm:p-10 lg:p-12">
              {submitted ? (
                <div className="grid min-h-[30rem] place-content-center justify-items-center text-center">
                  <div className="enter-rise grid size-16 place-items-center rounded-full bg-pine text-white">
                    <Check className="size-8" aria-hidden />
                  </div>
                  <h2
                    ref={successHeading}
                    tabIndex={-1}
                    className="mt-6 font-serif text-2xl font-semibold text-ink outline-none"
                  >
                    {t("success.title")}
                  </h2>
                  <p className="mt-2">{t("success.description")}</p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn btn-light mt-6 cursor-pointer"
                  >
                    {t("success.resendButton")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="contact-name" label={t("form.nameLabel")}>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder={t("form.namePlaceholder")}
                        className="field"
                      />
                    </Field>
                    <Field id="contact-phone" label={t("form.phoneLabel")}>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        placeholder={t("form.phonePlaceholder")}
                        className="field"
                      />
                    </Field>
                  </div>
                  <Field id="contact-email" label={t("form.emailLabel")}>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder={t("form.emailPlaceholder")}
                      className="field"
                    />
                  </Field>
                  <Field id="contact-subject" label={t("form.subjectLabel")}>
                    <select id="contact-subject" required defaultValue="" className="field">
                      <option value="" disabled>
                        {t("form.subjectPlaceholder")}
                      </option>
                      <option>{t("form.subjectProductInfo")}</option>
                      <option>{t("form.subjectOrder")}</option>
                      <option>{t("form.subjectPartnership")}</option>
                      <option>{t("form.subjectOther")}</option>
                    </select>
                  </Field>
                  <Field id="contact-message" label={t("form.messageLabel")}>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      placeholder={t("form.messagePlaceholder")}
                      className="field resize-y"
                    />
                  </Field>
                  <button type="submit" className="btn btn-primary w-full cursor-pointer sm:w-auto">
                    {t("form.submitButton")}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14 sm:mt-20">
          <div className="leaf overflow-hidden bg-mist">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2341.8697246867496!2d106.88180416892887!3d47.90236452439272!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d96933500a1bf57%3A0xd2ded91321348072!2z0LPRjdGA0Y3Qu9GCINOp0YDQs9Op06kg0YXQvtGC0YXQvtC9!5e1!3m2!1sen!2sus!4v1773011256927!5m2!1sen!2sus"
              width="100%"
              height="420"
              className="block border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={t("mapTitle")}
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
