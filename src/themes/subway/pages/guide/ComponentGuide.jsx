import { useState } from "react";
import { Link } from "react-router";
import { SITE_NAME } from "../../../../config";
import { BottomDock } from "../../components/BottomDock";
import { Bullet } from "../../components/Bullet";
import { Button } from "../../components/Button";
import { ColorStripe } from "../../components/ColorStripe";
import { CountdownClock } from "../../components/CountdownClock";
import { Dialog } from "../../components/Dialog";
import { Footer } from "../../components/Footer";
import { Notice } from "../../components/Notice";
import { Panel } from "../../components/Panel";
import { SignCard } from "../../components/SignCard";
import { SignHeader } from "../../components/SignHeader";
import { Ticker } from "../../components/Ticker";
import { ToggleButton } from "../../components/ToggleButton";
import { Train } from "../../components/Train";
import { LINE_NAMES } from "../../lineColors";
import { LayerMaps } from "../game/LayerMaps";
import { Stage } from "../game/Stage";
import { StatusCard } from "../game/StatusCard";
import { Specimen } from "./Specimen";
import styles from "./ComponentGuide.module.css";

// A living style guide: every subway-theme component, rendered for real,
// with what it's for and the idea behind it. "Living" because the demos are
// the actual components, so the guide can't drift out of date the way a
// screenshot would. Switch the theme in Settings (the gear) to see every
// token change at once.

const SECTIONS = [
  { id: "foundations", title: "Foundations" },
  { id: "building-blocks", title: "Building blocks" },
  { id: "signs", title: "Signs and data" },
  { id: "overlays", title: "Overlays" },
  { id: "chrome", title: "Page chrome" },
];

// Semantic tokens: named by job, not by colour. Components only use these,
// so the dark and high-contrast themes only have to change this list.
const SEMANTIC_TOKENS = [
  ["--page-bg", "page background"],
  ["--page-text", "page text"],
  ["--surface", "light panels, menus"],
  ["--surface-border", "panel borders"],
  ["--sign-bg", "black signs"],
  ["--sign-text", "text on signs"],
  ["--muted", "small grey labels"],
  ["--clock-text", "countdown amber"],
  ["--clock-now", "current row"],
  ["--notice-bg", "service-change box"],
  ["--button-bg", "filled buttons"],
  ["--train-body", "the train"],
];

const SPACING = [1, 2, 3, 4, 5, 6];

export function ComponentGuide() {
  return (
    <div className={styles.page}>
      <title>{`Component guide · ${SITE_NAME}`}</title>
      <SignHeader
        start={
          <span className={styles.headerStart}>
            <Link to="/" className={styles.back}>
              <span aria-hidden="true">←</span> {SITE_NAME}
            </Link>
            <h1 className={styles.title}>Component guide</h1>
          </span>
        }
      />

      <main className={styles.main}>
        <Intro />

        <nav aria-label="Sections" className={styles.toc}>
          {SECTIONS.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.title}
            </a>
          ))}
        </nav>

        <Foundations />
        <BuildingBlocks />
        <Signs />
        <Overlays />
        <Chrome />
      </main>

      <BottomDock />
    </div>
  );
}

function Intro() {
  return (
    <SignCard as="section" className={styles.intro}>
      <p className="mono-label">How the theme fits together</p>
      <p>
        Every piece of UI on {SITE_NAME} is built from the components on this page. Four ideas run
        through all of them:
      </p>
      <ol className={styles.ideas}>
        <li>
          <strong>Design tokens.</strong> Colours, spacing and type are CSS custom properties in{" "}
          <code>styles/tokens.css</code>. <em>Primitive</em> tokens name a raw value (
          <code>--ink</code>); <em>semantic</em> tokens name a job (<code>--page-text</code>).
          Components only use semantic ones.
        </li>
        <li>
          <strong>Themes are attributes.</strong> <code>preferences.js</code> sets{" "}
          <code>data-theme</code> and <code>data-contrast</code> on <code>&lt;html&gt;</code>, and
          tokens.css redefines the semantic tokens under those selectors. No component knows dark
          mode exists. Try the gear in the header.
        </li>
        <li>
          <strong>CSS Modules.</strong> Each component imports its own <code>.module.css</code>.
          Vite renames the classes (<code>.sign</code> becomes something like{" "}
          <code>_sign_x7f2a</code>), so two files can both have a <code>.title</code> without
          clashing.
        </li>
        <li>
          <strong>Composition.</strong> Small pieces nest inside bigger ones through{" "}
          <code>children</code> and slot props. <code>SignCard</code> is inside the header, the
          footer, the hero and every card.
        </li>
      </ol>
    </SignCard>
  );
}

