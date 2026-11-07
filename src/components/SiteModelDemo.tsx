"use client";

import { useEffect, useRef, useState, type DetailedHTMLProps, type HTMLAttributes } from "react";
import type { Lang } from "@/lib/i18n";

/**
 * 3D site viewer for the developer case study. The projects are fictional; the models are real
 * photogrammetry scans by third parties (CC BY 4.0), credited under the viewer. It shows what the
 * developer sees, never how the client's models are produced.
 */

type ModelViewerProps = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  src: string;
  alt: string;
  "camera-controls"?: boolean;
  "auto-rotate"?: boolean;
  "auto-rotate-delay"?: string;
  "rotation-per-second"?: string;
  "interaction-prompt"?: string;
  "disable-zoom"?: boolean;
  "touch-action"?: string;
  "camera-orbit"?: string;
  "min-camera-orbit"?: string;
  "max-camera-orbit"?: string;
  "environment-image"?: string;
  "shadow-intensity"?: string;
  "shadow-softness"?: string;
  exposure?: string;
  loading?: string;
};

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerProps;
    }
  }
}

type Project = {
  key: string;
  name: string;
  place: string;
  stage: { cs: string; en: string };
  updated: { cs: string; en: string };
  by: { cs: string; en: string };
  progress: number;
  model: string;
  orbit: string;
  /** Flat scans have no back side, so they only sway within a range instead of spinning. */
  spin: boolean;
  minOrbit?: string;
  maxOrbit?: string;
  credit: { title: string; author: string; url: string };
};

const PROJECTS: Project[] = [
  {
    key: "namesti",
    name: "Dům Na Náměstí 7",
    place: "Znojmo",
    stage: { cs: "Před rekonstrukcí · střecha a fasáda", en: "Before renovation · roof and facade" },
    updated: { cs: "dnes 14:20", en: "today 2:20 pm" },
    by: { cs: "stavbyvedoucí", en: "site manager" },
    progress: 0.15,
    model: "/models/scans/townhouse.glb",
    orbit: "0deg 70deg 82%",
    spin: true,
    credit: { title: "Lábasház, Sopron, Hungary", author: "Miklosh02", url: "https://zenodo.org/records/10309670" },
  },
  {
    key: "statek",
    name: "Statek Dolní Lhota",
    place: "Vysočina",
    stage: { cs: "Prověrka před koupí · stav střechy", en: "Pre-purchase check · roof condition" },
    updated: { cs: "včera 11:40", en: "yesterday 11:40 am" },
    by: { cs: "technický dozor", en: "site supervisor" },
    progress: 0.4,
    model: "/models/scans/farmhouse.glb",
    orbit: "30deg 62deg 68%",
    spin: true,
    credit: { title: "Abandonned farmhouse", author: "sr-prod", url: "https://zenodo.org/records/10353101" },
  },
  {
    key: "husova",
    name: "Oprava fasády Husova 12",
    place: "Olomouc",
    stage: { cs: "Oprava uliční fasády", en: "Street facade repair" },
    updated: { cs: "včera 16:05", en: "yesterday 4:05 pm" },
    by: { cs: "technický dozor", en: "site supervisor" },
    progress: 0.35,
    model: "/models/scans/facade.glb",
    orbit: "0deg 82deg 70%",
    spin: false,
    minOrbit: "-40deg 60deg auto",
    maxOrbit: "40deg 95deg auto",
    credit: { title: "Old French House Facade", author: "3DSCANFR", url: "https://zenodo.org/records/10244156" },
  },
];

/** The scans are meshopt-compressed; model-viewer decodes them once this script has loaded. */
const MESHOPT_READY_SCRIPT = "/models/meshopt-ready.js";

const ROTATE_MS = 12000;
/** With no download progress by then, the visitor gets a retry instead of an endless 0 %. */
const STALL_MS = 15000;

