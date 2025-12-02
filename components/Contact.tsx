import React from 'react';
import { Mail, MessageSquare } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 animate-fade-in">
      <div className="max-w-2xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Get in Touch
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Have a question about one of my apps? Found a bug? Or just want to say hello?
        </p>
      </div>

      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
        <div className="bg-indigo-600 px-6 py-8 text-center">
          <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
            <Mail className="text-white h-8 w-8" />
          </div>
          <h3 className="text-2xl font-bold text-white">Email Support</h3>
          <p className="text-indigo-100 mt-2">I typically respond within 24-48 hours.</p>
        </div>
        <div className="px-6 py-8">
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <MessageSquare className="h-6 w-6 text-indigo-600 mt-1" />
              </div>
              <div className="ml-4">
                <h4 className="text-lg font-medium text-slate-900">Direct Contact</h4>
                <p className="mt-1 text-slate-600">
                  For all inquiries regarding privacy, terms, or general support:
                </p>
                <a 
                  href="mailto:diephuukha@gmail.com" 
                  className="mt-3 block w-full text-center px-4 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
                >
                  diephuukha@gmail.com
                </a>
              </div>
            </div>
            
            <div className="border-t border-slate-100 pt-6">
               <p className="text-sm text-slate-500 text-center">
                 Please include the name of the app you are contacting me about in the subject line.
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};