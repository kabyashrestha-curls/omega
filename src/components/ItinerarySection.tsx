// components/ItinerarySection.tsx
interface Activity {
    title: string;
    activities: string;
    maxElevation: string;
  }
  
  interface ItinerarySectionProps {
    itinerary: Activity[];
  }
  
  const ItinerarySection: React.FC<ItinerarySectionProps> = ({ itinerary }) => (
    <div className="mb-6 p-5 bg-stone-200 shadow-outer text-gray-800">
      <h2 className="text-xl font-bold mb-4">Itinerary</h2>
      {itinerary.map((activity, index) => (
        <div key={index} className="flex items-start mb-3">
          <div className="mr-4">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-stone-400 text-white font-bold">
              Day {index + 1}
            </span>
          </div>
          <div>
            <strong className="text-lg">{activity.title}</strong>
            <p className="mt-1">{activity.activities}</p>
            <p className="text-sm text-gray-600">
              <small>Max Elevation: {activity.maxElevation}</small>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
  
  export default ItinerarySection;
  