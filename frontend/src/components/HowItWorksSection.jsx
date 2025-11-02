import React from 'react'

function HowItWorksSection() {
    return (
        <section className="py-16 bg-white">
            <div className="max-w-5xl mx-auto px-6 text-center">
                <h2 className="text-3xl font-semibold text-accent mb-10">How It Works</h2>
                <div className="grid md:grid-cols-3 gap-10">
                    <div className="p-6 bg-bg-light rounded-2xl shadow hover:shadow-lg transition">
                        <div className="text-4xl mb-3 font-bold text-accent">1</div>
                        <h3 className="font-semibold text-lg text-accent">Upload Report</h3>
                        <p className="text-gray-600 mt-2">Select your test report (PDF or image) and upload it.</p>
                    </div>

                    <div className="p-6 bg-bg-light rounded-2xl shadow hover:shadow-lg transition">
                        <div className="text-4xl mb-3 font-bold text-accent">2</div>
                        <h3 className="font-semibold text-lg text-accent">AI Analysis</h3>
                        <p className="text-gray-600 mt-2">Gemini reads and summarizes your report instantly.</p>
                    </div>

                    <div className="p-6 bg-bg-light rounded-2xl shadow hover:shadow-lg transition">
                        <div className="text-4xl mb-3 font-bold text-accent">3</div>
                        <h3 className="font-semibold text-lg text-accent">View Summary</h3>
                        <p className="text-gray-600 mt-2">See bilingual insights + vitals in one timeline.</p>
                    </div>
                </div>
                <p className="mt-8 text-teal-700">
                    Bas upload karo, aur samajh lo – simple aur smart!
                </p>
            </div>
        </section>
    )
}

export default HowItWorksSection