import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { hasResume, siteConfig } from "@/data/siteConfig";
import { Compare } from "./compare";
import styles from "./designer.module.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata: Metadata = {
  title: "Design | NSA Raiyyan",
  description: "Apps and websites for Oasis, APOGEE, Team Anant and the student portal at BITS Pilani.",
};

type Shot = { file: string; alt: string };

const src = (file: string) => `/designer/${file}.webp`;

const oasisApp: Shot[] = [
  { file: "oasis-app-food", alt: "Food stalls, each with its brand colour and the lawn it is on" },
  { file: "oasis-app-split", alt: "Splitting a food bill evenly between six people" },
  { file: "oasis-app-events", alt: "Events list with a day picker along the bottom" },
  { file: "oasis-app-bollynite", alt: "Bolly Nite show page with Papon and Zaeden" },
  { file: "oasis-app-wallet", alt: "Wallet with balance, add money, send money and transactions" },
  { file: "oasis-app-n2o", alt: "N2O comedy night ticket page" },
  { file: "oasis-app-merch", alt: "Merch page with a hoodie and a buy button" },
  { file: "oasis-app-login", alt: "Login screen over photos from earlier festivals" },
];

const apogeeApp: Shot[] = [
  { file: "apogee-app-home", alt: "Home screen with a D-pad and two round buttons underneath" },
  { file: "apogee-app-food", alt: "Food stalls, with Orders, Stalls and Cart as console buttons" },
  { file: "apogee-app-show-sachin-jigar", alt: "Sachin-Jigar show page with a green LCD strip underneath" },
  { file: "apogee-app-orders", alt: "Orders with pending, preparing, completed and ready states" },
  { file: "apogee-app-merch", alt: "Merch page with a T-shirt on a pixel sky" },
  { file: "apogee-app-menu", alt: "A stall menu with the running total" },
  { file: "apogee-app-show-asees-kaur", alt: "Asees Kaur and Raga show page" },
  { file: "apogee-app-show-darzi", alt: "Darzi show page" },
  { file: "apogee-app-show-n2o", alt: "Comedy night show page" },
];

const steps = [
  ["Write down the need.", "Who is it for, what must it do, and what can we build before the fest starts?"],
  ["Plan the flow.", "Opening the app to collecting your food, step by step, before anything has a colour."],
  ["Collect too much.", "Pinterest, Behance, live sites. Mostly posters, album covers and manga, because other apps make you draw other apps."],
  ["Cut it to about ten.", "If I can’t say what a reference is there to solve, it goes."],
  ["Take parts, not wholes.", "A tile shape from one, a texture from another, the type from a third."],
  ["Draft side by side.", "Different ideas next to each other, not one idea in different colours."],
  ["Review the whole flow.", "With the team, screen after screen. This is where spacing and missing states show up."],
  ["Finish it.", "Empty, pending and cancelled states, then handoff to the developers."],
];

function Phones({ shots, size, label }: { shots: Shot[]; size: [number, number]; label: string }) {
  return (
    <ul className={styles.phones} tabIndex={0} aria-label={label}>
      {shots.map(({ file, alt }) => (
        <li key={file}>
          <Image src={src(file)} alt={alt} width={size[0]} height={size[1]} sizes="(min-width: 800px) 290px, 62vw" />
        </li>
      ))}
    </ul>
  );
}