export default function SiteModelDemo({ lang }: { lang: Lang }) {
  const isEn = lang === "en";
  const rootRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const [visible, setVisible] = useState(false);
  const [libraryReady, setLibraryReady] = useState(false);
  const [loaded, setLoaded] = useState<{ key: string; share: number }>({ key: "", share: 0 });
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const project = PROJECTS[index];
  const share = loaded.key === project.key ? loaded.share : 0;
  const ready = share >= 1;

  // The viewer and its three.js weigh several hundred kB, so they load only near the section
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "600px 0px" });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || libraryReady) return;
    let cancelled = false;
    const w = window as unknown as { ModelViewerElement?: Record<string, unknown> };
    w.ModelViewerElement = { ...w.ModelViewerElement, meshoptDecoderLocation: MESHOPT_READY_SCRIPT };
    // The first model downloads while the viewer library loads; the viewer then gets it from the cache
    fetch(PROJECTS[0].model).catch(() => undefined);
    import("@google/model-viewer")
      .then(() => {
        if (!cancelled) setLibraryReady(true);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [visible, libraryReady, attempt]);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    const key = project.key;
    const onProgress = (event: Event) => setLoaded({ key, share: (event as CustomEvent<{ totalProgress: number }>).detail.totalProgress });
    const onError = () => setFailed(true);
    viewer.addEventListener("progress", onProgress);
    viewer.addEventListener("error", onError);
    return () => {
      viewer.removeEventListener("progress", onProgress);
      viewer.removeEventListener("error", onError);
    };
  }, [libraryReady, project.key, attempt]);

  useEffect(() => {
    if (!visible || ready || failed || share > 0) return;
    const timer = window.setTimeout(() => setFailed(true), STALL_MS);
    return () => window.clearTimeout(timer);
  }, [visible, ready, failed, share, project.key, attempt]);

  // Moves on only once the current model is shown, so a slow connection never restarts a download
  useEffect(() => {
    if (touched || !visible || !ready || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % PROJECTS.length);
    }, ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [touched, visible, ready, index]);

  // On phones the list is a horizontal row; keep the selected item in view without moving the page
  useEffect(() => {
    const list = rootRef.current?.querySelector<HTMLElement>(".sm-list");
    const active = list?.querySelector<HTMLElement>(".sm-item.is-active");
    if (!list || !active || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: active.offsetLeft - list.offsetLeft - 12, behavior: "smooth" });
  }, [index]);

  const pick = (next: number) => {
    setTouched(true);
    setFailed(false);
    setIndex(next);
  };

  const retry = () => {
    setTouched(true);
    setFailed(false);
    setLoaded({ key: "", share: 0 });
    setAttempt((current) => current + 1);
  };

  const text = (value: { cs: string; en: string }) => (isEn ? value.en : value.cs);

  return (
    <div className="sd sm" ref={rootRef}>
      <div className="sd-window">
        <div className="sd-bar">
          <span className="sd-bar-title">{isEn ? "Projects · site view" : "Projekty · stav stavby"}</span>
          <span className="sm-sample">{isEn ? "Sample · fictional projects" : "Ukázka · fiktivní projekty"}</span>
        </div>
        <div className="sm-body">
          <div className="sm-list hide-scrollbar" role="tablist" aria-label={isEn ? "Projects" : "Projekty"}>
            {PROJECTS.map((item, i) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={i === index}
                className={i === index ? "sm-item is-active" : "sm-item"}
                onClick={() => pick(i)}
              >
                <span className="sm-pin" aria-hidden="true" />
                <span className="sm-item-text">
                  <b>{item.name}</b>
                  <small>{item.place} · {text(item.stage)}</small>
                </span>
              </button>
            ))}
          </div>
          <div className="sm-view" onPointerDown={() => setTouched(true)}>
            <div className="sm-overlay">
              <span className={ready ? "sm-state is-ready" : failed ? "sm-state is-failed" : "sm-state"} role="status">
                <i aria-hidden="true" />
                {ready
                  ? isEn ? "Model up to date · drag to rotate" : "Model je aktuální · tažením otočíte"
                  : failed
                    ? isEn ? "The model did not load" : "Model se nepodařilo načíst"
                    : `${isEn ? "Loading the model" : "Načítám model"} ${Math.round(share * 100)} %`}
              </span>
              {failed && !ready && (
                <button type="button" className="sm-retry" onClick={retry}>
                  {isEn ? "Try again" : "Zkusit znovu"}
                </button>
              )}
            </div>
            {libraryReady ? (
              <model-viewer
                ref={viewerRef}
                key={`${project.key}-${attempt}`}
                className="sm-model-viewer"
                src={project.model}
                alt={isEn ? `3D scan shown for ${project.name}` : `3D sken zobrazený u projektu ${project.name}`}
                camera-controls
                auto-rotate={project.spin}
                auto-rotate-delay="0"
                rotation-per-second="10deg"
                interaction-prompt="none"
                disable-zoom
                touch-action="pan-y"
                camera-orbit={project.orbit}
                min-camera-orbit={project.minOrbit}
                max-camera-orbit={project.maxOrbit}
                environment-image="neutral"
                shadow-intensity="1"
                shadow-softness="0.9"
                exposure="1.05"
                loading="eager"
              />
            ) : (
              <div className="sm-model-viewer" aria-hidden="true" />
            )}
          </div>
          <dl className="sm-info" key={project.key}>
            <div className="sm-info-head">
              <dt className="sr-only">{isEn ? "Project" : "Projekt"}</dt>
              <dd>
                <b>{project.name}</b>
                <small>{project.place}</small>
              </dd>
            </div>
            <div>
              <dt>{isEn ? "Current stage" : "Aktuální etapa"}</dt>
              <dd>{text(project.stage)}</dd>
            </div>
            <div>
              <dt>{isEn ? "Stage progress" : "Postup etapy"}</dt>
              <dd>
                <span className="sm-bar" aria-hidden="true">
                  <span style={{ transform: `scaleX(${project.progress})` }} />
                </span>
                {Math.round(project.progress * 100)} %
              </dd>
            </div>
            <div>
              <dt>{isEn ? "Last photos" : "Poslední fotky"}</dt>
              <dd>{text(project.updated)}</dd>
            </div>
            <div>
              <dt>{isEn ? "Taken by" : "Nafotil"}</dt>
              <dd>{text(project.by)}</dd>
            </div>
            <div className="sm-credit">
              {isEn ? "Sample 3D scan" : "Ukázkový 3D sken"}:{" "}
              <a href={project.credit.url} target="_blank" rel="noopener noreferrer">
                {project.credit.title}
              </a>{" "}
              · {project.credit.author} ·{" "}
              <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">
                CC BY 4.0
              </a>
              {isEn ? ", simplified for the web" : ", zjednodušeno pro web"}
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
