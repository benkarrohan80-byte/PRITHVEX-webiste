import React, { useState } from 'react';
import {
  Award,
  Leaf,
  Flame,
  ShieldCheck,
  TrendingUp,
  Gift,
  PlusCircle,
  CheckCircle2,
  Cpu,
  ShoppingBag,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { CitizenRewardProfile, Language, WasteCategory } from '../types';
import { INITIAL_CITIZEN_PROFILE } from '../data/mockData';
import { translations } from '../data/translations';
import confetti from 'canvas-confetti';

interface CitizenRewardsProps {
  currentLang: Language;
}

const LEADERBOARD_USERS = [
  { rank: 1, name: "Sneha Kulkarni", ward: "Ward 3 - Green Valley", points: 4890, kgRecycled: 312, streak: 34 },
  { rank: 2, name: "Rajesh Patel", ward: "Ward 1 - Northern Harbor", points: 4420, kgRecycled: 288, streak: 28 },
  { rank: 3, name: "Anita D'Souza", ward: "Ward 4 - Metro Tech", points: 3950, kgRecycled: 245, streak: 25 },
  { rank: 4, name: "Aarav Sharma (You)", ward: "Ward 2 - Downtown Core", points: 2450, kgRecycled: 148, streak: 19 },
  { rank: 5, name: "Kavita Reddy", ward: "Ward 6 - Old City Market", points: 2180, kgRecycled: 132, streak: 15 },
  { rank: 6, name: "Farhan Khan", ward: "Ward 5 - Health District", points: 1940, kgRecycled: 118, streak: 12 },
];

const REDEEMABLE_REWARDS = [
  {
    id: "rew-1",
    title: "15% Municipal Property / Water Tax Rebate",
    costPoints: 2000,
    category: "Civic Incentive",
    icon: ShieldCheck,
    description: "Apply directly to municipal utility account during biannual property tax assessment.",
  },
  {
    id: "rew-2",
    title: "$10 Metro / City Bus Transit Pass",
    costPoints: 800,
    category: "Public Transit",
    icon: ShoppingBag,
    description: "Instant recharge on your Smart City contactless metro card.",
  },
  {
    id: "rew-3",
    title: "$5 Local Organic Farmers Market Voucher",
    costPoints: 500,
    category: "Organic Grocery",
    icon: Leaf,
    description: "Redeemable across 28 municipal certified organic farm stalls.",
  },
  {
    id: "rew-4",
    title: "Plant 2 Native Mangrove Saplings",
    costPoints: 600,
    category: "Eco Contribution",
    icon: Sparkles,
    description: "Municipality plants and tags 2 geo-located trees in your name along the coastal green belt.",
  },
];

export const CitizenRewards: React.FC<CitizenRewardsProps> = ({ currentLang }) => {
  const t = translations[currentLang] || translations.en;

  const [profile, setProfile] = useState<CitizenRewardProfile>(INITIAL_CITIZEN_PROFILE);
  const [showLogModal, setShowLogModal] = useState(false);
  const [logWeight, setLogWeight] = useState('3.5');
  const [logCategory, setLogCategory] = useState<WasteCategory>('Plastic');
  const [redeemSuccessMsg, setRedeemSuccessMsg] = useState<string | null>(null);

  const handleLogWaste = (e: React.FormEvent) => {
    e.preventDefault();
    const weightNum = parseFloat(logWeight) || 2.0;
    const earnedPoints = Math.round(weightNum * 25);

    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 },
    });

    setProfile((prev) => ({
      ...prev,
      ecoPoints: prev.ecoPoints + earnedPoints,
      totalLoggedKg: Math.round((prev.totalLoggedKg + weightNum) * 10) / 10,
      carbonSavedKg: Math.round((prev.carbonSavedKg + weightNum * 0.6) * 10) / 10,
      recentActivities: [
        {
          id: `act-${Date.now()}`,
          title: `Logged ${weightNum} kg of ${logCategory}`,
          category: logCategory,
          weightKg: weightNum,
          pointsEarned: earnedPoints,
          date: "Just now",
        },
        ...prev.recentActivities.slice(0, 4),
      ],
    }));

    setShowLogModal(false);
  };

  const handleRedeem = (reward: (typeof REDEEMABLE_REWARDS)[0]) => {
    if (profile.ecoPoints < reward.costPoints) {
      alert(`Insufficient Eco-Points! You need ${reward.costPoints} points (Current balance: ${profile.ecoPoints}).`);
      return;
    }

    setProfile((prev) => ({
      ...prev,
      ecoPoints: prev.ecoPoints - reward.costPoints,
    }));

    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.6 },
    });

    setRedeemSuccessMsg(`Successfully redeemed: ${reward.title}! Check your SMS / email for redemption voucher code.`);
    setTimeout(() => setRedeemSuccessMsg(null), 5000);
  };

  return (
    <section id="rewards" className="py-16 bg-white border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-800 mb-2">
              <Award className="h-3.5 w-3.5 text-purple-600" />
              <span>Civic Gamification &amp; Incentive Ledger</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
              {t.rewards.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              {t.rewards.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowLogModal(true)}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-emerald-600/20 hover:from-emerald-500 hover:to-teal-500 transition cursor-pointer"
          >
            <PlusCircle className="h-4 w-4" />
            <span>{t.rewards.logWasteBtn}</span>
          </button>
        </div>

        {redeemSuccessMsg && (
          <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-300 p-4 text-xs sm:text-sm font-semibold text-emerald-900 flex items-center gap-2 animate-bounce">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
            <span>{redeemSuccessMsg}</span>
          </div>
        )}

        {/* Profile Card & Level Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-slate-900 text-white p-6 shadow-xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs text-emerald-400 font-semibold">{profile.level}</span>
                <h3 className="text-xl font-bold text-white">{profile.name}</h3>
                <p className="text-xs text-slate-400">{profile.ward}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <Trophy className="h-6 w-6" />
              </div>
            </div>

            {/* Points & Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-800/80 p-3 border border-slate-700">
                <span className="text-[11px] text-slate-400 block">{t.rewards.points}</span>
                <p className="text-2xl font-black text-emerald-400">{profile.ecoPoints}</p>
                <span className="text-[10px] text-emerald-300">Ready to spend</span>
              </div>

              <div className="rounded-xl bg-slate-800/80 p-3 border border-slate-700">
                <span className="text-[11px] text-slate-400 block">{t.rewards.streak}</span>
                <p className="text-2xl font-black text-amber-400 flex items-center gap-1">
                  <Flame className="h-5 w-5 text-amber-400" />
                  {profile.streakDays}d
                </p>
                <span className="text-[10px] text-slate-400">+10 bonus pts daily</span>
              </div>

              <div className="rounded-xl bg-slate-800/80 p-3 border border-slate-700">
                <span className="text-[11px] text-slate-400 block">Total Waste Diverted</span>
                <p className="text-xl font-bold text-white">{profile.totalLoggedKg} kg</p>
                <span className="text-[10px] text-slate-400">Zero landfill</span>
              </div>

              <div className="rounded-xl bg-slate-800/80 p-3 border border-slate-700">
                <span className="text-[11px] text-slate-400 block">Carbon Abatement</span>
                <p className="text-xl font-bold text-teal-300">{profile.carbonSavedKg} kg</p>
                <span className="text-[10px] text-teal-400">CO₂e eliminated</span>
              </div>
            </div>

            {/* Badges Carousel */}
            <div>
              <span className="text-xs uppercase font-bold text-slate-400 tracking-wider block mb-2">
                Unlocked Green Badges:
              </span>
              <div className="grid grid-cols-2 gap-2">
                {profile.badges.map((badge) => (
                  <div
                    key={badge.id}
                    className={`flex items-center gap-2 p-2 rounded-lg border text-xs ${
                      badge.isUnlocked
                        ? 'bg-emerald-950/60 border-emerald-600/40 text-emerald-200'
                        : 'bg-slate-800/40 border-slate-700 text-slate-500 opacity-60'
                    }`}
                  >
                    <Award className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span className="font-semibold truncate">{badge.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Leaderboard Table */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-500" />
                <span>{t.rewards.leaderboard}</span>
              </h3>
              <span className="text-xs text-slate-500 font-medium">Updated 5 mins ago</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-500 font-semibold">
                    <th className="pb-2 pl-2">Rank</th>
                    <th className="pb-2">Citizen</th>
                    <th className="pb-2">Ward</th>
                    <th className="pb-2 text-right">Diverted (kg)</th>
                    <th className="pb-2 text-right">Streak</th>
                    <th className="pb-2 text-right pr-2">Eco-Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {LEADERBOARD_USERS.map((user) => (
                    <tr
                      key={user.rank}
                      className={user.name.includes("You") ? "bg-emerald-50/70 font-bold" : "hover:bg-slate-50"}
                    >
                      <td className="py-2.5 pl-2">
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-black ${
                            user.rank === 1
                              ? 'bg-amber-400 text-slate-950'
                              : user.rank === 2
                              ? 'bg-slate-300 text-slate-950'
                              : user.rank === 3
                              ? 'bg-amber-700 text-white'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {user.rank}
                        </span>
                      </td>
                      <td className="py-2.5 text-slate-900">{user.name}</td>
                      <td className="py-2.5 text-slate-500">{user.ward}</td>
                      <td className="py-2.5 text-right font-medium text-slate-800">{user.kgRecycled} kg</td>
                      <td className="py-2.5 text-right text-amber-600 font-medium">{user.streak}d 🔥</td>
                      <td className="py-2.5 text-right pr-2 font-black text-emerald-600">
                        {user.points.toLocaleString()} pts
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Redeem Perks Store Catalog */}
        <div>
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Gift className="h-5 w-5 text-emerald-600" />
            <span>Municipal Perks &amp; Rewards Store</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {REDEEMABLE_REWARDS.map((rew) => {
              const Icon = rew.icon;
              const canAfford = profile.ecoPoints >= rew.costPoints;
              return (
                <div
                  key={rew.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between space-y-4 hover:border-emerald-300 transition"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-purple-800">
                        {rew.category}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900">{rew.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{rew.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-black text-emerald-700">
                      {rew.costPoints} Points
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRedeem(rew)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                        canAfford
                          ? 'bg-slate-900 text-white hover:bg-emerald-600'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      Redeem
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal for Logging Waste */}
        {showLogModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-100 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Leaf className="h-5 w-5 text-emerald-600" />
                  <span>Log Segregated Waste Batch</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="text-slate-400 hover:text-slate-600 text-sm font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleLogWaste} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Waste Material Category
                  </label>
                  <select
                    value={logCategory}
                    onChange={(e) => setLogCategory(e.target.value as WasteCategory)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:outline-hidden focus:border-emerald-500"
                  >
                    <option value="Plastic">Plastic &amp; Polymers (Bottles/Wrappers)</option>
                    <option value="Paper">Paper &amp; Cardboard Boxes</option>
                    <option value="Organic Waste">Organic Food &amp; Kitchen Wet Waste</option>
                    <option value="Metal">Metals &amp; Aluminum Cans</option>
                    <option value="Glass">Glass Bottles &amp; Jars</option>
                    <option value="E-Waste">Electronic Waste &amp; Batteries</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">
                    Approximate Batch Weight (kg)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.2"
                    max="50"
                    required
                    value={logWeight}
                    onChange={(e) => setLogWeight(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:outline-hidden focus:border-emerald-500"
                  />
                  <span className="text-[10px] text-slate-500 mt-1 block">
                    Earns approx. <strong>{Math.round((parseFloat(logWeight) || 0) * 25)} Eco-Points</strong>
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 shadow-md shadow-emerald-600/20 transition cursor-pointer"
                >
                  Verify &amp; Add to Eco-Profile
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
