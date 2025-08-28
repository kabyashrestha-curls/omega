import React from 'react';
import { Tab } from '@headlessui/react';
import CommonFields from './CommonFields';
import { ResidentialFormData } from './types';

interface ResidentialFormProps {
    formData: Partial<ResidentialFormData>;
    onChange: (field: string, value: any) => void;
}

const ResidentialForm: React.FC<ResidentialFormProps> = ({ formData, onChange }) => {
    return (
        <div className="space-y-8">
            <CommonFields formData={formData} onChange={onChange} />

            {/* Property Type */}
            <div>
                <label htmlFor="propertyType" className="block text-sm font-medium text-gray-700">
                    Property Type
                </label>
                <select
                    id="propertyType"
                    name="propertyType"
                    value={formData.propertyType || ''}
                    onChange={(e) => onChange('propertyType', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                >
                    <option value="">Select Property Type</option>
                    <option value="apartment">Apartment</option>
                    <option value="villa">Villa</option>
                    <option value="house">House</option>
                    <option value="flat">Flat</option>
                    <option value="studio">Studio</option>
                </select>
            </div>

            {/* Bedrooms */}
            <div>
                <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700">
                    Bedrooms
                </label>
                <select
                    id="bedrooms"
                    name="bedrooms"
                    value={formData.bedrooms || ''}
                    onChange={(e) => onChange('bedrooms', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                >
                    <option value="">Select Bedrooms</option>
                    <option value="1">1 BHK</option>
                    <option value="2">2 BHK</option>
                    <option value="3">3 BHK</option>
                    <option value="4">4 BHK</option>
                    <option value="5+">5+ BHK</option>
                </select>
            </div>

            {/* Bathrooms */}
            <div>
                <label htmlFor="bathrooms" className="block text-sm font-medium text-gray-700">
                    Bathrooms
                </label>
                <select
                    id="bathrooms"
                    name="bathrooms"
                    value={formData.bathrooms || ''}
                    onChange={(e) => onChange('bathrooms', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                >
                    <option value="">Select Bathrooms</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4+">4+</option>
                </select>
            </div>

            {/* Furnishing */}
            <div>
                <label htmlFor="furnishing" className="block text-sm font-medium text-gray-700">
                    Furnishing
                </label>
                <select
                    id="furnishing"
                    name="furnishing"
                    value={formData.furnishing || ''}
                    onChange={(e) => onChange('furnishing', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                >
                    <option value="">Select Furnishing</option>
                    <option value="furnished">Furnished</option>
                    <option value="semi-furnished">Semi-Furnished</option>
                    <option value="unfurnished">Unfurnished</option>
                </select>
            </div>

            {/* Amenities */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amenities
                </label>
                <div className="grid grid-cols-2 gap-4">
                    {['Parking', 'Balcony', 'Lift', 'Garden', 'Gym', 'Pool'].map((amenity) => {
                        const key = amenity.toLowerCase() as keyof ResidentialFormData['amenities'];
                        return (
                            <div key={amenity} className="flex items-center">
                                <input
                                    type="checkbox"
                                    id={`amenity-${String(key)}`}
                                    name={`amenity-${String(key)}`}
                                    checked={formData.amenities?.[key] || false}
                                    onChange={(e) =>
                                        onChange('amenities', {
                                            ...(formData.amenities || {}),
                                            [key]: e.target.checked,
                                        })
                                    }
                                    className="h-4 w-4 text-slate-600 focus:ring-slate-500 border-gray-300 rounded"
                                />
                                <label
                                    htmlFor={`amenity-${String(key)}`}
                                    className="ml-2 block text-sm text-gray-700"
                                >
                                    {amenity}
                                </label>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ResidentialForm;
