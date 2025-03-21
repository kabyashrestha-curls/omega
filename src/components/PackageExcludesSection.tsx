// components/PackageExcludesSection.tsx
interface PackageExcludesSectionProps {
    packageExcludes: string[];
  }
  
  const PackageExcludesSection: React.FC<PackageExcludesSectionProps> = ({ packageExcludes }) => (
    <div className="mb-6 p-5 bg-stone-200 shadow-outer text-gray-800">
      <h2 className="text-xl font-bold mb-4">Package Excludes</h2>
      <ul className="list-disc list-inside">
        {packageExcludes.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
  
  export default PackageExcludesSection;
  