"use client";

import React, { useState } from "react";
import PropertyRequirementLandForm from "./PropertyRequirementLandForm";
import PropertyRequirementResidentialForm from "./PropertyRequirementResidentialForm";
import PropertyRequirementCommercialForm from "./PropertyRequirementCommercialForm";
import { RadioGroup } from "@headlessui/react";
import { FaBuilding, FaHome, FaTree } from "react-icons/fa";

const propertyTypes = [
    { id: "Land" as const, name: "Land", icon: FaTree },
    { id: "Residential" as const, name: "Residential", icon: FaHome },
    { id: "Commercial" as const, name: "Commercial", icon: FaBuilding },
] as const;

type PropertyType = (typeof propertyTypes)[number];

interface PropertyRequirementFormProps {
    initialData?: any;
    onSubmit?: (data: any) => void;
}

export default function PropertyRequirementForm({ initialData, onSubmit }: PropertyRequirementFormProps) {
    const [selectedType, setSelectedType] = useState<PropertyType>(
        propertyTypes.find((type) => type.id === (initialData?.propertyType ?? "")) || propertyTypes[0]
    );

    return (
        <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <div className="space-y-8">
                {/* Header */}
                <div>
                    <h2 className="text-3xl font-bold text-slate-700">Property Requirements</h2>
                    <p className="mt-2 text-gray-600">Tell us what you're looking for</p>
                </div>

                {/* Property Type Selector */}
                <div className="w-full">
                    <RadioGroup value={selectedType} onChange={setSelectedType}>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {propertyTypes.map((type) => (
                                <RadioGroup.Option
                                    key={type.id}
                                    value={type}
                                    className={({ active, checked }) =>
                                        `${active ? "ring-2 ring-slate-500 ring-offset-2" : ""} ${
                                            checked ? "bg-gradient-to-tr from-slate-400 to-slate-500 text-white" : "bg-white"
                                        } relative flex cursor-pointer rounded-xl px-5 py-4 border border-gray-200 hover:border-slate-400 focus:outline-none transition-all duration-200`
                                    }
                                >
                                    {({ checked }) => (
                                        <div className="flex w-full items-center justify-between">
                                            <div className="flex items-center">
                                                <div className="text-sm">
                                                    <RadioGroup.Label as="p" className={`font-medium ${checked ? "text-white" : "text-slate-700"}`}>
                                                        <div className="flex items-center gap-2">
                                                            {React.createElement(type.icon, { className: `h-5 w-5 ${checked ? "text-white" : "text-slate-500"}` })}
                                                            {type.name}
                                                        </div>
                                                    </RadioGroup.Label>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </RadioGroup.Option>
                            ))}
                        </div>
                    </RadioGroup>
                </div>

                {/* Dynamic Form Based on Selection */}
                <div className="mt-8">
                    {selectedType.id === "Land" && <PropertyRequirementLandForm />}
                    {selectedType.id === "Residential" && <PropertyRequirementResidentialForm />}
                    {selectedType.id === "Commercial" && <PropertyRequirementCommercialForm />}
                </div>

                {/* Submit Button - forms handle their own submit, this is optional */}
                {onSubmit && (
                    <div className="mt-8">
                        <button
                            onClick={() => onSubmit({ type: selectedType.id })}
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-tr from-slate-400 to-slate-500 hover:from-slate-500 hover:to-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500"
                        >
                            Submit Requirements
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
