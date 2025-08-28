import React from 'react';
import CommonFields from './CommonFields';

interface LandFormProps {
    formData: any;
    onChange: (field: string, value: any) => void;
}

const LandForm: React.FC<LandFormProps> = ({ formData, onChange }) => {
    return (
        <div className="space-y-8">
            <CommonFields formData={formData} onChange={onChange} />

            {/* Plot Type */}
            <div>
                <label htmlFor="plotType" className="block text-sm font-medium text-gray-700">
                    Plot Type
                </label>
                <select
                    id="plotType"
                    name="plotType"
                    value={formData.plotType || ''}
                    onChange={(e) => onChange('plotType', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                >
                    <option value="">Select Plot Type</option>
                    <option value="residential">Residential Plot</option>
                    <option value="commercial">Commercial Plot</option>
                    <option value="agricultural">Agricultural Land</option>
                    <option value="industrial">Industrial Land</option>
                </select>
            </div>

            {/* Road Access */}
            <div>
                <label htmlFor="roadAccess" className="block text-sm font-medium text-gray-700">
                    Road Access
                </label>
                <select
                    id="roadAccess"
                    name="roadAccess"
                    value={formData.roadAccess || ''}
                    onChange={(e) => onChange('roadAccess', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                >
                    <option value="">Select Road Access</option>
                    <option value="main-road">Main Road</option>
                    <option value="by-lane">By-lane</option>
                </select>
            </div>

            {/* Land Use Permission */}
            <div>
                <label htmlFor="landUsePermission" className="block text-sm font-medium text-gray-700">
                    Land Use Permission
                </label>
                <select
                    id="landUsePermission"
                    name="landUsePermission"
                    value={formData.landUsePermission || ''}
                    onChange={(e) => onChange('landUsePermission', e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm"
                >
                    <option value="">Select Land Use Permission</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="mixed">Mixed</option>
                </select>
            </div>

            {/* Nearby Infrastructure */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nearby Infrastructure
                </label>
                <div className="grid grid-cols-2 gap-4">
                    {['Schools', 'Market', 'Highways', 'Transport'].map((infrastructure) => (
                        <div key={infrastructure} className="flex items-center">
                            <input
                                type="checkbox"
                                id={`infrastructure-${infrastructure.toLowerCase()}`}
                                name={`infrastructure-${infrastructure.toLowerCase()}`}
                                checked={formData.nearbyInfrastructure?.[infrastructure.toLowerCase()] || false}
                                onChange={(e) =>
                                    onChange('nearbyInfrastructure', {
                                        ...formData.nearbyInfrastructure,
                                        [infrastructure.toLowerCase()]: e.target.checked,
                                    })
                                }
                                className="h-4 w-4 text-slate-600 focus:ring-slate-500 border-gray-300 rounded"
                            />
                            <label
                                htmlFor={`infrastructure-${infrastructure.toLowerCase()}`}
                                className="ml-2 block text-sm text-gray-700"
                            >
                                {infrastructure}
                            </label>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LandForm;
