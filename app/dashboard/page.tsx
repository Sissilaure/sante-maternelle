'use client';

import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { motion } from 'framer-motion';
import { Keneya3D } from '../components/Keneya3D';
import { VetalAudio } from '../components/VetalAudio';
import { 
  ShieldCheck, 
  Sparkles, 
  Activity, 
  Clock, 
  Brain, 
  ArrowUpRight,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';

const STATS = [
  { label: 'Bien-être Global', value: '92%', icon: Activity, color: 'text-emerald-500', trend: '+2%' },
  { label: 'Indicateur Stress', value: 'Faible', icon: Brain, color: 'text-blue-500', trend: '-5%' },
  { label: 'Score Nutrition', value: 'Excellent', icon: Sparkles, color: 'text-amber-500', trend: 'stable' },
];

export default function DashboardPage() {
  const [healthData, setHealthData] = useState({
    tension: 'normal' as 'normal' | 'high',
    alert: false
  });

  const toggleSimulation = () => {
    setHealthData(prev => ({
      tension: prev.tension === 'normal' ? 'high' : 'normal',
      alert: !prev.alert
    }));
  };

  return (
    <AppShell
      title="Dashboard Holistique"
      subtitle="Visualisation prédictive et suivi biométrique de nouvelle génération."
    >
      <div className="grid gap-8 lg:grid-cols-3">
        
        {/* Left Column: 3D Digital Twin & Quick Stats */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid gap-6 sm:grid-cols-3">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-6 rounded-[2rem] border-white/50"
              >
                <div className={`h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center mb-4 ${s.color}`}>
                  <s.icon size={20} />
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{s.label}</div>
                <div className="text-xl font-black text-gray-900">{s.value}</div>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp size={12} className={s.trend.startsWith('+') ? 'text-emerald-500' : 'text-blue-500'} />
                  <span className="text-[10px] font-bold text-gray-400">{s.trend}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <Keneya3D data={healthData} />
            
            {/* Simulation Overlay for Demo */}
            <div className="absolute top-6 right-6 flex gap-3">
              <button 
                onClick={toggleSimulation}
                className={`px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  healthData.alert 
                    ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' 
                    : 'bg-white/50 text-gray-600 backdrop-blur-md border border-white/50 hover:bg-white'
                }`}
              >
                Simuler Alerte
              </button>
            </div>
          </motion.div>

          <div className="glass rounded-[2.5rem] p-8 border-white/50 bg-white/30">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black text-gray-900 flex items-center gap-2">
                <Clock size={20} className="text-emerald-600" />
                Journal d&apos;Analyse IA
              </h3>
              <button className="text-[10px] font-black uppercase tracking-widest text-emerald-600 flex items-center gap-1">
                Tout voir <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { time: '14:20', text: 'Analyse carnet complétée : Vaccinations à jour.', status: 'success' },
                { time: 'Hier', text: 'Variation légère du rythme cardiaque détectée au repos.', status: 'warning' },
                { time: '2 jours', text: 'Rappel : Consultation prénatale dans 48 heures.', status: 'info' }
              ].map((log, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-white/50 border border-white/20">
                  <span className="text-[10px] font-black text-gray-400 w-12 pt-1">{log.time}</span>
                  <p className="text-sm font-medium text-gray-600 flex-1">{log.text}</p>
                  {log.status === 'warning' && <AlertTriangle size={14} className="text-amber-500" />}
                  {log.status === 'success' && <ShieldCheck size={14} className="text-emerald-500" />}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Audio Widget & Insights */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-[500px]"
          >
            <VetalAudio />
          </motion.div>

          <div className="glass rounded-[2.5rem] p-8 border-white/50 bg-emerald-600 text-white relative overflow-hidden group">
            <Brain className="absolute -right-8 -bottom-8 text-white opacity-10 group-hover:scale-110 transition-transform" size={180} />
            <h3 className="text-xl font-black mb-4 flex items-center gap-2">
              <Sparkles size={24} />
              Insights IA
            </h3>
            <p className="text-sm font-medium text-emerald-50/80 leading-relaxed mb-6">
              &ldquo;Basé sur vos dernières analyses et votre activité, votre métabolisme est optimal. Continuez une hydratation riche en magnésium.&rdquo;
            </p>
            <button className="w-full py-4 rounded-2xl bg-white text-emerald-700 font-black text-sm hover:bg-emerald-50 transition-all shadow-lg active:scale-95">
              Optimiser mon Programme
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
