import React from 'react'
import { BarChart3, Brain, HeartPulse, UploadCloud } from 'lucide-react'
import { motion } from "framer-motion";

function SalutionSection() {
    return (
        <section className="py-16 bg-bg-light">
            <div className="max-w-6xl mx-auto px-6 text-center">
                <h2 className="text-3xl font-semibold text-accent mb-10">Meet HealthMate</h2>
                <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">
                    {[
                        { icon: Brain, title: "AI Explains Reports", desc: "Gemini reads and explains reports in simple English + Urdu." },
                        { icon: UploadCloud, title: "All Reports in One Place", desc: "Upload and store your medical files securely." },
                        { icon: BarChart3, title: "Track Vitals", desc: "Add and view your BP, Sugar, and Weight over time." },
                        { icon: HeartPulse, title: "Bilingual Insights", desc: "Switch easily between English & Roman Urdu summaries." },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
                            whileHover={{ scale: 1.05 }}
                        >
                            <item.icon className="text-accent w-10 h-10 mx-auto mb-4" />
                            <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                            <p className="text-gray-600 text-sm">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default SalutionSection