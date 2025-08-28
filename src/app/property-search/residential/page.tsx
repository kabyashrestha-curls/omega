"use client";
import React, { useState } from "react";
import PropertyRequirementResidentialForm from "../../../components/PropertyRequirements/PropertyRequirementResidentialForm";

export default function ResidentialRequirementPage() {
    return (
        <div className="min-h-screen bg-white py-12 flex items-center justify-center">
            <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8 border border-black">
                <h1 className="text-3xl font-bold text-black mb-6 text-center">Residential Property Requirements</h1>
                <PropertyRequirementResidentialForm />
            </div>
        </div>
    );
}
