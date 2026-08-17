import logo from "../assets/logo.png";
import { Users, BarChart3, ShieldCheck } from "lucide-react";

function LoginHero() {
  return (
    <div className="relative z-10 h-screen flex flex-col px-14 py-8">
    <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-25"></div>

<div className="absolute bottom-0 right-10 w-60 h-60 bg-sky-200 rounded-full blur-3xl opacity-25"></div>
      {/* Logo */}

      <div className="flex items-center gap-3">

        <img
          src={logo}
          alt="logo"
          className="w-12 h-12"
        />

        <div>

          <h1 className="text-4xl font-extrabold">

            <span className="text-slate-900">
              Talent
            </span>

            <span className="text-blue-600">
              Sync
            </span>

          </h1>

          <p className="text-slate-500">
            Smart Hiring Platform
          </p>

        </div>

      </div>

      {/* Heading */}

      <h2 className="mt-8 text-[58px] leading-[64px] font-black text-slate-900">

        Hire Smarter,

        <br />

        <span className="text-blue-600">

          Faster.

        </span>

      </h2>

      {/* Description */}

      <p className="mt-5 text-xl text-slate-600 max-w-xl leading-9">

        TalentSync helps recruiters manage hiring,
        referrals and candidates in one intelligent platform.

      </p>

      {/* Features */}

      <div className="mt-6 space-y-4">

        <div className="flex items-center gap-4">

          <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center">

            <Users className="text-blue-600"/>

          </div>

          <div>

            <h3 className="font-bold text-2xl">

              Smart Recruitment

            </h3>

            <p className="text-slate-500">

              Find the best talent faster.

            </p>

          </div>

        </div>

        <div className="flex items-center gap-4">

          <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center">

            <BarChart3 className="text-violet-600"/>

          </div>

          <div>

            <h3 className="font-bold text-2xl">

              Real-time Dashboard

            </h3>

            <p className="text-slate-500">

              Track hiring instantly.

            </p>

          </div>

        </div>

        <div className="flex items-center gap-4">

          <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center">

            <ShieldCheck className="text-green-600"/>

          </div>

          <div>

            <h3 className="font-bold text-2xl">

              Secure & Reliable

            </h3>

            <p className="text-slate-500">

              Enterprise-grade security.

            </p>

          </div>

        </div>

      </div>

      {/* Stats Cards */}

<div className="grid grid-cols-3 gap-4 mt-10">

  <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-5 text-center hover:-translate-y-1 transition">

    <h3 className="text-3xl font-extrabold text-blue-600">
      2500+
    </h3>

    <p className="mt-2 text-sm text-slate-600">
      Candidates
    </p>

  </div>

  <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-5 text-center hover:-translate-y-1 transition">

    <h3 className="text-3xl font-extrabold text-violet-600">
      150+
    </h3>

    <p className="mt-2 text-sm text-slate-600">
      Companies
    </p>

  </div>

  <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-5 text-center hover:-translate-y-1 transition">

    <h3 className="text-3xl font-extrabold text-green-600">
      98%
    </h3>

    <p className="mt-2 text-sm text-slate-600">
      Hiring Success
    </p>

  </div>

</div>

      

    </div>
  );
}

export default LoginHero;