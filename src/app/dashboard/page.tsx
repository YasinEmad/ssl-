'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  LogOut, 
  User, 
  Settings, 
  ShieldCheck, 
  ArrowLeft, 
  Sparkles,
  ExternalLink
} from 'lucide-react';

export default function WelcomePage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const cookies = document.cookie.split(';');
    const authCookie = cookies.find(cookie => cookie.trim().startsWith('auth='));
    if (!authCookie) {
      router.push('/');
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  const handleLogout = () => {
    document.cookie = 'auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    router.push('/');
  };

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-zinc-50 dark:bg-zinc-950">
        <div className="animate-pulse text-zinc-400 font-sans" dir="rtl">جاري التحميل...</div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#fafafa] dark:bg-[#09090b] font-sans text-zinc-900 dark:text-zinc-100">
      
      {/* Simple Navigation */}
      <nav className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <ShieldCheck size={18} />
            </div>
            <span>نظامي</span>
          </div>
          <button 
            onClick={handleLogout}
            className="text-sm font-medium text-zinc-500 hover:text-red-500 transition-colors flex items-center gap-2"
          >
            <span>خروج</span>
            <LogOut size={16} />
          </button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        
        {/* Hero Section */}
        <section className="mb-12 text-center md:text-right flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold mb-4">
              <Sparkles size={14} />
              <span>تم التحقق من الحساب</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
               مرحباً بك مجدداً، <span className="text-indigo-600"> ياسين!</span>
            </h1>
            <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-lg">
              نحن سعداء برؤيتك مرة أخرى. لقد تم تسجيل دخولك بنجاح وبشكل آمن عبر بروتوكول HTTPS.
            </p>
          </div>
          
          <div className="relative">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-1">
              <div className="w-full h-full rounded-full bg-white dark:bg-zinc-900 flex items-center justify-center overflow-hidden">
                <User size={60} className="text-zinc-300" />
              </div>
            </div>
            <div className="absolute bottom-2 right-2 w-8 h-8 bg-emerald-500 border-4 border-white dark:border-zinc-950 rounded-full"></div>
          </div>
        </section>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="group p-6 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:border-indigo-500/50 transition-all cursor-pointer shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center mb-4 text-zinc-600 dark:text-zinc-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <User size={20} />
            </div>
            <h3 className="font-bold text-lg mb-1">ملفي الشخصي</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">تعديل بياناتك الشخصية وصورة الحساب.</p>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
              <span>انتقل الآن</span>
              <ArrowLeft size={14} />
            </div>
          </div>

          <div className="group p-6 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:border-indigo-500/50 transition-all cursor-pointer shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center mb-4 text-zinc-600 dark:text-zinc-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <Settings size={20} />
            </div>
            <h3 className="font-bold text-lg mb-1">إعدادات الأمان</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">تغيير كلمة المرور وإدارة الجلسات النشطة.</p>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
              <span>انتقل الآن</span>
              <ArrowLeft size={14} />
            </div>
          </div>

          <div className="p-6 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-200 dark:shadow-none relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-bold text-lg mb-1">تحتاج مساعدة؟</h3>
              <p className="text-sm text-indigo-100 mb-6">فريق الدعم الفني متواجد دائماً للإجابة على استفساراتك.</p>
              <button className="flex items-center gap-2 bg-white text-indigo-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-50 transition-colors">
                <ExternalLink size={16} />
                تواصل معنا
              </button>
            </div>
            <ShieldCheck size={120} className="absolute -bottom-8 -left-8 text-white/10" />
          </div>

        </div>

        {/* Bottom Security Note */}
        <footer className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-zinc-400 text-sm">
            <ShieldCheck size={14} />
            <span>بياناتك مشفرة ومحمية بالكامل.</span>
          </div>
        </footer>

      </main>
    </div>
  );
}