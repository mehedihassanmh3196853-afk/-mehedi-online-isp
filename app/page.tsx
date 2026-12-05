export default function Home() {
  const menus = [
    ["👥", "Customers", "গ্রাহক ব্যবস্থাপনা"],
    ["💳", "Billing", "মাসিক বিল"],
    ["💰", "Payments", "পেমেন্ট সংগ্রহ"],
    ["📊", "Reports", "আয় ও ব্যয়ের রিপোর্ট"],
    ["📦", "Packages", "ইন্টারনেট প্যাকেজ"],
    ["📡", "MikroTik", "রাউটার নিয়ন্ত্রণ"],
    ["👨‍💼", "Staff", "স্টাফ ব্যবস্থাপনা"],
    ["⚙️", "Settings", "সফটওয়্যার সেটিংস"]
  ];

  return (
    <main className="min-h-screen bg-[#090909] text-white p-5">
      <header className="border-b border-red-900 pb-5">
        <h1 className="text-3xl font-bold text-red-500">
          MEHEDI ONLINE
        </h1>
        <p className="text-gray-400 mt-2">
          ISP Billing & Operations Portal
        </p>
      </header>

      <section className="mt-7">
        <p className="text-gray-400">Welcome to</p>
        <h2 className="text-2xl font-bold mt-1">
          ISP Management Dashboard
        </h2>
      </section>

      <section className="grid grid-cols-2 gap-4 mt-7">
        {[
          ["Total Customers", "0"],
          ["Today's Collection", "৳0"],
          ["Total Due", "৳0"],
          ["Monthly Income", "৳0"]
        ].map(([name, value]) => (
          <div key={name} className="bg-[#191919] border border-gray-800 rounded-xl p-4">
            <p className="text-gray-400 text-sm">{name}</p>
            <p className="text-2xl font-bold text-red-500 mt-2">{value}</p>
          </div>
        ))}
      </section>

      <h2 className="text-xl font-bold mt-9 mb-4">Management Menu</h2>

      <section className="grid grid-cols-2 gap-3">
        {menus.map(([icon, title, subtitle]) => (
          <div key={title} className="bg-[#191919] border border-gray-800 rounded-xl p-4">
            <div className="text-3xl">{icon}</div>
            <h3 className="font-bold mt-3">{title}</h3>
            <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
          </div>
        ))}
      </section>

      <footer className="text-center text-gray-500 text-xs mt-10 pb-5">
        © 2026 Mehedi Online. All rights reserved.
      </footer>
    </main>
  );
}
