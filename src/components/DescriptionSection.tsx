// components/DescriptionSection.tsx
import DOMPurify from 'dompurify';

interface DescriptionSectionProps {
    description: string;
  }


  const DescriptionSection: React.FC<DescriptionSectionProps> = ({ description }) => {
    const sanitizedHtml = DOMPurify.sanitize(description);
    
    return (
      <div className="prose prose-lg max-w-none px-7 py-2 bg-stone-200 shadow-outer text-gray-800">
        <div className="mt-3" dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />
      </div>
    );
  };
  
  
  
  
  

  
  
  export default DescriptionSection;
  