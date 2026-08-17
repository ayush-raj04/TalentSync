import logo from "@/assets/logo.png";

function Logo() {
  return (
    <div className="flex items-center gap-4">
      <img
        src={logo}
        alt="TalentSync Logo"
        className="w-14 h-14 object-contain"
      />

      <div>
        <h1 className="text-4xl font-black tracking-tight">
          Talent
          <span className="text-blue-600">Sync</span>
        </h1>

        <p className="text-gray-500 text-sm">
          Smart Hiring Platform
        </p>
      </div>
    </div>
  );
}

export default Logo;