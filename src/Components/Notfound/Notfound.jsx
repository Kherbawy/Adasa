import { Link } from "react-router-dom";

export default function Notfound() {
  return (



    <div className="relative min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center overflow-hidden px-4">

      <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">

        <div className="w-20 h-20 rounded-full bg-orange-500/10 flex items-center justify-center mb-8">
          <i className="fa-regular fa-face-frown text-orange-500 text-4xl"></i>
        </div>

        <h1 className="text-8xl sm:text-9xl font-bold text-orange-500 mb-4">
          404
        </h1>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4">
          الصفحة غير موجودة!
        </h2>

        <p className="text-gray-400 text-sm sm:text-base leading-8 mb-8">
          عذراً، الصفحة التي تبحث عنها غير موجودة أو ربما تم نقلها أو حذفها.
          تأكد من الرابط وحاول مرة أخرى.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">

          <Link
            to="/"
            className="bg-orange-500 hover:bg-orange-600 text-black font-bold px-8 py-3 rounded-lg transition-all"
          >
            العودة للرئيسية
          </Link>

          <Link
            to="/blog"
            className="border border-gray-700 hover:border-orange-500 hover:text-orange-500 px-8 py-3 rounded-lg transition-all"
          >
            تصفح المقالات
          </Link>

        </div>
      </div>

      <div className="absolute bottom-8 z-10 flex gap-6 text-sm text-gray-500">
        <Link to="/blog" className="hover:text-orange-500 transition-colors">
          المدونة
        </Link>

        <Link to="/about" className="hover:text-orange-500 transition-colors">
          من نحن
        </Link>

        <Link to="/privacy" className="hover:text-orange-500 transition-colors">
          الخصوصية
        </Link>
      </div>

    </div>
  );
}