function Section({ id, title, intro, children }) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <div className={styles.sectionHead}>
        <h2 id={`${id}-title`} className={styles.sectionTitle}>
          {title}
        </h2>
        {intro && <p className={styles.sectionIntro}>{intro}</p>}
      </div>
      <div className={styles.specimens}>{children}</div>
    </section>
  );
}

// ---- Foundations ----------------------------------------------------------

function Foundations() {
  return (
    <Section
      id="foundations"
      title="Foundations"
      intro="Not components, but what every component is made of. These swatches read the live tokens, so they change with the theme."
    >
      <Panel as="article" id="line-colors" className={styles.foundation}>
        <h3 className={styles.foundationTitle}>Line colours</h3>
        <p>
          Nine decorative colours, one per subway line. Each week gets the next one in the cycle (
          <code>lineForWeek</code> in <code>lineColors.js</code>). Every colour has a matching text
          token, picked so the label passes WCAG AA contrast. High contrast switches some labels
          from white to ink.
        </p>
        <ul className={styles.swatches}>
          {LINE_NAMES.map((line) => (
            <li
              key={line}
              className={styles.lineSwatch}
              style={{ background: `var(--line-${line})`, color: `var(--line-${line}-text)` }}
            >
              <code>--line-{line}</code>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel as="article" id="semantic-tokens" className={styles.foundation}>
        <h3 className={styles.foundationTitle}>Semantic tokens</h3>
        <p>
          Light mode points these at primitives (<code>--page-bg: var(--paper)</code>). Dark mode
          only overrides this layer, which is why adding it didn't touch any component logic.
        </p>
        <ul className={styles.tokens}>
          {SEMANTIC_TOKENS.map(([token, job]) => (
            <li key={token} className={styles.token}>
              <span className={styles.chip} style={{ background: `var(${token})` }} />
              <span>
                <code>{token}</code>
                <span className={styles.job}>{job}</span>
              </span>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel as="article" id="type-and-space" className={styles.foundation}>
        <h3 className={styles.foundationTitle}>Type and spacing</h3>
        <p className={styles.sansSample}>Inter: body text and big titles</p>
        <p className="mono-label">Space Mono · the .mono-label class · Move 11 · Game over</p>
        <p>
          Fonts are self-hosted with <code>@fontsource</code>, so no request goes to Google. The
          spacing scale is six steps on a 4px base; using only these keeps gaps consistent.
        </p>
        <ul className={styles.spacing}>
          {SPACING.map((step) => (
            <li key={step}>
              <span className={styles.spaceBar} style={{ width: `var(--space-${step})` }} />
              <code>--space-{step}</code>
            </li>
          ))}
        </ul>
      </Panel>
    </Section>
  );
}

// ---- Building blocks ------------------------------------------------------

function BuildingBlocks() {
  return (
    <Section
      id="building-blocks"
      title="Building blocks"
      intro="The small, generic pieces. None of them knows anything about games."
    >
      <Specimen
        id="sign-card"
        name="SignCard"
        file="components/SignCard.jsx"
        summary="The black sign with the thin white rule near the top. The header, footer, hero, cards and status card are all SignCards."
        concept={{
          label: "Polymorphic components (the `as` prop) and passing JSX as children",
          href: "https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children",
        }}
        props={[
          ["as", "element or component to render: \"div\" (default), \"header\", Link..."],
          ["className", "extra classes, added after the sign's own"],
          ["children", "the contents"],
          ["...rest", "anything else (role, href, aria-*) goes straight to the element"],
        ]}
        notes={
          <p>
            The white rule is a <code>::before</code> pseudo-element, so every sign gets it with no
            extra markup. <code>as</code> is renamed to <code>Element</code> because JSX treats
            lowercase names as HTML tags.
          </p>
        }
      >
        <SignCard className={styles.demoSign}>
          <p className="mono-label">Now boarding</p>
          <p className={styles.demoSignTitle}>A sign</p>
        </SignCard>
        <SignCard as="a" href="#sign-card" className={styles.demoSign}>
          <p className="mono-label">as=&quot;a&quot;</p>
          <p className={styles.demoSignTitle}>A link that looks the same</p>
        </SignCard>
      </Specimen>

      <Specimen
        id="panel"
        name="Panel"
        file="components/Panel.jsx"
        summary="The light counterpart to SignCard: surface colour with a thin border. The stage, layer maps and every entry on this page are Panels."
        concept={{
          label: "Semantic tokens: --surface, --surface-text, --surface-border",
          href: "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties",
        }}
        props={[
          ["as", "same as SignCard"],
          ["className", "extra classes"],
        ]}
      >
        <Panel className={styles.demoPanel}>A panel on the page background.</Panel>
      </Specimen>

      <Specimen
        id="button"
        name="Button"
        file="components/Button.jsx"
        summary="Three looks. With a to prop it renders a router Link; without one, a real <button>."
        concept={{
          label: "Links go somewhere, buttons do something",
          href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#accessibility",
        }}
        props={[
          ["variant", "\"filled\" (red, default), \"outline\", or \"white\" (for black signs)"],
          ["to", "a path: renders a Link instead of a button"],
          ["...rest", "onClick, disabled, aria-* and so on"],
        ]}
        notes={
          <p>
            A link styled as a button keeps link behaviour: middle-click, &quot;open in new
            tab&quot;, and the URL in the status bar. A <code>&lt;div onClick&gt;</code> would get
            none of that, and keyboards couldn&apos;t reach it.
          </p>
        }
      >
        <Button>Filled</Button>
        <Button variant="outline">Outline</Button>
        <SignCard className={styles.demoInlineSign}>
          <Button variant="white" to="/">
            White, as a link
          </Button>
        </SignCard>
      </Specimen>

      <Specimen
        id="toggle-button"
        name="ToggleButton"
        file="components/ToggleButton.jsx"
        summary="An on/off button: outlined when off, filled when on. Used for Rotate, Spread layers, 2D view and Sound."
        concept={{
          label: "aria-pressed (the WAI-ARIA toggle button pattern)",
          href: "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
        }}
        props={[
          ["pressed", "true when on"],
          ["onClick", "called on click; the parent owns the state"],
          ["disabled", "faded and not clickable"],
        ]}
        notes={
          <p>
            The CSS styles the &quot;on&quot; look with <code>[aria-pressed=&quot;true&quot;]</code>,
            the same attribute screen readers announce. Because one value drives both, what you
            see and what&apos;s announced can&apos;t disagree.
          </p>
        }
      >
        <ToggleDemo />
      </Specimen>

      <Specimen
        id="bullet"
        name="Bullet"
        file="components/Bullet.jsx"
        summary="The round line bullet with a week number. Its colour comes from the week's place in the nine-colour cycle, so week 10 is red again."
        concept={{
          label: "Setting CSS custom properties from JavaScript (inline style)",
          href: "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties#values_in_javascript",
        }}
        props={[
          ["week", "positive whole number"],
          ["size", "diameter in px (default 32)"],
        ]}
        notes={
          <p>
            Visually it&apos;s just &quot;01&quot;, so a <code>.visually-hidden</code>{" "}
            &quot;Week&quot; is added for screen readers.
          </p>
        }
      >
        {Array.from({ length: 10 }, (_, i) => (
          <Bullet key={i} week={i + 1} />
        ))}
      </Specimen>

      <Specimen
        id="color-stripe"
        name="ColorStripe"
        file="components/ColorStripe.jsx"
        summary="Nine equal segments, one per line colour, under the header."
        concept={{
          label: "aria-hidden for pure decoration",
          href: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-hidden",
        }}
      >
        <div className={styles.wide}>
          <ColorStripe />
        </div>
      </Specimen>

      <Specimen
        id="notice"
        name="Notice"
        file="components/Notice.jsx"
        summary="The yellow &quot;service change&quot; box for announcements and tips."
        concept={{
          label: "The <aside> element: content related to, but not part of, the main flow",
          href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/aside",
        }}
        props={[
          ["label", "small mono heading"],
          ["children", "the message"],
        ]}
      >
        <Notice label="Service change">
          New games every week. Next stop: <strong>Fibonacci 2048</strong>.
        </Notice>
      </Specimen>
    </Section>
  );
}

function ToggleDemo() {
  const [on, setOn] = useState(true);
  return (
    <>
      <ToggleButton pressed={on} onClick={() => setOn((value) => !value)}>
        Click me
      </ToggleButton>
      <ToggleButton pressed={false} disabled>
        Disabled
      </ToggleButton>
      <code className={styles.state}>aria-pressed=&quot;{String(on)}&quot;</code>
    </>
  );
}

// ---- Signs and data -------------------------------------------------------

// A small sample game for the LayerMaps demo: X has the bottom row of the
// bottom layer (indexes 0–3), O has a few scattered cells.
const SAMPLE_BOARD = Array.from({ length: 64 }, (_, i) => {
  if (i <= 3) return "X";
  if ([21, 26, 42, 63].includes(i)) return "O";
  return null;
});

function Signs() {
  return (
    <Section
      id="signs"
      title="Signs and data"
      intro="Components that show information: what's coming, what's happening, where the marks are."
    >
      <Specimen
        id="countdown-clock"
        name="CountdownClock"
        file="components/CountdownClock.jsx"
        summary="The amber platform clock on the homepage: a title and rows of bullet, name and ETA."
        concept={{
          label: "Ordered lists and labelled sections for screen readers",
          href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ol",
        }}
        props={[
          ["title", "heading, also the section's accessible name"],
          ["rows", "[{ id, label, value, week?, highlight? }]"],
        ]}
        notes={
          <p>
            It&apos;s an <code>&lt;ol&gt;</code> because the order means something (soonest
            first). The ETAs come from <code>etaLabel()</code> in <code>data/schedule.js</code>,
            which is unit tested.
          </p>
        }
      >
        <div className={styles.narrow}>
          <CountdownClock
            title="Next releases / ETA"
            rows={[
              { id: "a", week: 1, label: "3D Tic-Tac-Toe", value: "NOW", highlight: true },
              { id: "b", week: 2, label: "Fibonacci 2048", value: "5 DAYS" },
              { id: "c", week: 3, label: "Two-Snake Snake", value: "12 DAYS" },
            ]}
          />
        </div>
      </Specimen>

      <Specimen
        id="ticker"
        name="Ticker"
        file="components/Ticker.jsx"
        summary="The scrolling LED strip on the homepage. Messages loop forever right to left."
        concept={{
          label: "WCAG 2.2.2 Pause, Stop, Hide and prefers-reduced-motion",
          href: "https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html",
        }}
        props={[["messages", "array of strings"]]}
        notes={
          <>
            <p>
              The seamless loop: two identical copies sit side by side, and the animation slides
              the pair left by exactly one copy&apos;s width, then jumps back. At that moment copy
              two is exactly where copy one started, so the jump is invisible.
            </p>
            <p>
              Anything that moves for more than 5 seconds needs a way to stop it, hence the pause
              button. It also stops on hover and focus, and stays still when the OS asks for
              reduced motion.
            </p>
          </>
        }
      >
        <div className={styles.wide}>
          <Ticker
            messages={[
              "This is the real Ticker component",
              "Hover or press pause to stop it",
              "A new game every week",
            ]}
          />
        </div>
      </Specimen>

      <Specimen
        id="status-card"
        name="StatusCard"
        file="pages/game/StatusCard.jsx"
        summary="The game page's &quot;whose turn / who won&quot; sign, with a shaded sphere in the player's colour."
        concept={{
          label: "Live regions: role=\"status\"",
          href: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/status_role",
        }}
        props={[
          ["label", "small line, e.g. \"Move 11 · Game over\""],
          ["title", "the big status"],
          ["detail", "one short sentence"],
          ["sphereColor", "optional CSS colour for the sphere icon"],
        ]}
        notes={
          <p>
            <code>role=&quot;status&quot;</code> makes screen readers announce changes politely,
            after whatever they&apos;re reading, so a blind player hears &quot;Orange wins&quot;
            without having to go looking for it.
          </p>
        }
      >
        <div className={styles.narrow}>
          <StatusCard
            label="Move 11 · Game over"
            title="Orange wins"
            detail="Four in a row down the middle column."
            sphereColor="var(--line-orange)"
          />
        </div>
      </Specimen>

      <Specimen
        id="layer-maps"
        name="LayerMaps"
        file="pages/game/LayerMaps.jsx"
        summary="A flat view of every layer of the cube. It only draws: give it a board and it renders it."
        concept={{
          label: "Presentational components, and flattening 3D coordinates into an array",
          href: "https://react.dev/learn/keeping-components-pure",
        }}
        props={[
          ["board", "flat array of \"X\" | \"O\" | null, length size³"],
          ["size", "cells per side (4)"],
          ["highlighted", "indexes to tint, e.g. the winning line"],
          ["colors", "{ X, O } CSS colours for the dots"],
        ]}
        notes={
          <p>
            Index = <code>z·size² + y·size + x</code>, the same formula as{" "}
            <code>toIndex()</code> in the game&apos;s logic, so layer <code>z</code> is one slice
            of the array. The column count comes from a <code>--size</code> custom property, so
            the same CSS would draw a 3×3 or 5×5 board.
          </p>
        }
      >
        <div className={styles.narrow}>
          <LayerMaps
            board={SAMPLE_BOARD}
            size={4}
            highlighted={[0, 1, 2, 3]}
            colors={{ X: "var(--line-blue)", O: "var(--line-orange)" }}
          />
        </div>
      </Specimen>

      <Specimen
        id="stage"
        name="Stage"
        file="pages/game/Stage.jsx"
        summary="The panel a game lives in. The game is passed as children and fills it; the label, toggles and hint float on top."
        concept={{
          label: "Slots via children, with fallback content",
          href: "https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children",
        }}
        props={[
          ["label", "small text, top-left"],
          ["hint", "small text, bottom-right"],
          ["toggles", "[{ id, label, pressed, disabled? }]"],
          ["onToggle", "called with the toggle's id"],
          ["children", "the game; a placeholder shows when there isn't one"],
        ]}
        notes={
          <p>
            Toggles sit top-right on desktop, where you see them without scrolling, and move to the
            bottom on phones, within thumb reach. Same markup, different CSS.
          </p>
        }
      >
        <StageDemo />
      </Specimen>
    </Section>
  );
}

function StageDemo() {
  const [spread, setSpread] = useState(false);
  return (
    <div className={styles.stageDemo}>
      <Stage
        label="4 × 4 × 4 cube · drag to rotate"
        hint="No game passed in, so the placeholder shows"
        toggles={[{ id: "spread", label: "Spread layers", pressed: spread }]}
        onToggle={() => setSpread((value) => !value)}
      />
    </div>
  );
}

// ---- Overlays -------------------------------------------------------------

function Overlays() {
  return (
    <Section
      id="overlays"
      title="Overlays"
      intro="Things that appear above the page. Both lean on built-in browser features instead of hand-written open/close logic."
    >
      <Specimen
        id="dialog"
        name="Dialog"
        file="components/Dialog.jsx"
        summary="A modal on the browser's <dialog> element. The game's Rules use it."
        concept={{
          label: "<dialog> and showModal()",
          href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog",
        }}
        props={[
          ["open", "whether it's showing"],
          ["onClose", "called however it closed: ✕, Esc, or a click outside"],
          ["title", "heading"],
          ["children", "the body"],
        ]}
        notes={
          <p>
            <code>showModal()</code> makes everything behind it inert, keeps keyboard focus inside,
            and closes on Esc, all for free. A dialog is opened by calling a method, not by setting
            a prop, so a <code>useEffect</code> keeps it in step with React&apos;s{" "}
            <code>open</code> state (see React&apos;s &quot;Synchronizing with Effects&quot;).
          </p>
        }
      >
        <DialogDemo />
      </Specimen>

      <Specimen
        id="settings-menu"
        name="SettingsMenu"
        file="components/SettingsMenu.jsx"
        summary="The gear in every header: theme (System / Light / Dark) and high contrast. It's in the header of this page; try it."
        concept={{
          label: "The Popover API (popover and popovertarget)",
          href: "https://developer.mozilla.org/en-US/docs/Web/API/Popover_API",
        }}
        notes={
          <>
            <p>
              <code>popover=&quot;auto&quot;</code> gives click-outside and Esc to close, and draws
              the menu above everything else, with no open/closed state in React at all.
            </p>
            <p>
              The theme radios are grouped in a <code>&lt;fieldset&gt;</code> with a{" "}
              <code>&lt;legend&gt;</code>, so screen readers say &quot;Theme&quot; with each
              option. Choices are saved to <code>localStorage</code> inside try/catch, because
              some private windows block it.
            </p>
          </>
        }
      >
        <p>
          SignHeader adds this to every header automatically, so it isn&apos;t repeated here. Open
          the gear at the top of this page (or in the SignHeader demo below) and watch the
          foundations swatches change.
        </p>
      </Specimen>
    </Section>
  );
}

function DialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open a dialog</Button>
      <Dialog open={open} onClose={() => setOpen(false)} title="A real Dialog">
        <p>
          Press Esc, click the ✕, or click the dimmed area outside. Tab around: focus stays in
          here until it closes.
        </p>
      </Dialog>
    </>
  );
}

// ---- Page chrome ----------------------------------------------------------

function Chrome() {
  return (
    <Section
      id="chrome"
      title="Page chrome"
      intro="The frame around every page: header, footer, and the decoration on the 404 and coming-soon stops."
    >
      <Specimen
        id="sign-header"
        name="SignHeader"
        file="components/SignHeader.jsx"
        summary="The black header sign plus the colour stripe. Pages fill two slots; Settings is always added on the right."
        concept={{
          label: "Named slots: passing JSX through props other than children",
          href: "https://react.dev/learn/passing-props-to-a-component",
        }}
        props={[
          ["start", "left side (logo, back link, title)"],
          ["end", "right side (nav, buttons)"],
        ]}
        notes={
          <p>
            The header at the top of this page is one. The homepage puts the logo and nav in it;
            the game page puts the back link, bullet, Rules and Sound.
          </p>
        }
      >
        <div className={styles.wide}>
          <SignHeader start={<strong>start slot</strong>} end={<span>end slot</span>} />
        </div>
      </Specimen>

      <Specimen
        id="footer"
        name="Footer and BottomDock"
        file="components/Footer.jsx, components/BottomDock.jsx"
        summary="The GitHub sign, and the dock that pins it (plus the ticker on the homepage) to the bottom of the screen."
        concept={{
          label: "position: sticky vs fixed",
          href: "https://developer.mozilla.org/en-US/docs/Web/CSS/position#sticky_positioning",
        }}
        props={[["ticker (BottomDock)", "show the ticker too; only the homepage sets it"]]}
        notes={
          <p>
            Sticky, not fixed: a fixed element leaves the page flow, so the last part of the page
            would hide underneath it. A sticky one keeps its space in the flow but sticks to the
            bottom edge while you scroll. The real dock is at the bottom of this page.
          </p>
        }
      >
        <div className={styles.wide}>
          <Footer />
        </div>
      </Specimen>

      <Specimen
        id="train"
        name="Train"
        file="components/Train.jsx"
        summary="The subway car that rolls past on the 404 and coming-soon pages, because that stop doesn't exist."
        concept={{
          label: "Container query units (cqw) and CSS keyframes",
          href: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_size_and_style_queries#container_query_length_units",
        }}
        notes={
          <p>
            The track is a size container, so <code>100cqw</code> means &quot;the track&apos;s full
            width&quot;. A percentage in <code>translateX</code> would mean the train&apos;s own
            width instead. With reduced motion on, the train parks in the middle.
          </p>
        }
      >
        <div className={styles.wide}>
          <Train />
        </div>
      </Specimen>
    </Section>
  );
}
