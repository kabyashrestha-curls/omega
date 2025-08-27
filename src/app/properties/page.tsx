import PropertiesList from "@/components/PropertiesList";

export default function PropertiesPage() {
    return (
        <main className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h1 className="text-3xl font-bold text-slate-800 mb-6">Latest Properties</h1>
                <PropertiesList />
            </div>
        </main>
    );
}
