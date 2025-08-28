"use client"
import React, { useState } from "react";

type Errors = { [k: string]: string };

export default function PropertyRequirementResidentialForm() {
    const [form, setForm] = useState({
        fullName: "",
        email: "",
        phone: "",
        propertyFor: "Buy",
        bedrooms: "",
    bathrooms: "",
    storey: "",
        furnishing: "Any",
        budgetMin: "",
        budgetMax: "",
        city: "",
        locality: "",
        moveInDate: "",
        additionalInfo: "",
    });
    const [errors, setErrors] = useState<Errors>({});
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState<string | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    function update(field: string, value: string) {
        setForm((s) => ({ ...s, [field]: value }));
        setErrors((e) => ({ ...e, [field]: "" }));
    }

    function validate() {
        const e: Errors = {};
        if (!form.fullName.trim()) e.fullName = "Name is required";
        if (!form.email.trim()) e.email = "Email is required";
        if (!form.phone.trim()) e.phone = "Phone is required";
        if (!form.city.trim()) e.city = "City is required";
        return e;
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setSuccess(null);
        setErrorMsg(null);
        const v = validate();
        if (Object.keys(v).length) {
            setErrors(v);
            return;
        }
        setSubmitting(true);
        try {
            const res = await fetch('/api/property-requirement', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ type: 'Residential', data: form }),
            });
            if (!res.ok) throw new Error('Server error');
            setSuccess('Request sent. Our team will contact you soon.');
            setForm({
                fullName: "",
                email: "",
                phone: "",
                propertyFor: "Buy",
                bedrooms: "",
                bathrooms: "",
                storey: "",
                furnishing: "Any",
                budgetMin: "",
                budgetMax: "",
                city: "",
                locality: "",
                moveInDate: "",
                additionalInfo: "",
            });
        } catch (err: any) {
            setErrorMsg(err?.message || 'Failed to send request');
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="max-w-3xl mx-auto p-8 bg-white rounded-xl shadow-xl border border-black">
            <h2 className="text-2xl font-bold text-black mb-1">Residential Requirement</h2>
            <p className="text-sm text-black/70 mb-4">Tell us what you're looking for — we'll email these details to our team.</p>
            <div className="h-px bg-black/10 mb-6" />

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-black uppercase tracking-wider">Full name *</label>
                        <input value={form.fullName} onChange={(e) => update('fullName', e.target.value)} className="mt-1 w-full rounded-md bg-white text-black p-3 border border-black focus:outline-none focus:ring-2 focus:ring-black placeholder-gray-500" />
                        {errors.fullName && <p className="text-xs text-rose-400 mt-1">{errors.fullName}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-black uppercase tracking-wider">Email *</label>
                        <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} className="mt-1 w-full rounded-md bg-white text-black p-3 border border-black focus:outline-none focus:ring-2 focus:ring-black placeholder-gray-500" />
                        {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-black uppercase tracking-wider">Phone *</label>
                        <input value={form.phone} onChange={(e) => update('phone', e.target.value)} className="mt-1 w-full rounded-md bg-white text-black p-3 border border-black focus:outline-none focus:ring-2 focus:ring-black placeholder-gray-500" />
                        {errors.phone && <p className="text-xs text-rose-400 mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-black uppercase tracking-wider">City *</label>
                        <input value={form.city} onChange={(e) => update('city', e.target.value)} className="mt-1 w-full rounded-md bg-white text-black p-3 border border-black focus:outline-none focus:ring-2 focus:ring-black placeholder-gray-500" />
                        {errors.city && <p className="text-xs text-rose-400 mt-1">{errors.city}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-black uppercase tracking-wider">Property for</label>
                        <select value={form.propertyFor} onChange={(e) => update('propertyFor', e.target.value)} className="mt-1 w-full rounded-md bg-white text-black p-3 border border-black focus:outline-none focus:ring-2 focus:ring-black">
                            <option>Buy</option>
                            <option>Rent</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-black uppercase tracking-wider">Bedrooms</label>
                        <input value={form.bedrooms} onChange={(e) => update('bedrooms', e.target.value)} className="mt-1 w-full rounded-md bg-white text-black p-3 border border-black focus:outline-none focus:ring-2 focus:ring-black" placeholder="e.g. 2, 3+" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-black uppercase tracking-wider">Storey</label>
                        <input value={form.storey} onChange={(e) => update('storey', e.target.value)} className="mt-1 w-full rounded-md bg-white text-black p-3 border border-black focus:outline-none focus:ring-2 focus:ring-black" placeholder="e.g. 1, 2" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-black uppercase tracking-wider">Budget min</label>
                        <input value={form.budgetMin} onChange={(e) => update('budgetMin', e.target.value)} className="mt-1 w-full rounded-md bg-white text-black p-3 border border-black focus:outline-none focus:ring-2 focus:ring-black" placeholder="e.g. 25,00,000" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-black uppercase tracking-wider">Budget max</label>
                        <input value={form.budgetMax} onChange={(e) => update('budgetMax', e.target.value)} className="mt-1 w-full rounded-md bg-white text-black p-3 border border-black focus:outline-none focus:ring-2 focus:ring-black" placeholder="e.g. 50,00,000" />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-black uppercase tracking-wider">Locality / Landmark</label>
                    <input value={form.locality} onChange={(e) => update('locality', e.target.value)} className="mt-1 w-full rounded-md bg-white text-black p-3 border border-black focus:outline-none focus:ring-2 focus:ring-black" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-black uppercase tracking-wider">Furnishing</label>
                        <select value={form.furnishing} onChange={(e) => update('furnishing', e.target.value)} className="mt-1 w-full rounded-md bg-white text-black p-3 border border-black focus:outline-none focus:ring-2 focus:ring-black">
                            <option>Any</option>
                            <option>Furnished</option>
                            <option>Semi-furnished</option>
                            <option>Unfurnished</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-black uppercase tracking-wider">Preferred move-in</label>
                        <input type="date" value={form.moveInDate} onChange={(e) => update('moveInDate', e.target.value)} className="mt-1 w-full rounded-md bg-white text-black p-3 border border-black focus:outline-none focus:ring-2 focus:ring-black" />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-black uppercase tracking-wider">Additional info</label>
                    <textarea value={form.additionalInfo} onChange={(e) => update('additionalInfo', e.target.value)} className="mt-1 w-full rounded-md bg-white text-black p-3 min-h-[120px] border border-black focus:outline-none focus:ring-2 focus:ring-black" />
                </div>

                <div className="flex items-center gap-3">
                    <button type="submit" disabled={submitting} className="px-5 py-3 rounded-md bg-black hover:bg-gray-900 text-white font-semibold shadow">
                        {submitting ? 'Sending...' : 'Send Requirement'}
                    </button>
                    {success && <span className="text-sm text-emerald-400">{success}</span>}
                    {errorMsg && <span className="text-sm text-rose-400">{errorMsg}</span>}
                </div>
            </form>
        </div>
    );
}
