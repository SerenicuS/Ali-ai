import { useState } from 'react'

function App() {
    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center">
            <div className="bg-white p-10 rounded-2xl shadow-2xl text-center max-w-md w-full">

                {/* THIS IS THE BRANDING HEADER */}
                <h1 className="text-5xl font-extrabold text-teal-600 mb-2">
                    Ali.AI
                </h1>
                <p className="text-gray-500 mb-8 font-medium">
                    Admin Dashboard
                </p>

                {/* STATUS CARD */}
                <div className="bg-teal-50 border border-teal-200 rounded-lg p-4 mb-6">
                    <p className="text-teal-800 text-sm font-bold">
                        SYSTEM STATUS
                    </p>
                    <p className="text-2xl font-black text-teal-600">
                        ONLINE 🟢
                    </p>
                </div>

                <button className="w-full bg-teal-600 text-white font-bold py-3 rounded-lg hover:bg-teal-700 transition duration-300 shadow-lg">
                    Initialize Database
                </button>

            </div>
        </div>
    )
}

export default App