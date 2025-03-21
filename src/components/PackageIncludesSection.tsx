// components/PackageIncludesSection.tsx
interface PackageIncludesSectionProps {
    packageIncludes: string[];
  }
  
  const PackageIncludesSection: React.FC<PackageIncludesSectionProps> = ({ packageIncludes }) => (
    <div className="mb-6 p-5 bg-stone-200 shadow-outer text-gray-800">
      <h2 className="text-xl font-bold mb-4">Package Includes</h2>
      <ul className="list-disc list-inside">
        {packageIncludes.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
  
  export default PackageIncludesSection;
  