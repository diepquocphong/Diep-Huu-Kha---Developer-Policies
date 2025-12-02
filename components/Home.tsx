import React from 'react';
import { Shield, Gamepad2, Smartphone, Lock } from 'lucide-react';
import { View } from '../types';

interface HomeProps {
  onNavigate: (view: View) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Building Digital <span className="text-indigo-600">Experiences</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            Welcome to the official developer hub for Diep Huu Kha. I create mobile games and applications with a focus on user experience and data privacy.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => onNavigate(View.PRIVACY)}
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-sm"
            >
              <Shield className="mr-2" size={20} />
              Privacy Policy
            </button>
            <button 
              onClick={() => onNavigate(View.CONTACT)}
              className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 text-base font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 transition-colors shadow-sm"
            >
              Contact Support
            </button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Gamepad2 size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Fun Games</h3>
            <p className="text-slate-600">
              Casual and arcade games designed to provide entertainment and challenge for players of all ages.
            </p>
          </div>
          <div className="text-center p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Smartphone size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Useful Apps</h3>
            <p className="text-slate-600">
              Utility applications that help you solve daily problems efficiently and intuitively.
            </p>
          </div>
          <div className="text-center p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Lock size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Privacy First</h3>
            <p className="text-slate-600">
              Committed to protecting your data. My apps collect only what is necessary for functionality.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};