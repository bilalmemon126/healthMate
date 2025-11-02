import { ShieldCheck } from 'lucide-react'
import React from 'react'

function SecuritySection() {
    return (
        <section className="py-16 bg-teal-50">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <ShieldCheck className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                <h2 className="text-3xl font-semibold text-teal-700 mb-4">Your Privacy, Our Priority</h2>
                <p className="text-gray-700 text-lg">
                    All your data is encrypted and stored securely.
                    <br />
                    <span className="text-teal-800">
                        Yeh AI sirf samajhne ke liye hai, ilaaj ke liye nahi.
                    </span>
                </p>
            </div>
        </section>
    )
}

export default SecuritySection