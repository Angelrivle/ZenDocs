import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ImageIcon,
  Layers,
  Sliders,
  Sparkles,
  Target,
  Variable,
} from 'lucide-react';
import { DiscordIcon, GithubIcon } from '@/components/BrandIcons';

interface PluginCard {
  name: string;
  tag: string;
  description: string;
  href: string;
  image?: string; // Ejemplo: "/images/zencustomitems.png"
}

const featuredPlugins: PluginCard[] = [
  {
    name: 'ZenCustomItems',
    tag: 'Items & Editor Web',
    description:
      'Crea ítems personalizados con habilidades, sets de armadura, maestrías y editor web integrado.',
    href: '/docs/zencustomitems',
  },
  {
    name: 'ZenEnchants',
    tag: 'Encantamientos',
    description:
      'Motor modular con más de 185 efectos, tipos configurables, rarezas y guías interactivas.',
    href: '/docs/zenenchants',
  },
  {
    name: 'ZenEconomy',
    tag: 'Economía v2.0',
    description:
      'Multidivisa con ledger de auditoría, cheques físicos anti-dupe, pagos offline y sync en red.',
    href: '/docs/zeneconomy',
  },
  {
    name: 'ZenBlockRegen',
    tag: 'Minería & Regiones',
    description:
      'Regeneración de bloques, minas cuboides automáticas, Breaking Power y bloques de acción.',
    href: '/docs/zenblockregen',
  },
  {
    name: 'ZenContest',
    tag: 'Competencias',
    description:
      'Torneos periódicos estilo Jacob con brackets dinámicos, tienda de medallas e integración TAB.',
    href: '/docs/zencontest',
  },
  {
    name: 'ZenChat',
    tag: 'Comunicación',
    description:
      'Canales, burbujas TextDisplay, menciones interactivas, formatos por rango y moderación.',
    href: '/docs/zenchat',
  },
];

const coreModules = [
  {
    name: 'Efectos',
    href: '/docs/effects',
    icon: Sparkles,
  },
  {
    name: 'Condiciones',
    href: '/docs/conditions',
    icon: Sliders,
  },
  {
    name: 'Triggers',
    href: '/docs/triggers',
    icon: Target,
  },
  {
    name: 'Filtros',
    href: '/docs/filters',
    icon: Layers,
  },
  {
    name: 'Mutadores',
    href: '/docs/mutators',
    icon: Variable,
  },
];

