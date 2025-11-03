import React from 'react';
import { Shield, AlertTriangle, CheckCircle, FileText, Settings, HelpCircle } from 'lucide-react';

const Mitigation = () => {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent mb-2">
            Threat Mitigation
          </h1>
          <p className="text-slate-600 text-lg">
            Security recommendations and response strategies for detected threats
          </p>
        </div>

        {/* Threat Response */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-slate-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl">
                <AlertTriangle className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
                Immediate Response
              </h2>
            </div>
            <div className="space-y-4">
              <div className="p-5 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl border border-red-200 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300">
                <h3 className="font-bold text-red-900 mb-3 flex items-center space-x-2">
                  <span>🚨</span>
                  <span>High-Risk Detection</span>
                </h3>
                <ul className="text-sm text-red-800 space-y-2">
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                    <span>Immediately quarantine the file</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                    <span>Disconnect from network if necessary</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                    <span>Notify security team</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                    <span>Preserve evidence for analysis</span>
                  </li>
                </ul>
              </div>
              <div className="p-5 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200 hover:shadow-lg hover:shadow-amber-500/20 transition-all duration-300">
                <h3 className="font-bold text-amber-900 mb-3 flex items-center space-x-2">
                  <span>⚠️</span>
                  <span>Medium-Risk Detection</span>
                </h3>
                <ul className="text-sm text-amber-800 space-y-2">
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span>
                    <span>Isolate file for further analysis</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span>
                    <span>Run additional security scans</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span>
                    <span>Monitor system behavior</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span>
                    <span>Document findings</span>
                  </li>
                </ul>
              </div>
              <div className="p-5 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300">
                <h3 className="font-bold text-emerald-900 mb-3 flex items-center space-x-2">
                  <span>✅</span>
                  <span>Low-Risk Detection</span>
                </h3>
                <ul className="text-sm text-emerald-800 space-y-2">
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                    <span>Continue normal operations</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                    <span>Maintain standard security protocols</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                    <span>Regular monitoring recommended</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                    <span>Update threat intelligence</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-slate-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Preventive Measures
              </h2>
            </div>
            <div className="space-y-4">
              <div className="p-5 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
                <h3 className="font-bold text-blue-900 mb-3">System Hardening</h3>
                <ul className="text-sm text-blue-800 space-y-2">
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    <span>Enable Windows Defender</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    <span>Keep systems updated</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    <span>Use application whitelisting</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    <span>Implement network segmentation</span>
                  </li>
                </ul>
              </div>
              <div className="p-5 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
                <h3 className="font-bold text-purple-900 mb-3">Monitoring</h3>
                <ul className="text-sm text-purple-800 space-y-2">
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
                    <span>Deploy endpoint detection</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
                    <span>Monitor network traffic</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
                    <span>Track file modifications</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
                    <span>Set up alerting systems</span>
                  </li>
                </ul>
              </div>
              <div className="p-5 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/20 transition-all duration-300">
                <h3 className="font-bold text-indigo-900 mb-3">Backup Strategy</h3>
                <ul className="text-sm text-indigo-800 space-y-2">
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
                    <span>Regular automated backups</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
                    <span>Offline backup storage</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
                    <span>Test restore procedures</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
                    <span>Version control systems</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Response Procedures */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-8 border border-slate-200">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl">
              <Settings className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Response Procedures
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-slate-900 mb-4 text-lg">Incident Response Plan</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl border border-red-200 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-600 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-lg flex-shrink-0">1</div>
                  <div>
                    <p className="font-bold text-red-900">Detection & Analysis</p>
                    <p className="text-sm text-red-700">Identify and analyze the threat</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200 hover:shadow-lg hover:shadow-amber-500/20 transition-all duration-300">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-lg flex-shrink-0">2</div>
                  <div>
                    <p className="font-bold text-amber-900">Containment</p>
                    <p className="text-sm text-amber-700">Isolate affected systems</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-lg flex-shrink-0">3</div>
                  <div>
                    <p className="font-bold text-blue-900">Eradication</p>
                    <p className="text-sm text-blue-700">Remove threat from systems</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-full flex items-center justify-center text-lg font-bold shadow-lg flex-shrink-0">4</div>
                  <div>
                    <p className="font-bold text-emerald-900">Recovery</p>
                    <p className="text-sm text-emerald-700">Restore normal operations</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-slate-900 mb-4 text-lg">Communication Plan</h3>
              <div className="space-y-4">
                <div className="p-5 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl border border-red-200 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300">
                  <p className="font-bold text-red-900 mb-1">Internal Team</p>
                  <p className="text-sm text-red-700">Notify security team immediately</p>
                </div>
                <div className="p-5 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200 hover:shadow-lg hover:shadow-amber-500/20 transition-all duration-300">
                  <p className="font-bold text-amber-900 mb-1">Management</p>
                  <p className="text-sm text-amber-700">Escalate to leadership if needed</p>
                </div>
                <div className="p-5 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
                  <p className="font-bold text-blue-900 mb-1">External Partners</p>
                  <p className="text-sm text-blue-700">Contact law enforcement if required</p>
                </div>
                <div className="p-5 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300">
                  <p className="font-bold text-emerald-900 mb-1">Documentation</p>
                  <p className="text-sm text-emerald-700">Maintain detailed incident logs</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Resources */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-slate-200">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-slate-500 to-purple-600 rounded-xl">
              <HelpCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-purple-900 bg-clip-text text-transparent">
              Additional Resources
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl border border-slate-200 hover:shadow-lg hover:shadow-slate-500/20 transition-all duration-300">
              <h3 className="font-bold text-slate-900 mb-3">Documentation</h3>
              <ul className="text-sm text-slate-700 space-y-2">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span>
                  <span>Incident response procedures</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span>
                  <span>Security policy guidelines</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span>
                  <span>Threat intelligence reports</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span>
                  <span>Best practices documentation</span>
                </li>
              </ul>
            </div>

            <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
              <h3 className="font-bold text-blue-900 mb-3">Tools & Services</h3>
              <ul className="text-sm text-blue-800 space-y-2">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  <span>Antivirus software</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  <span>Endpoint detection systems</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  <span>Network monitoring tools</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  <span>Backup solutions</span>
                </li>
              </ul>
            </div>

            <div className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300">
              <h3 className="font-bold text-emerald-900 mb-3">Support Contacts</h3>
              <ul className="text-sm text-emerald-800 space-y-2">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                  <span>Security team: ext. 1234</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                  <span>IT support: ext. 5678</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                  <span>Emergency hotline: 911</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                  <span>External security vendor</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mitigation;
