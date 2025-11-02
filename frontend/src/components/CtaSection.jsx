import React from 'react'

function CtaSection() {
    return (
        <section className="py-20 bg-accent text-white text-center">
            <h2 className="text-4xl font-bold mb-4">Start Your Health Journey Today</h2>
            <p className="text-lg mb-6">Upload your first report and let AI make healthcare easy for you.</p>
            <button className="bg-white text-accent px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
                Get Started
            </button>
        </section>
    )
}

export default CtaSection