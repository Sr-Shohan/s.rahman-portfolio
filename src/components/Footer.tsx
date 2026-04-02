import { profile } from "@/data/content";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-white border-t border-gray-100">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-accent to-cyan-500 flex items-center justify-center text-white text-[10px] font-bold">
              S
            </div>
            <span className="text-sm text-gray-400">
              &copy; {currentYear} {profile.name}
            </span>
          </div>
          <p className="text-xs text-gray-400">
            Built with passion for quality & teaching.
          </p>
        </div>
      </div>
    </footer>
  );
}
