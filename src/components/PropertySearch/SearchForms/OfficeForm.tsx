import React from 'react';
import CommonFields from './CommonFields';

interface OfficeFormProps {
    formData: any;
    onChange: (field: string, value: any) => void;
}

const OfficeForm: React.FC<OfficeFormProps> = ({ formData, onChange }) => {
    return (
        <div className="space-y-8">
            <CommonFields formData={formData} onChange={onChange} />

            {/* Office Type */}
            <div>
                <label htmlFor="officeType" className="block text-sm font-medium text-gray-700">
                    Office Type
                </label>
                <select
                    id="officeType"
                    name="officeType"
                    value={formData.officeType || ''}
                    onChange={(e) => onChange('officeType', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                >
                    <option value="">Select Office Type</option>
                    <option value="coworking">Coworking</option>
                    <option value="commercial-building">Commercial Building</option>
                    <option value="shop">Shop</option>
                    <option value="showroom">Showroom</option>
                    <option value="warehouse">Warehouse</option>
                </select>
            </div>

            {/* Carpet Area */}
            <div>
                <label htmlFor="carpetArea" className="block text-sm font-medium text-gray-700">
                    Carpet Area (sq.ft)
                </label>
                <input
                    type="number"
                    id="carpetArea"
                    name="carpetArea"
                    value={formData.carpetArea || ''}
                    onChange={(e) => onChange('carpetArea', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                />
            </div>

            {/* Parking Slots */}
            <div>
                <label htmlFor="parkingSlots" className="block text-sm font-medium text-gray-700">
                    Parking Slots
                </label>
                <input
                    type="number"
                    id="parkingSlots"
                    name="parkingSlots"
                    value={formData.parkingSlots || ''}
                    onChange={(e) => onChange('parkingSlots', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                />
            </div>

            {/* Facilities */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Facilities
                </label>
                <div className="grid grid-cols-2 gap-4">
                    {['Power Backup', 'Lift', 'Security', 'Internet Ready'].map((facility) => (
                        <div key={facility} className="flex items-center">
                            <input
                                type="checkbox"
                                id={`facility-${facility.toLowerCase().replace(' ', '-')}`}
                                name={`facility-${facility.toLowerCase().replace(' ', '-')}`}
                                checked={formData.facilities?.[facility.toLowerCase().replace(' ', '-')] || false}
                                onChange={(e) =>
                                    onChange('facilities', {
                                        ...formData.facilities,
                                        [facility.toLowerCase().replace(' ', '-')]: e.target.checked,
                                    })
                                }
                                className="h-4 w-4 text-slate-600 focus:ring-slate-500 border-gray-300 rounded"
                            />
                            <label
                                htmlFor={`facility-${facility.toLowerCase().replace(' ', '-')}`}
                                className="ml-2 block text-sm text-gray-700"
                            >
                                {facility}
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lease Terms */}
            <div>
                <label htmlFor="leaseTerms" className="block text-sm font-medium text-gray-700">
                    Lease Terms
                </label>
                <select
                    id="leaseTerms"
                    name="leaseTerms"
                    value={formData.leaseTerms || ''}
                    onChange={(e) => onChange('leaseTerms', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                >
                    <option value="">Select Lease Terms</option>
                    <option value="short-term">Short-term</option>
                    <option value="long-term">Long-term</option>
                    <option value="buy-option">Buy Option</option>
                </select>
            </div>
        </div>
    );
};

export default OfficeForm;
