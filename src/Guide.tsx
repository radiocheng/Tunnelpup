// The in-app guide: how TunnelPup works and how to fix the problems people actually hit.
// All text lives in src/locales, so the guide is translated along with the rest of the UI.
// Rendered inside a Drawer by App.tsx (from the header and from the setup screen).
import { Fragment, useEffect } from "react";

import { useStrings } from "./locales";
import { Rich } from "./rich";

export type GuideSection = "how" | "start" | "domains" | "routes" | "troubleshooting" | "security" | "background";

export function GuideContent({ section = "how" }: { section?: GuideSection }) {
  const strings = useStrings();
  const guide = strings.guide;

  // Open on the requested section, scrolled into view.
  useEffect(() => {
    document.getElementById(`guide-${section}`)?.scrollIntoView({ block: "start" });
  }, [section]);

  const open = (id: GuideSection) => ({ id: `guide-${id}`, open: id === section });

  return (
    <div className="guide">
      <details {...open("how")}>
        <summary>{guide.how.title}</summary>
        <div className="flow" aria-label={guide.how.flowLabel}>
          <span>{guide.how.visitor}</span>
          <i>→</i>
          <span>
            {guide.how.cloudflare}
            <small>{guide.how.cloudflareNote}</small>
          </span>
          <i>→</i>
          <span>{guide.how.tunnel}</span>
          <i>→</i>
          <span>
            {guide.how.pup}
            <small>{guide.how.pupNote}</small>
          </span>
          <i>→</i>
          <span>
            {guide.how.app}
            <small>{guide.how.appNote}</small>
          </span>
        </div>
        {guide.how.body.map((text, i) => (
          <p key={i}>
            <Rich text={text} />
          </p>
        ))}
      </details>

      <details {...open("start")}>
        <summary>{guide.start.title}</summary>
        <ol>
          {guide.start.steps.map((text, i) => (
            <li key={i}>
              <Rich text={text} />
            </li>
          ))}
        </ol>
      </details>

      <details {...open("domains")}>
        <summary>{guide.domains.title}</summary>
        {guide.domains.body.map((text, i) => (
          <p key={i}>
            <Rich text={text} />
          </p>
        ))}
      </details>

      <details {...open("routes")}>
        <summary>{guide.routes.title}</summary>
        {guide.routes.body.map((text, i) => (
          <p key={i}>
            <Rich text={text} />
          </p>
        ))}
      </details>

      <details {...open("troubleshooting")}>
        <summary>{guide.troubleshooting.title}</summary>
        <dl>
          {guide.troubleshooting.items.map((item, i) => (
            <Fragment key={i}>
              <dt>
                <Rich text={item.q} />
              </dt>
              <dd>
                <Rich text={item.a} />
              </dd>
            </Fragment>
          ))}
        </dl>
      </details>

      <details {...open("security")}>
        <summary>{guide.security.title}</summary>
        <ul>
          {guide.security.items.map((text, i) => (
            <li key={i}>
              <Rich text={text} />
            </li>
          ))}
        </ul>
      </details>

      <details {...open("background")}>
        <summary>{guide.background.title}</summary>
        <ul>
          {guide.background.items.map((text, i) => (
            <li key={i}>
              <Rich text={text} />
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
