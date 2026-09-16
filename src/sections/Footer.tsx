import BackgroundVideo from '../components/BackgroundVideo';
import { VIDEOS } from '../videos';

export default function Footer() {
  return (
    <footer className="relative flex min-h-[400px] w-full flex-col overflow-hidden bg-black md:flex-row">
      <div className="relative h-[300px] w-full md:h-auto md:w-1/2">
        <BackgroundVideo src={VIDEOS.footer} poster="/posters/footer.jpg" />
      </div>

      <div className="flex w-full flex-col justify-between p-10 sm:p-16 md:w-1/2">
        <div>
          <img src="/logo-white.png" alt="Automova Labs" className="mb-8 h-8 w-auto" />

          <p className="max-w-sm text-[14px] leading-relaxed text-white/40 sm:text-[15px]">
            We build what works — websites, agents, and automations for people who&apos;d rather
            ship than wait.
          </p>
        </div>

        <p className="mt-12 text-[12px] text-white/25">
          &copy; 2026 Automova Labs. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