function ImageSlot({
  src,
  alt,
  label,
  hint,
  className = '',
}: {
  src?: string;
  alt: string;
  label: string;
  hint: string;
  className?: string;
}) {
  if (src) {
    return (
      <div className={`relative w-full overflow-hidden bg-fd-muted ${className}`}>
        <Image src={src} alt={alt} fill className="object-cover" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-fd-muted/40 text-center ${className}`}
    >
      {/* Subtle architectural dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(var(--color-fd-border) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-2 px-4">
        <div className="flex size-10 items-center justify-center rounded-xl border border-fd-border bg-fd-card text-fd-muted-foreground">
          <ImageIcon className="size-4" />
        </div>
        <span className="text-xs font-medium text-fd-foreground/80">
          {label}
        </span>
        <span className="font-mono text-[11px] text-fd-muted-foreground">
          {hint}
        </span>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-fd-background text-fd-foreground selection:bg-fd-primary/20 selection:text-fd-primary">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-5 py-16 sm:px-8 md:py-24">
        {/* ========================================================= */}
        {/* 1. HERO MINIMALISTA + ESPACIO PARA IMAGEN PRINCIPAL       */}
        {/* ========================================================= */}
        <section className="flex flex-col items-center gap-12 text-center">
          <div className="flex max-w-3xl flex-col items-center gap-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card px-3.5 py-1 text-xs font-medium text-fd-muted-foreground">
              <span className="size-1.5 rounded-full bg-fd-primary" />
              <span>Ecosistema ZenSeries · Paper 1.21+</span>
            </div>

            <h1 className="text-balance text-4xl font-semibold tracking-[-0.035em] text-fd-foreground sm:text-5xl lg:text-6xl">
              Documentación técnica para plugins de{' '}
              <span className="text-fd-primary">alto rendimiento</span>
            </h1>

            <p className="max-w-xl text-balance text-base leading-relaxed text-fd-muted-foreground sm:text-lg">
              Guías de configuración, referencia del motor modular y APIs
              diseñadas para servidores modernos de Minecraft.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
              >
                <BookOpen className="size-4" />
                <span>Explorar documentación</span>
              </Link>

              <Link
                href="#plugins"
                className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-card px-5 py-2.5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
              >
                <span>Ver plugins</span>
                <ArrowRight className="size-4 text-fd-muted-foreground" />
              </Link>
            </div>
          </div>

          {/* Espacio reservado para banner / captura principal del ecosistema */}
          <div className="w-full overflow-hidden rounded-2xl border border-fd-border bg-fd-card p-2 shadow-sm">
            <ImageSlot
              alt="Vista previa del ecosistema ZenForge"
              label="Espacio para imagen o banner principal"
              hint="Recomendado 1600 × 720 · public/images/hero.png"
              className="aspect-[16/9] rounded-xl sm:aspect-[21/9]"
            />
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. PLUGINS DESTACADOS (CON ESPACIO PARA IMÁGENES)         */}
        {/* ========================================================= */}
        <section id="plugins" className="flex flex-col gap-8">
          <div className="flex flex-col justify-between gap-4 border-b border-fd-border pb-5 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-1.5">
              <p className="font-mono text-xs uppercase tracking-widest text-fd-primary">
                Plugins
              </p>
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-fd-foreground sm:text-3xl">
                Suite ZenSeries
              </h2>
            </div>

            <Link
              href="/docs"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-fd-muted-foreground transition-colors hover:text-fd-primary"
            >
              <span>Ver toda la documentación</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPlugins.map((plugin) => (
              <Link
                key={plugin.name}
                href={plugin.href}
                className="group flex flex-col overflow-hidden rounded-xl border border-fd-border bg-fd-card transition-colors hover:border-fd-primary/50"
              >
                <div className="border-b border-fd-border">
                  <ImageSlot
                    src={plugin.image}
                    alt={`Portada de ${plugin.name}`}
                    label={`Imagen de ${plugin.name}`}
                    hint="16:10 · 800 × 500"
                    className="aspect-[16/10] transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-fd-foreground transition-colors group-hover:text-fd-primary">
                        {plugin.name}
                      </h3>
                      <span className="rounded-md border border-fd-border bg-fd-background px-2 py-0.5 text-[11px] font-medium text-fd-muted-foreground">
                        {plugin.tag}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-fd-muted-foreground">
                      {plugin.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-medium text-fd-muted-foreground transition-colors group-hover:text-fd-foreground">
                    <span>Leer guía</span>
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. MOTOR MODULAR (SPLIT CON ESPACIO PARA IMAGEN)          */}
        {/* ========================================================= */}
        <section className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-fd-border bg-fd-card p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start gap-5 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-fd-primary">
              Arquitectura Unificada
            </p>
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-fd-foreground sm:text-3xl">
              Un solo motor para toda la suite
            </h2>
            <p className="text-sm leading-relaxed text-fd-muted-foreground">
              Combina efectos, condiciones, triggers, filtros y mutadores en
              YAML para crear mecánicas personalizadas sin escribir código
              repetitivo.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {coreModules.map((mod) => {
                const Icon = mod.icon;
                return (
                  <Link
                    key={mod.name}
                    href={mod.href}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-fd-border bg-fd-background px-3 py-1.5 text-xs font-medium text-fd-foreground transition-colors hover:border-fd-primary/50 hover:text-fd-primary"
                  >
                    <Icon className="size-3.5 text-fd-muted-foreground" />
                    <span>{mod.name}</span>
                  </Link>
                );
              })}
            </div>

            <Link
              href="/docs/general"
              className="inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-fd-primary hover:underline"
            >
              <span>Aprender cómo funciona el motor</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-xl border border-fd-border bg-fd-background p-1.5 lg:col-span-7">
            <ImageSlot
              alt="Captura del motor modular o editor web"
              label="Espacio para captura del editor o diagrama"
              hint="Recomendado 1200 × 750 · public/images/engine-preview.png"
              className="aspect-[16/10] rounded-lg"
            />
          </div>
        </section>

        {/* ========================================================= */}
        {/* 4. COMUNIDAD Y SOPORTE MINIMALISTA                        */}
        {/* ========================================================= */}
        <section className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-fd-border bg-fd-card px-6 py-8 sm:flex-row sm:items-center sm:px-10">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-fd-foreground">
              ¿Necesitas ayuda con tu servidor?
            </h2>
            <p className="max-w-lg text-sm text-fd-muted-foreground">
              Únete a la comunidad en Discord para soporte técnico, reportes y
              novedades de cada lanzamiento.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://discord.gg/ThVDHfvqxH"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              <DiscordIcon className="size-4 fill-current" />
              <span>Unirse a Discord</span>
            </a>
            <a
              href="https://github.com/ZenForge-Studios"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-background px-4 py-2 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
            >
              <GithubIcon className="size-4" />
              <span>GitHub</span>
            </a>
          </div>
        </section>
      </main>

      {/* ========================================================= */}
      {/* 5. FOOTER MINIMALISTA                                     */}
      {/* ========================================================= */}
      <footer className="border-t border-fd-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-fd-muted-foreground sm:flex-row sm:px-8">
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="ZenForge"
              width={20}
              height={20}
              className="size-5 object-contain"
            />
            <span className="font-medium text-fd-foreground">
              ZenForge Studios
            </span>
            <span>·</span>
            <span>© {new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center gap-5">
            <Link
              href="/docs"
              className="transition-colors hover:text-fd-foreground"
            >
              Documentación
            </Link>
            <Link
              href="/docs/general"
              className="transition-colors hover:text-fd-foreground"
            >
              Motor
            </Link>
            <a
              href="https://discord.gg/ThVDHfvqxH"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-fd-foreground"
            >
              Discord
            </a>
            <a
              href="https://github.com/ZenForge-Studios"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-fd-foreground"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
