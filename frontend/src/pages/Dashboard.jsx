import React from "react";
import { UploadCloud, Activity, Brain, FileText, PlusCircle } from "lucide-react";
import { motion } from "framer-motion";

const Dashboard = () => {
    return (
        <div className="min-h-screen bg-bg-light font-poppins pt-24 px-6 md:px-10 py-5">
            {/* 🏠 Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-accent">Welcome Back, Bilal</h1>
                    <p className="text-gray-600 mt-1">
                        Manage your medical reports, vitals, and AI health insights all in one place.
                    </p>
                </div>
                <button className="mt-4 md:mt-0 flex items-center gap-2 bg-accent text-white px-5 py-2 rounded-lg shadow">
                    <PlusCircle size={20} /> Upload New Report
                </button>
            </div>

            {/* 📊 Stats Cards */}
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                <motion.div
                    className={`p-6 rounded-2xl shadow-sm hover:shadow-md bg-blue-100 text-accent transition`}
                    whileHover={{ scale: 1.05 }}
                >
                    <FileText className="w-8 h-8 mb-2" />
                    <h3 className="text-lg font-semibold">Total Reports</h3>
                    <p className="text-2xl font-bold">12</p>
                </motion.div>

                <motion.div
                    className={`p-6 rounded-2xl shadow-sm hover:shadow-md bg-teal-100 text-teal-700 transition`}
                    whileHover={{ scale: 1.05 }}
                >
                    <Activity className="w-8 h-8 mb-2" />
                    <h3 className="text-lg font-semibold">Vitals Tracked</h3>
                    <p className="text-2xl font-bold">8</p>
                </motion.div>

                <motion.div
                    className={`p-6 rounded-2xl shadow-sm hover:shadow-md bg-purple-100 text-purple-700 transition`}
                    whileHover={{ scale: 1.05 }}
                >
                    <Brain className="w-8 h-8 mb-2" />
                    <h3 className="text-lg font-semibold">AI Insights</h3>
                    <p className="text-2xl font-bold">5</p>
                </motion.div>

                <motion.div
                    className={`p-6 rounded-2xl shadow-sm hover:shadow-md bg-orange-100 text-orange-700 transition`}
                    whileHover={{ scale: 1.05 }}
                >
                    <UploadCloud className="w-8 h-8 mb-2" />
                    <h3 className="text-lg font-semibold">Last Upload</h3>
                    <p className="text-2xl font-bold">2 days ago</p>
                </motion.div>
            </div>

            {/* 📁 Recent Reports */}
            <div className="bg-white rounded-2xl shadow p-6 mb-10">
                <h2 className="text-2xl font-semibold text-accent mb-4">Recent Reports</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-bg-light text-text-dark">
                                <th className="py-3 px-4">Date</th>
                                <th className="py-3 px-4">Report Type</th>
                                <th className="py-3 px-4">AI Summary</th>
                                <th className="py-3 px-4 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b hover:bg-gray-50">
                                <td className="py-3 px-4">2025-10-29</td>
                                <td className="py-3 px-4">Blood Test</td>
                                <td className="py-3 px-4">Hb slightly low</td>
                                <td className="py-3 px-4 text-center">
                                    <button className="text-blue-600 hover:underline">View</button>
                                </td>
                            </tr>

                            <tr className="border-b hover:bg-gray-50">
                                <td className="py-3 px-4">2025-10-20</td>
                                <td className="py-3 px-4">Liver Function</td>
                                <td className="py-3 px-4">All normal</td>
                                <td className="py-3 px-4 text-center">
                                    <button className="text-blue-600 hover:underline">View</button>
                                </td>
                            </tr>

                            <tr className="border-b hover:bg-gray-50">
                                <td className="py-3 px-4">2025-09-15</td>
                                <td className="py-3 px-4">X-Ray Chest</td>
                                <td className="py-3 px-4">Mild infection</td>
                                <td className="py-3 px-4 text-center">
                                    <button className="text-blue-600 hover:underline">View</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 💓 Vitals Overview */}
            <div className="bg-white rounded-2xl shadow p-6">
                <h2 className="text-2xl font-semibold text-accent mb-4">Recent Vitals</h2>
                <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
                        <div
                            className="p-5 border border-gray-200 rounded-xl hover:shadow-md transition text-center"
                        >
                            <h3 className="font-semibold text-gray-700">Blood Pressure</h3>
                            <p className="text-2xl font-bold text-accent">128 / 82 mmHg</p>
                            <p className="text-sm text-gray-500">Normal</p>
                        </div>

                        <div
                            className="p-5 border border-gray-200 rounded-xl hover:shadow-md transition text-center"
                        >
                            <h3 className="font-semibold text-gray-700">Blood Sugar</h3>
                            <p className="text-2xl font-bold text-accent">95 mg/dL</p>
                            <p className="text-sm text-gray-500">Normal</p>
                        </div>

                        <div
                            className="p-5 border border-gray-200 rounded-xl hover:shadow-md transition text-center"
                        >
                            <h3 className="font-semibold text-gray-700">Weight</h3>
                            <p className="text-2xl font-bold text-accent">68 kg</p>
                            <p className="text-sm text-gray-500">Stable</p>
                        </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
