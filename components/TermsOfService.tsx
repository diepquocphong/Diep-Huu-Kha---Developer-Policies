import React from 'react';

export const TermsOfService: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-200 px-8 py-10">
          <h1 className="text-3xl font-bold text-slate-900">Terms of Service</h1>
          <p className="mt-2 text-slate-600">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        
        <div className="px-8 py-10 prose prose-slate max-w-none text-slate-700">
          <p className="lead text-lg">
            By downloading or using apps and games developed by <strong>Diep Huu Kha</strong>, these terms will automatically apply to you – you should make sure therefore that you read them carefully before using the app.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">1. License</h3>
          <p>
            You are not allowed to copy, or modify the app, any part of the app, or our trademarks in any way. 
            You are not allowed to attempt to extract the source code of the app, and you also shouldn't try to translate the app into other languages, or make derivative versions. 
            The app itself, and all the trade marks, copyright, database rights and other intellectual property rights related to it, still belong to Diep Huu Kha.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">2. Service Changes</h3>
          <p>
            Diep Huu Kha is committed to ensuring that the app is as useful and efficient as possible. For that reason, I reserve the right to make changes to the app or to charge for its services, at any time and for any reason. 
            I will never charge you for the app or its services without making it very clear to you exactly what you’re paying for.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">3. User Data & Security</h3>
          <p>
            My apps store and processes personal data that you have provided to us, in order to provide my Service. 
            It’s your responsibility to keep your phone and access to the app secure. We therefore recommend that you do not jailbreak or root your phone, which is the process of removing software restrictions and limitations imposed by the official operating system of your device. 
            It could make your phone vulnerable to malware/viruses/malicious programs, compromise your phone’s security features and it could mean that the app won’t work properly or at all.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">4. Third-Party Services</h3>
          <p>
            The app does use third party services that declare their own Terms and Conditions.
            You should be aware that there are certain things that Diep Huu Kha will not take responsibility for. 
            Certain functions of the app will require the app to have an active internet connection. 
            The connection can be Wi-Fi, or provided by your mobile network provider, but Diep Huu Kha cannot take responsibility for the app not working at full functionality if you don’t have access to Wi-Fi, and you don’t have any of your data allowance left.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">5. Liability</h3>
          <p>
            Along the same lines, Diep Huu Kha cannot always take responsibility for the way you use the app i.e. You need to make sure that your device stays charged – if it runs out of battery and you can’t turn it on to avail the Service, Diep Huu Kha cannot accept responsibility.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">6. Updates</h3>
          <p>
             At some point, I may wish to update the app. The app is currently available on Android & iOS – the requirements for system (and for any additional systems I decide to extend the availability of the app to) may change, and you’ll need to download the updates if you want to keep using the app. 
             Diep Huu Kha does not promise that he will always update the app so that it is relevant to you and/or works with the version that you have installed on your device. However, you promise to always accept updates to the application when offered to you, I may also wish to stop providing the app, and may terminate use of it at any time without giving notice of termination to you.
          </p>
        </div>
      </div>
    </div>
  );
};