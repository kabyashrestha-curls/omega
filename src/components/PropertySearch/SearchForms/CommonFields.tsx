import React from 'react';
import { MapPinIcon, CurrencyDollarIcon, ArrowsPointingOutIcon } from '@heroicons/react/24/outline';
import { CommonFormData } from './types';

interface CommonFieldsProps {
    formData: Partial<CommonFormData>;
    onChange: (field: string, value: any) => void;
}

const CommonFields: React.FC<CommonFieldsProps> = ({ formData, onChange }) => {
    return (
        <div className="space-y-6">
            {/* Location Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center mb-4">
                    <MapPinIcon className="h-5 w-5 text-slate-500 mr-2" />
                    <h3 className="text-lg font-medium text-gray-900">Location Details</h3>
                </div>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                            Location
                        </label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                            <input
                                type="text"
                                id="location"
                                name="location"
                                value={formData.location || ''}
                                onChange={(e) => onChange('location', e.target.value)}
                                className="block w-full rounded-md border-gray-300 pl-4 focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                                placeholder="Enter area, locality or city"
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                                <MapPinIcon className="h-5 w-5 text-gray-400" />
                            </div>
                        </div>
                    </div>

                    {/* Preferred Areas */}
                    <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700">
                            Preferred Areas
                        </label>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {formData.preferredArea?.map((area, index) => (
                                <span
                                    key={index}
                                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-slate-100 text-slate-700"
                                >
                                    {area}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const newAreas = formData.preferredArea?.filter((_, i) => i !== index);
                                            onChange('preferredArea', newAreas);
                                        }}
                                        className="ml-2 text-slate-500 hover:text-slate-700"
                                    >
                                        ×
                                    </button>
                                </span>
                            ))}
                            <input
                                type="text"
                                placeholder="Add preferred area"
                                className="inline-flex items-center px-3 py-1 rounded-full text-sm border border-gray-300 focus:border-slate-500 focus:ring-slate-500"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        const input = e.target as HTMLInputElement;
                                        const value = input.value.trim();
                                        if (value) {
                                            const newAreas = [...(formData.preferredArea || []), value];
                                            onChange('preferredArea', newAreas);
                                            input.value = '';
                                        }
                                    }
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Budget Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center mb-4">
                    <CurrencyDollarIcon className="h-5 w-5 text-slate-500 mr-2" />
                    <h3 className="text-lg font-medium text-gray-900">Budget</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="minBudget" className="block text-sm font-medium text-gray-700">
                            Min Budget
                        </label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="text-gray-500 sm:text-sm">$</span>
                            </div>
                            <input
                                type="number"
                                id="minBudget"
                                name="minBudget"
                                value={formData.minBudget || ''}
                                onChange={(e) => onChange('minBudget', e.target.value)}
                                className="block w-full rounded-md border-gray-300 pl-7 focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                                placeholder="0"
                            />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="maxBudget" className="block text-sm font-medium text-gray-700">
                            Max Budget
                        </label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="text-gray-500 sm:text-sm">$</span>
                            </div>
                            <input
                                type="number"
                                id="maxBudget"
                                name="maxBudget"
                                value={formData.maxBudget || ''}
                                onChange={(e) => onChange('maxBudget', e.target.value)}
                                className="block w-full rounded-md border-gray-300 pl-7 focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                                placeholder="Any"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Property Size Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center mb-4">
                    <ArrowsPointingOutIcon className="h-5 w-5 text-slate-500 mr-2" />
                    <h3 className="text-lg font-medium text-gray-900">Property Size</h3>
                </div>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="size" className="block text-sm font-medium text-gray-700">
                            Size
                        </label>
                        <div className="mt-1 flex rounded-md shadow-sm">
                            <input
                                type="number"
                                id="size"
                                name="size"
                                value={formData.size || ''}
                                onChange={(e) => onChange('size', e.target.value)}
                                className="block w-full rounded-none rounded-l-md border-gray-300 focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                                placeholder="Enter size"
                            />
                            <select
                                id="sizeUnit"
                                name="sizeUnit"
                                value={formData.sizeUnit || 'sqft'}
                                onChange={(e) => onChange('sizeUnit', e.target.value)}
                                className="rounded-none rounded-r-md border-gray-300 focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                            >
                                <option value="sqft">sq.ft</option>
                                <option value="acres">acres</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Purpose Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Purpose</h3>
                <div className="grid grid-cols-3 gap-4">
                    {['buy', 'rent', 'lease'].map((p) => (
                        <div
                            key={p}
                            onClick={() => onChange('purpose', p)}
                            className={`cursor-pointer rounded-lg border p-4 text-center transition-all duration-200
                                ${formData.purpose === p
                                    ? 'border-slate-500 bg-slate-50'
                                    : 'border-gray-200 hover:border-slate-300'
                                }`}
                        >
                            {p.charAt(0).toUpperCase() + p.slice(1)}
                        </div>
                    ))}
                </div>
            </div>

            {/* Additional Preferences */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Additional Preferences</h3>
                <div className="grid grid-cols-2 gap-4">
                    {/* Property Facing */}
                    <div>
                        <label htmlFor="facing" className="block text-sm font-medium text-gray-700">
                            Property Facing
                        </label>
                        <select
                            id="facing"
                            value={formData.facing || ''}
                            onChange={(e) => onChange('facing', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                        >
                            <option value="">Select Facing</option>
                            <option value="north">North</option>
                            <option value="south">South</option>
                            <option value="east">East</option>
                            <option value="west">West</option>
                            <option value="northeast">North East</option>
                            <option value="northwest">North West</option>
                            <option value="southeast">South East</option>
                            <option value="southwest">South West</option>
                        </select>
                    </div>

                    {/* Possession Status */}
                    <div>
                        <label htmlFor="possessionStatus" className="block text-sm font-medium text-gray-700">
                            Possession Status
                        </label>
                        <select
                            id="possessionStatus"
                            value={formData.possessionStatus || ''}
                            onChange={(e) => onChange('possessionStatus', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                        >
                            <option value="">Select Status</option>
                            <option value="ready-to-move">Ready to Move</option>
                            <option value="under-construction">Under Construction</option>
                            <option value="pre-launch">Pre Launch</option>
                        </select>
                    </div>
                </div>

                {/* Nearby Locations */}
                <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nearby Locations
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {[
                            { id: 'schools', label: 'Schools' },
                            { id: 'hospitals', label: 'Hospitals' },
                            { id: 'shopping', label: 'Shopping' },
                            { id: 'restaurants', label: 'Restaurants' },
                            { id: 'parks', label: 'Parks' },
                            { id: 'transportation', label: 'Transportation' }
                        ].map((location) => (
                            <div key={location.id} className="flex items-center">
                                <input
                                    type="checkbox"
                                    id={`nearby-${location.id}`}
                                    checked={formData.nearbyLocations?.[location.id as keyof typeof formData.nearbyLocations] || false}
                                    onChange={(e) => onChange('nearbyLocations', {
                                        ...formData.nearbyLocations,
                                        [location.id]: e.target.checked
                                    })}
                                    className="h-4 w-4 text-slate-600 focus:ring-slate-500 border-gray-300 rounded"
                                />
                                <label
                                    htmlFor={`nearby-${location.id}`}
                                    className="ml-2 block text-sm text-gray-700"
                                >
                                    {location.label}
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CommonFields;
