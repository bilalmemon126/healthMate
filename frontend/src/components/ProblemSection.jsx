import React from 'react'

function ProblemSection() {
    return (
        <section className="py-16 bg-white">
            <div className="max-w-5xl mx-auto px-6 text-center">
                <h2 className="text-3xl font-semibold text-accent mb-4">The Real-Life Problem</h2>
                <p className="text-gray-600 text-lg">
                    Every family struggles to manage test reports and prescriptions.
                    When doctors ask <span className="italic">“Pichlay reports laao”</span>,
                    we start searching WhatsApp or old folders.
                </p>
            </div>
        </section>
    )
}

export default ProblemSection