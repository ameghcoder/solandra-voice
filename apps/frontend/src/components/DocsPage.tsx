import {
  ArrowLeft,
  AudioLines,
  BookOpen,
  Building2,
  Cpu,
  FileCheck2,
  Globe2,
  KeyRound,
  Layers,
  Mic,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  GraduationCap,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { DemoTheme } from '@/lib/theme';
import { cn } from '@/lib/utils';

interface DocsPageProps {
  theme: DemoTheme;
  onBackToDemo: () => void;
}

const FLOW_STEPS = [
  {
    step: '01',
    title: 'Ephemeral Token',
    endpoint: 'POST /api/token',
    icon: KeyRound,
    description:
      'When you tap Start, the Express server creates a single-use Gemini ephemeral token (60s start window, 15m max session) with the model, business prompt, and lookup tool locked inside. The Gemini API key never leaves the server.',
  },
  {
    step: '02',
    title: 'Direct Bidirectional Audio',
    endpoint: 'Browser ↔ Gemini Live WebSocket',
    icon: AudioLines,
    description:
      'The browser connects directly to Gemini Live. An AudioWorklet streams 16 kHz mono PCM from your mic in 100 ms chunks, while 24 kHz audio replies play back gaplessly. Talking over Aria immediately drops queued audio (barge-in).',
  },
  {
    step: '03',
    title: 'Grounded Tool Call',
    endpoint: 'lookup_answer(query) → POST /api/lookup',
    icon: Mic,
    description:
      'For any factual question about the business, Aria says a short filler ("Ek second, check kar rahi hoon"), rewrites the query in English, and triggers lookup_answer via the server.',
  },
  {
    step: '04',
    title: 'Solandra Knowledge Retrieval',
    endpoint: 'Server → api.solandra.io',
    icon: FileCheck2,
    description:
      'The server queries that business\'s Solandra project using its dedicated widget key and splits the response into two payloads: forModel (plain spoken text, Markdown stripped, no URLs) and forScreen (grouped source cards & action buttons).',
  },
  {
    step: '05',
    title: 'Spoken Reply + Cited Sources',
    endpoint: 'forModel → Voice · forScreen → UI',
    icon: Sparkles,
    description:
      'Aria speaks the answer in Hindi, Hinglish, or English while the UI displays exact PDF page citations, safe external links, and status badges (answered, partial, or not on the website).',
  },
];

const HIGHLIGHTS = [
  {
    icon: Globe2,
    title: 'Hindi, Hinglish & English',
    body: 'Speaks naturally in whichever language the visitor uses while querying Solandra in normalized English for accurate retrieval.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero-Hallucination Guardrails',
    body: 'Aria never answers business facts from memory. If information is missing or only partially covered, she explicitly says so and offers team handoff buttons.',
  },
  {
    icon: AudioLines,
    title: 'Low-Latency Barge-In',
    body: 'Audio never proxies through our server. Interrupting Aria mid-sentence cancels scheduled AudioBufferSourceNodes instantly.',
  },
  {
    icon: KeyRound,
    title: 'Locked Ephemeral Tokens',
    body: 'System prompts, domain safety rules, and function declarations are locked server-side inside liveConnectConstraints — visitors cannot tamper with them.',
  },
  {
    icon: FileCheck2,
    title: 'Safe Citations & PDF Grouping',
    body: 'Chunked PDF hits are merged into clean per-document cards (e.g., "PDF · pages 1, 2, 6"). All links are restricted to http(s) and mailto with noopener noreferrer.',
  },
  {
    icon: Cpu,
    title: 'Server-Hardened API',
    body: 'Per-IP fixed-window rate limits (10/min token, 60/min lookup), 10 KB JSON cap, 15s upstream timeouts, and Cloud Run Secret Manager integration.',
  },
];

const DEMOS_OVERVIEW = [
  {
    icon: Building2,
    name: 'Kesar Developers',
    category: 'Real estate',
    accent: 'text-amber-800 bg-amber-100 border-amber-200',
    sample: '"2BHK ka price kya hai?"',
    guardrail: 'Asks which project if ambiguous; never invents prices, discounts, or possession dates.',
  },
  {
    icon: Stethoscope,
    name: 'Sunrise Care Clinic',
    category: 'Clinic',
    accent: 'text-teal-800 bg-teal-100 border-teal-200',
    sample: '"Skin doctor kab baithte hain?"',
    guardrail: 'Never diagnoses or suggests medicines; directs emergencies (chest pain, breathing trouble) to call 112 immediately.',
  },
  {
    icon: GraduationCap,
    name: 'Pragati Academy',
    category: 'Coaching',
    accent: 'text-indigo-800 bg-indigo-100 border-indigo-200',
    sample: '"Main class 11 mein hoon, NEET ki taiyari karni hai"',
    guardrail: 'Asks class and goal first; never promises ranks or invents scholarships.',
  },
];

export function DocsPage({ theme, onBackToDemo }: DocsPageProps) {
  return (
    <main className="max-w-6xl mx-auto px-4 md:px-10 py-8 space-y-8 fade-in">
      {/* Hero */}
      <Card className={cn('shadow-md', theme.headerBorder)}>
        <CardContent className="p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <BookOpen className="w-3.5 h-3.5" /> Documentation
              </Badge>
              <Badge variant="outline">Gemini Live API</Badge>
              <Badge variant="outline">Solandra Grounded RAG</Badge>
              <Badge variant="outline">Cloud Run</Badge>
            </div>
            <h1 className={cn('text-2xl md:text-3xl font-bold tracking-tight', theme.titleText)}>
              How Solandra Voice Works
            </h1>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Solandra Voice embeds a real-time, multilingual voice assistant (<strong>Aria</strong>) on any business
              website. Visitors speak in Hindi, Hinglish, or English and hear fast, natural answers grounded strictly in
              that business&apos;s own published documents — with verifiable sources and handoff actions rendered live on
              screen.
            </p>
          </div>
          <Button
            onClick={onBackToDemo}
            className={cn('rounded-full px-6 text-white shrink-0 cursor-pointer', theme.solidBg, theme.solidHoverBg)}
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Live Demo
          </Button>
        </CardContent>
      </Card>

      {/* Architecture Flow */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">End-to-End Architecture</h2>
          <p className="text-sm text-muted-foreground">
            Zero audio hops through the application server — low latency with full server-side security.
          </p>
        </div>

        <Card className="bg-slate-950 text-slate-100 border-slate-800 overflow-x-auto">
          <CardContent className="p-5">
            <pre className="text-xs md:text-sm font-mono leading-relaxed text-slate-200">
{`browser ──POST /api/token {demo}──▶ server ──ai.authTokens.create──▶ Gemini API
browser ══WebSocket, audio both ways══▶ Gemini Live      (server never handles audio)
Gemini Live ──toolCall lookup_answer(query)──▶ browser ──POST /api/lookup──▶ server ──▶ Solandra API
browser ◀── { forModel, forScreen } ── server
browser ──sendToolResponse(forModel)──▶ Gemini Live ──▶ spoken answer
browser shows forScreen (source cards + action buttons)`}
            </pre>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FLOW_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.step} className="shadow-sm">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'w-8 h-8 rounded-lg text-white grid place-items-center',
                        theme.solidBg,
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">STEP {item.step}</span>
                  </div>
                  <CardTitle className="text-base pt-2">{item.title}</CardTitle>
                  <CardDescription className="text-xs font-mono">{item.endpoint}</CardDescription>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground leading-relaxed">
                  {item.description}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <Separator />

      {/* Key Capabilities & Guardrails */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">Key Capabilities &amp; Safety Controls</h2>
          <p className="text-sm text-muted-foreground">
            Built for production reliability, factual accuracy, and browser audio resilience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {HIGHLIGHTS.map((h) => {
            const Icon = h.icon;
            return (
              <Card key={h.title} className="shadow-sm">
                <CardContent className="p-5 space-y-2">
                  <div className="flex items-center gap-2">
                    <Icon className={cn('w-4 h-4 shrink-0', theme.accentText)} />
                    <h3 className="font-semibold text-sm">{h.title}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{h.body}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <Separator />

      {/* Demo Businesses */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">3 Multi-Tenant Demo Businesses</h2>
          <p className="text-sm text-muted-foreground">
            Each tab connects to its own isolated Solandra project, widget key, and domain safety prompt.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {DEMOS_OVERVIEW.map((d) => {
            const Icon = d.icon;
            return (
              <Card key={d.name} className="shadow-sm">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className={d.accent}>
                      <Icon className="w-3 h-3 mr-1" />
                      {d.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-base pt-2">{d.name}</CardTitle>
                  <CardDescription className="text-xs">Try asking: {d.sample}</CardDescription>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground leading-relaxed">
                  <span className="font-medium text-foreground">Guardrail: </span>
                  {d.guardrail}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <Separator />

      {/* Tech Stack */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Layers className={cn('w-5 h-5', theme.accentText)} />
          <h2 className="text-xl font-semibold tracking-tight">Technology Stack</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Voice &amp; AI</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-1">
              <div>Gemini Live API (native audio)</div>
              <div>Function calling (lookup_answer)</div>
              <div>Ephemeral tokens (v1alpha)</div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Knowledge &amp; Grounding</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-1">
              <div>Solandra Public Widget API</div>
              <div>Per-business isolated projects</div>
              <div>PDF page-level source citations</div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Web App (Monorepo)</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-1">
              <div>React 19 + Vite + TypeScript</div>
              <div>Tailwind CSS v4 + shadcn/ui</div>
              <div>Express 5 + Web AudioWorklet</div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Cloud &amp; Deployment</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-1">
              <div>Google Cloud Run (asia-south1)</div>
              <div>Google Cloud Secret Manager</div>
              <div>Multi-stage Docker + pnpm</div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Bottom CTA */}
      <Card className={cn('shadow-md', theme.footerCard)}>
        <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <div className="font-semibold text-base">Ready to try Aria with your voice?</div>
            <div className="text-xs opacity-80">
              Use headphones for the cleanest barge-in experience, and test any of the 3 businesses in Hindi or English.
            </div>
          </div>
          <Button
            variant="secondary"
            onClick={onBackToDemo}
            className="rounded-full px-6 shrink-0 cursor-pointer"
          >
            Open Voice Demo
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
