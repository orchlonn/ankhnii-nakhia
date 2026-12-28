"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import { Check, ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import Reveal from "./ui/Reveal";

const weekdays = ["monday", "tuesday", "wednesday", "thursday", "friday"] as const;

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block px-6 font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}

function Form() {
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

  if (submitted) {
    return (
      <div className="grid min-h-[34rem] place-content-center justify-items-center text-center">
        <div className="arrive grid size-20 place-items-center rounded-full bg-brand text-white">
          <Check aria-hidden className="size-9" />
        </div>
        <h2 ref={successHeading} tabIndex={-1} className="mt-7 text-heading text-ink outline-none">
          {t("success.title")}
        </h2>
        <p className="mt-3 text-lg">{t("success.description")}</p>
        <button type="button" onClick={() => setSubmitted(false)} className="btn btn-white mt-8">
          {t("success.resendButton")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <div className="grid gap-6 @lg:grid-cols-2">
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
        <div className="relative">
          <select
            id="contact-subject"
            required
            defaultValue=""
            className="field appearance-none pr-14"
          >
            <option value="" disabled>
              {t("form.subjectPlaceholder")}
            </option>
            <option>{t("form.subjectProductInfo")}</option>
            <option>{t("form.subjectOrder")}</option>
            <option>{t("form.subjectPartnership")}</option>
            <option>{t("form.subjectOther")}</option>
          </select>
          <ChevronDown
            aria-hidden
            className="pointer-events-none absolute right-5 top-1/2 size-5 -translate-y-1/2 text-ink"
          />
        </div>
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
      <button type="submit" className="btn btn-brand @lg:justify-self-start @lg:px-12">
        {t("form.submitButton")}
      </button>
    </form>
  );
}

export default function Contact() {
  const t = useTranslations("contact");

  return (
    <section className="shell py-16 lg:py-24">
      <div className="grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <Reveal>
          <h2 className="sr-only">{t("phone.label")}</h2>
          <p className="enter flex flex-col items-start gap-2 text-title text-ink lg:text-[clamp(2.5rem,3.4vw,3.25rem)]">
            {(["phone", "phone2"] as const).map((key) => (
              <a
                key={key}
                href={`tel:${t(`${key}.value`).replaceAll(" ", "")}`}
                className="transition-colors duration-200 hover:text-brand"
              >
                {t(`${key}.value`)}
              </a>
            ))}
          </p>
          <dl className="mt-10 lg:mt-14">
            <div
              className="enter border-t border-line py-6"
              style={{ "--i": 1 } as CSSProperties}
            >
              <dt>{t("email.label")}</dt>
              <dd className="mt-1 text-xl font-medium text-ink">
                <a
                  href={`mailto:${t("email.value")}`}
                  className="break-all transition-colors duration-200 hover:text-brand"
                >
                  {t("email.value")}
                </a>
              </dd>
            </div>
            <div
              className="enter border-t border-line py-6"
              style={{ "--i": 2 } as CSSProperties}
            >
              <dt>{t("address.label")}</dt>
              <dd className="mt-1 text-xl font-medium leading-snug text-ink">
                {t("address.value")}
              </dd>
            </div>
            <div
              className="enter border-y border-line py-6"
              style={{ "--i": 3 } as CSSProperties}
            >
              <dt>{t("hours.label")}</dt>
              <dd className="mt-3">
                <ul className="grid gap-2 text-lg text-ink">
                  {weekdays.map((day) => (
                    <li key={day} className="flex justify-between gap-4">
                      <span>{t(`hours.${day}`)}</span>
                      <span className="tabular-nums">09:00 - 18:00</span>
                    </li>
                  ))}
                  <li className="flex justify-between gap-4 text-body">
                    <span>
                      {t("hours.saturday")}, {t("hours.sunday")}
                    </span>
                    <span>{t("hours.closed")}</span>
                  </li>
                </ul>
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal>
          <div
            className="enter @container rounded-[2.75rem] bg-sky p-6 sm:p-10 lg:rounded-[4rem] lg:p-14"
            style={{ "--i": 1 } as CSSProperties}
          >
            <Form />
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-14 lg:mt-24">
        {/* Corners stay modest: Google's own labels sit in them. */}
        <div className="enter h-96 overflow-hidden rounded-3xl bg-sky lg:h-[30rem]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2341.8697246867496!2d106.88180416892887!3d47.90236452439272!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d96933500a1bf57%3A0xd2ded91321348072!2z0LPRjdGA0Y3Qu9GCINOp0YDQs9Op06kg0YXQvtGC0YXQvtC9!5e1!3m2!1sen!2sus!4v1773011256927!5m2!1sen!2sus"
            className="block size-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={t("mapTitle")}
          />
        </div>
      </Reveal>
    </section>
  );
}
