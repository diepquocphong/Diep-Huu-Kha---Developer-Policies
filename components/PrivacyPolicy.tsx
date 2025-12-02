import React from 'react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-200 px-8 py-10">
          <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
          <p className="mt-2 text-slate-600">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        
        <div className="px-8 py-10 prose prose-slate max-w-none text-slate-700">
          <p className="lead text-lg">
            This Privacy Policy applies to all applications and games developed by <strong>Diep Huu Kha</strong> (referred to as "I", "me", or "my"). 
            I am committed to protecting the privacy of my users ("you"). This policy explains what information I collect, how I use it, and your rights regarding your data.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">1. Information Collection</h3>
          <p>
            My applications generally do not collect personally identifiable information (PII) such as your name, address, or phone number directly. 
            However, depending on the specific app, the following data may be processed:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li><strong>Device Information:</strong> Device model, operating system version, and unique device identifiers (for analytics or advertising purposes).</li>
            <li><strong>Usage Data:</strong> Information about how you interact with the app, such as features used, time spent, and crash logs.</li>
            <li><strong>Location Data:</strong> Approximate location data (IP-based) may be collected by third-party ad networks to serve relevant ads.</li>
          </ul>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">2. Third-Party Services</h3>
          <p>
            I may use third-party services to facilitate my apps, provide services on my behalf, perform app-related services, or assist me in analyzing how my apps are used. 
            These third parties have access to your Personal Data only to perform these tasks on my behalf and are obligated not to disclose or use it for any other purpose.
          </p>
          <p className="mt-4">Common providers I may use include:</p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li><strong>AdMob (Google):</strong> For displaying advertisements.</li>
            <li><strong>Google Play Services:</strong> For authentication, gaming services, and payments.</li>
            <li><strong>Firebase Analytics:</strong> For analyzing app usage and crash reporting.</li>
          </ul>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">3. Children's Privacy</h3>
          <p>
            My services do not address anyone under the age of 13. I do not knowingly collect personally identifiable information from children under 13. 
            In the case I discover that a child under 13 has provided me with personal information, I immediately delete this from our servers. 
            If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact me so that I will be able to do necessary actions.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">4. Data Security</h3>
          <p>
            I value your trust in providing us your Personal Information, thus we are striving to use commercially acceptable means of protecting it. 
            But remember that no method of transmission over the internet, or method of electronic storage is 100% secure and reliable, and I cannot guarantee its absolute security.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">5. Changes to This Privacy Policy</h3>
          <p>
            I may update our Privacy Policy from time to time. Thus, you are advised to review this page periodically for any changes. 
            I will notify you of any changes by posting the new Privacy Policy on this page. These changes are effective immediately after they are posted on this page.
          </p>

          <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">6. Contact Us</h3>
          <p>
            If you have any questions or suggestions about my Privacy Policy, do not hesitate to contact me at 
            <a href="mailto:diephuukha@gmail.com" className="text-indigo-600 hover:text-indigo-800 font-medium ml-1">diephuukha@gmail.com</a>.
          </p>
        </div>
      </div>
    </div>
  );
};