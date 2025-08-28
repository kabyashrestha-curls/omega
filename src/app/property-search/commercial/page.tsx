"use client";
import React from "react";
import PropertyRequirementCommercialForm from "../../../components/PropertyRequirements/PropertyRequirementCommercialForm";

export default function CommercialRequirementPage() {
    return (
        <div className="min-h-screen bg-white py-12 flex items-center justify-center">
            <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8 border border-black">
                <h1 className="text-3xl font-bold text-black mb-6 text-center">Commercial Property Requirements</h1>
                <PropertyRequirementCommercialForm />
            </div>
        </div>
    );
}