function Screen({ file, alt, size = [1920, 1080], className }: Shot & { size?: [number, number]; className?: string }) {
  return (
    <Image className={className} src={src(file)} alt={alt} width={size[0]} height={size[1]} sizes="(min-width: 1400px) 1300px, 94vw" />
  );
}

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export default function DesignerPage() {
  return (
    <main className={`${archivo.variable} ${styles.page}`}>
      <header className={styles.top}>
        <Link href="/">Raiyyan</Link>
        <nav aria-label="Page">
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          {hasResume && <Link href="/resume">Résumé</Link>}
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className={styles.hero}>
        <h1>I design the apps and websites for Oasis and APOGEE, the two big fests at BITS Pilani.</h1>
        <p>
          For a few days a year, thousands of people use them to find a stage, order food and split the bill.
          I also lead design at the Product Design Club.
        </p>
      </section>

      <Image
        className={styles.heroImage}
        src={src("oasis-web-landing")}
        alt="Oasis ’25 website: a samurai looks across a lake at a snow-capped mountain at sunset"
        width={1920}
        height={1080}
        sizes="100vw"
        priority
      />

      <div id="work">
        <section className={`${styles.room} ${styles.oasis}`} aria-labelledby="oasis-app">
          <div className={styles.split}>
            <div className={styles.copy}>
              <h2 id="oasis-app">Oasis ’25 app</h2>
              <p>
                The theme was Whispers of Edo, so the home screen is a manga page. The panels are slanted, and each one opens a part of the fest.
              </p>
              <p>
                The headliner gets the biggest panel. Shows, wallet and food share one row below it. On the food and events pages, the selected tab is a pagoda.
              </p>
              <p>
                You can order from a stall, pay from the wallet and split the bill with everyone who ate.
              </p>
              <p className={styles.links}>
                <Out href="https://play.google.com/store/apps/details?id=com.dvm.oasis2025rn&hl=en_IN">Google Play</Out>
                <Out href="https://www.figma.com/design/quPRzwNDt2DDf3wN1VpCxG/Oasis-App--25?node-id=2229-1147">Figma file</Out>
              </p>
            </div>
            <Image
              className={styles.leadPhone}
              src={src("oasis-app-home")}
              alt="Oasis app home screen laid out like a manga page, with panels for merch, events, shows, wallet, food and gallery"
              width={786}
              height={1704}
              sizes="(min-width: 800px) 400px, 80vw"
            />
          </div>
          <Phones shots={oasisApp} size={[786, 1704]} label="More Oasis app screens, scrolls sideways" />
        </section>

        <section className={`${styles.room} ${styles.console}`} aria-labelledby="apogee-app">
          <div className={styles.wideCopy}>
            <h2 id="apogee-app">APOGEE ’26 app</h2>
            <div>
              <p>
                APOGEE is the tech fest, so the phone became a handheld console. The bottom third of every screen is
                hardware, and it changes with what you’re doing.
              </p>
              <p>
                On the home screen it’s a D-pad. In food it turns into three buttons for orders, stalls and cart. On a
                show it’s a green LCD strip with the name of the night.
              </p>
              <p className={styles.links}>
                <Out href="https://play.google.com/store/apps/details?id=org.bitsdvm.apogee2026&hl=en_IN">Google Play</Out>
                <Out href="https://www.figma.com/design/LFGYOJfI64TPpoccqIgqwR/APOGEE--26-APP?node-id=45-112">Figma file</Out>
              </p>
            </div>
          </div>
          <Phones shots={apogeeApp} size={[430, 932]} label="APOGEE app screens, scrolls sideways" />
        </section>

        <section className={`${styles.room} ${styles.edo}`} aria-labelledby="oasis-web">
          <div className={styles.wideCopy}>
            <h2 id="oasis-web">Oasis ’25 website</h2>
            <div>
              <p>
                Same theme, more room. Each page borrows a different object: event categories open like a fan, the menu
                is a dragon, and contacts hang on a wooden wall like notes.
              </p>
              <p>
                In the landing page draft, the links sat on a cloud and the countdown was a flip clock. By review both were gone, and the painting had more room. Drag the line to see it.
              </p>
            </div>
          </div>
          <Compare
            name="Compare the landing page draft with the reviewed version"
            ratio="16 / 9"
            before={{ src: src("process-landing-draft"), alt: "Draft landing page with a cloud behind the links and a flip-clock countdown", label: "Draft" }}
            after={{ src: src("process-landing-review"), alt: "Reviewed landing page with plain links and a lighter countdown", label: "After review" }}
          />
          <div className={styles.pair}>
            <Screen file="oasis-web-categories" alt="Event categories arranged as the folds of a fan" />
            <Screen file="oasis-web-menu" alt="Menu where each link is a cloud along a dragon’s body" />
            <Screen file="oasis-web-contact" alt="Contact cards hanging from red thread on a wooden wall" />
            <Screen file="oasis-web-registration" alt="Registration form in front of a black pagoda skyline" />
          </div>
        </section>

        <section className={`${styles.room} ${styles.neon}`} aria-labelledby="apogee-web">
          <Screen file="apogee-web-register" alt="APOGEE registration page with a cyberpunk helmet in front of the year 2026" />
          <div className={styles.wideCopy}>
            <h2 id="apogee-web">APOGEE ’26 website</h2>
            <p>
              Cyberpunk, but you still have to register. One helmet, one yellow, and a form that asks for a few things at
              a time. The loading screen is a fake terminal that boots the fest and credits the team while you wait.
            </p>
          </div>
          <div className={styles.pair}>
            <Screen file="apogee-web-preloader" alt="Loading screen styled as a terminal booting up" />
            <Screen file="apogee-web-events" alt="Event categories as tall panels, with one opened" />
            <Screen file="apogee-web-about" alt="About page with a video frame" />
            <Screen file="apogee-web-contact" alt="Contact page with cards for each department" />
          </div>
        </section>

        <section className={`${styles.room} ${styles.swd}`} aria-labelledby="swd">
          <div className={styles.wideCopy}>
            <h2 id="swd">The student welfare portal</h2>
            <div>
              <p>
                SWD is where BITS students check dues, apply for scholarships and get train concessions. Some of its pages still say 2008 in the footer.
              </p>
              <p>
                I redrew it page by page. The menu keeps its order, so nobody has to relearn it. The scrolling lists of railway stations became two dropdowns.
              </p>
            </div>
          </div>
          <Compare
            name="Compare the old travel concession page with the redesign"
            ratio="16 / 9"
            before={{ src: src("swd-travel-old"), alt: "Old portal: green patterned background with a small form on a curled page", label: "Old portal" }}
            after={{ src: src("swd-travel-new"), alt: "Redesign: clear side menu and two dropdowns for stations", label: "My redesign" }}
          />
          <div className={styles.trio}>
            <Screen file="swd-dues-new" size={[1920, 1748]} alt="Redesigned dues page with three readable tables" />
            <Screen file="swd-scholarships-new" size={[1920, 1596]} alt="Redesigned scholarship form with parents’ details side by side" />
            <Screen file="swd-clubs-new" size={[1920, 1950]} alt="Redesigned clubs page with one card per sign-up" />
          </div>
        </section>

        <section className={`${styles.room} ${styles.space}`} aria-labelledby="anant">
          <Screen file="anant-home" alt="Team Anant home page: the logo among asteroids, with Earth and a small satellite" />
          <div className={styles.wideCopy}>
            <h2 id="anant">Team Anant</h2>
            <p>
              Team Anant is a group of undergraduates building a nanosatellite. Their site is one long scroll through space, from the mission to the papers to the people, with a small marker on the right telling you where you are.
            </p>
          </div>
          <div className={styles.pair}>
            <Screen file="anant-subsystems" alt="Subsystems page with a list on the left and details on the right" />
            <Screen file="anant-publications" alt="Published papers as a grid of cards" />
            <Screen file="anant-updates" alt="Updates as a stack of cards" />
            <Screen file="anant-contact" size={[1920, 1290]} alt="Contact form over the curve of the Earth" />
          </div>
        </section>

        <section className={`${styles.room} ${styles.farewell}`} aria-labelledby="farewell">
          <div className={styles.wideCopy}>
            <h2 id="farewell">A farewell for our seniors</h2>
            <p>
              Our department says goodbye with a website. I mocked up the seniors as a Clash of Clans village, where your
              skills are your troops, and as a playlist, where everyone is a track. The photos here are stand-ins.
            </p>
          </div>
          <div className={styles.pair}>
            <Screen file="farewell-clash" alt="Farewell page styled as Clash of Clans, with a profile card for a senior" />
            <Screen file="farewell-playlist" alt="Farewell page styled as a music player, with seniors listed as tracks" />
          </div>
        </section>
      </div>

      <section id="process" className={styles.process} aria-labelledby="process-title">
        <h2 id="process-title">How the Oasis home screen got made</h2>
        <p className={styles.lede}>
          Every project goes through the same eight steps. These boards are straight out of the Oasis app file, mess
          included.
        </p>
        <figure>
          <Screen file="process-home-drafts" size={[1800, 1164]} alt="Eight different drafts of the Oasis home screen on one canvas" />
          <figcaption>Eight home screens: neon signs, torn paper, scrolls, polaroids. The manga panels won.</figcaption>
        </figure>
        <ol>
          {steps.map(([title, body]) => (
            <li key={title}><strong>{title}</strong> {body}</li>
          ))}
        </ol>
        <div className={styles.boards}>
          <figure>
            <Screen file="process-posters" size={[1800, 1247]} alt="Reference board of posters, album covers and cut-up panel shapes" />
            <figcaption>Step 3. Posters and album covers. The slanted cut came from here.</figcaption>
          </figure>
          <figure>
            <Screen file="process-app-refs" size={[1800, 1256]} alt="Reference board of mobile app interfaces" />
            <figcaption>Step 4. App references, kept for how they work.</figcaption>
          </figure>
          <figure>
            <Screen file="process-food-review" size={[1800, 1349]} alt="Food ordering screens laid out in order for review" />
            <figcaption>Step 7. Food ordering laid end to end for review.</figcaption>
          </figure>
          <figure>
            <Screen file="process-edo-board" size={[1800, 1103]} alt="Board of kimono patterns, torii gates, pagodas, masks and lanterns" />
            <figcaption>The website started the same way: kimono patterns, torii gates, a kabuki theatre.</figcaption>
          </figure>
        </div>
        <p className={styles.links}>
          <Out href="https://www.figma.com/design/quPRzwNDt2DDf3wN1VpCxG/Oasis-App--25?node-id=40-11">Oasis app drafts in Figma</Out>
          <Out href="https://www.figma.com/design/6v9SNhpv6GcySo1lT67ehJ/Oasis-25-?node-id=439-311">Oasis website drafts in Figma</Out>
        </p>
      </section>

      <footer id="contact" className={styles.contact}>
        <h2>Need something designed?</h2>
        <p>
          I’m NSA Raiyyan, a student at BITS Pilani. At the Product Design Club I lead 12 designers and have run workshops
          for more than 50 students. I also write code, which makes handoff a shorter conversation.
        </p>
        <p className={styles.links}>
          <a href={`mailto:${siteConfig.contactEmail}`}>Email me</a>
          <Out href={siteConfig.socials.linkedin}>LinkedIn</Out>
          {hasResume && <Link href="/resume">Résumé</Link>}
          <Link href="/">Developer side</Link>
        </p>
      </footer>
    </main>
  );
}
