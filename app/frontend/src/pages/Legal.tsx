import { t } from "@/i18n";
import Section from "@/components/site/Section";
import { usePageMeta } from "@/usePageMeta";
import { routes } from "@/config/seo";
import { site } from "@/data/site";

const content = {
  privacy: {
    title: "Privacy policy",
    items: [
      ["What you send", "The contact form asks for your name, email, and message. I use them only to reply to you."],
      ["How it is sent", "Your message goes through a form service, WhatsApp, or your email app. Their own privacy policies apply."],
      ["Browser storage", "This site saves your theme and language choices in your browser."],
      ["Other services", "The site is hosted on Vercel and loads fonts from Google Fonts. These providers may receive technical data such as your IP address."],
    ],
  },
  terms: {
    title: "Terms of use",
    items: [
      ["Purpose", "This site presents my work and experience. It is not a binding offer."],
      ["Content", "Please ask before reusing text, images, or designs from this site."],
      ["External links", "I am not responsible for the content of other websites."],
      ["No advice", "Web3 research shown here is not financial advice."],
    ],
  },
} as const;

export default function Legal({ type }: { type: keyof typeof content }) {
  usePageMeta(routes[`/${type}`]);
  const page = content[type];

  return (
    <Section>
      <h1 className="font-display text-display-md font-semibold text-fg">{t(page.title)}</h1>
      {page.items.map(([heading, text]) => (
        <div key={heading} className="mt-8 max-w-[680px]">
          <h2 className="font-display text-xl font-semibold text-fg">{t(heading)}</h2>
          <p className="mt-2 text-base leading-7 text-muted">{t(text)}</p>
        </div>
      ))}
      <p className="mt-8 text-base leading-7 text-muted">
        {t("Questions:")} <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </Section>
  );
}
