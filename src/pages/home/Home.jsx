import { Link } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  Zap,
  Scissors,
  Subtitles,
  Smartphone,
  CheckCircle2,
  Flame,
  Layers,
  Play,
} from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-purple-500 selection:text-white">
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-600/30">
              <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
            </div>
            <span className="font-extrabold text-base tracking-tight text-white">
              AI Clip Studio
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#pricing" className="hover:text-white transition-colors">
              Pricing
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/auth/login">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="primary" size="sm" icon={Sparkles}>
                Launch Studio
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="relative pt-20 pb-24 px-6 overflow-hidden text-center max-w-5xl mx-auto">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />

        <Badge variant="primary" size="md" icon={Sparkles} className="mb-6">
          Powered by Faster-Whisper, Gemini &amp; FFmpeg
        </Badge>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
          Turn 1 Long Video Into <br />
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
            10 Viral Short Clips
          </span>{" "}
          in Minutes
        </h1>

        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mt-6 leading-relaxed">
          AI Clip Studio detects high-retention hooks from podcasts, keynote talks and
          webinars, reframes to 9:16 vertical, and generates dynamic animated captions.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Link to="/dashboard">
            <Button size="lg" rightIcon={ArrowRight} className="w-full sm:w-auto">
              Get Started for Free
            </Button>
          </Link>
          <Link to="/editor">
            <Button variant="secondary" size="lg" icon={Play} className="w-full sm:w-auto">
              Try Interactive Editor
            </Button>
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 100% Free Demo Mode
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 9:16 Face Centering
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 4K Ultra HD Export
          </span>
        </div>
      </section>

      <section className="py-12 border-y border-slate-800/80 bg-slate-950/40">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-xs uppercase font-bold tracking-widest text-slate-500 mb-6">
            Optimized for Modern Short-Form Algorithms
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 font-extrabold text-sm sm:text-base text-slate-400">
            <span className="hover:text-purple-400 transition-colors flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-purple-400" /> YouTube Shorts
            </span>
            <span className="hover:text-pink-400 transition-colors flex items-center gap-2">
              <Flame className="w-4 h-4 text-pink-400" /> Instagram Reels
            </span>
            <span className="hover:text-cyan-400 transition-colors flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" /> TikTok
            </span>
            <span className="hover:text-blue-400 transition-colors flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-400" /> LinkedIn Video
            </span>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Built for High-Retention Video Content
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Every feature is engineered to maximize watch-time, engagement, and click-through rates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card padding="lg" className="hover:border-purple-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-4">
              <Scissors className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">AI Hook Detection</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Our LLM scans word-level transcripts for surprising claims, contrarian
              statements, and emotional cliffhangers.
            </p>
          </Card>

          <Card padding="lg" className="hover:border-purple-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-4">
              <Subtitles className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Animated Hormozi Captions</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Burn dynamic, color-popping subtitles with word-by-word karaoke
              synchronization for 85% higher muted watch rates.
            </p>
          </Card>

          <Card padding="lg" className="hover:border-purple-500/40 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center mb-4">
              <Smartphone className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white">Smart 9:16 Auto-Reframing</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Converts 16:9 landscape footage into vertical reels with intelligent face
              tracking and zero manual pan &amp; crop.
            </p>
          </Card>
        </div>
      </section>

      <section id="pricing" className="py-20 px-6 border-t border-slate-800/80 bg-slate-950/40">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Start free, upgrade as your channel scales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <Card padding="lg" className="rounded-3xl flex flex-col justify-between text-left">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-400">
                Starter
              </span>
              <div className="text-3xl font-extrabold text-white mt-2">
                $0 <span className="text-xs text-slate-500 font-normal">/ forever</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">Ideal for testing AI clip workflows</p>
              <ul className="mt-6 space-y-3 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 60 processing minutes / month
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 720p HD exports
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 3 subtitle presets
                </li>
              </ul>
            </div>
            <Link to="/dashboard" className="mt-8 block">
              <Button variant="secondary" fullWidth>
                Get Started
              </Button>
            </Link>
          </Card>

          <Card
            variant="gradient"
            padding="lg"
            className="rounded-3xl border-2 border-purple-500 flex flex-col justify-between text-left shadow-purple-950/50 relative overflow-visible"
          >
            <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-purple-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
              Popular
            </span>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-300">
                Creator Pro
              </span>
              <div className="text-3xl font-extrabold text-white mt-2">
                $29 <span className="text-xs text-slate-400 font-normal">/ month</span>
              </div>
              <p className="text-xs text-slate-300 mt-2">
                For YouTubers, Podcasters &amp; Agencies
              </p>
              <ul className="mt-6 space-y-3 text-xs text-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 300 processing minutes / month
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 1080p &amp; 4K Ultra HD exports
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Smart Face Auto-Tracking
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> No watermark &amp; custom font
                </li>
              </ul>
            </div>
            <Link to="/dashboard" className="mt-8 block">
              <Button variant="primary" fullWidth>
                Upgrade to Pro
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-slate-800 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} AI Clip Studio. All rights reserved.
      </footer>
    </div>
  );
}
