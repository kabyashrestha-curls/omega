// components/TagCloud.tsx
import { useEffect, useState } from 'react';
import { css, keyframes } from '@emotion/react';
import styled from '@emotion/styled';

interface Project {
  id: number;
  client: string;
}

const float = keyframes`
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0);
  }
`;

const Tag = styled.span<{ fontSize: string }>`
  font-size: ${({ fontSize }) => fontSize};
  font-family: 'Mystery Quest', cursive;
  color: #374151; /* Change to slate-700 from Tailwind CSS */
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  cursor: pointer;
  transition: transform 0.3s;
  animation: ${float} 3s ease-in-out infinite;

  &:hover {
    color: #6b7280; /* Change hover color to another slate shade */
    transform: scale(1.1);
  }
`;

const TagCloudContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: none;
`;

const SkeletonTag = styled.div`
  width: 100px;
  height: 20px;
  background: #e5e7eb; /* Light gray background */
  border-radius: 4px;
  animation: ${float} 3s ease-in-out infinite;
`;

const TagCloud: React.FC = () => {
  const [tags, setTags] = useState<{ [key: string]: number }>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch('/api/get-all-projects');
        if (res.ok) {
          const data: Project[] = await res.json();
          const clientCounts: { [key: string]: number } = {};

          data.forEach(project => {
            clientCounts[project.client] = (clientCounts[project.client] || 0) + 1;
          });

          setTags(clientCounts);
        } else {
          throw new Error('Error fetching projects');
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Calculate the maximum count to normalize font sizes
  const maxCount = Math.max(...Object.values(tags), 1); // Prevent division by zero

  const renderSkeleton = () => (
    <TagCloudContainer>
      {[...Array(10)].map((_, index) => (
        <SkeletonTag key={index} />
      ))}
    </TagCloudContainer>
  );

  return (
    <div className="p-4 shadow-md rounded-md">
      <h2 className="text-xl font-bold mb-4 text-slate-700 text-center">Invaluable Clients</h2>
      {loading ? renderSkeleton() : (
        <TagCloudContainer>
          {Object.keys(tags).map((tag, index) => {
            const count = tags[tag];
            const fontSize = `${1 + (count / maxCount) * 1.5}rem`; // Adjust the scaling factor as needed
            return (
              <Tag key={index} fontSize={fontSize}>
                {tag}
              </Tag>
            );
          })}
        </TagCloudContainer>
      )}
    </div>
  );
};

export default TagCloud;
