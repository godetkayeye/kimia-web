import { Box } from "rizzui";
import { FiActivity, FiClock } from "react-icons/fi";

interface Activity {
  id: string;
  type: string;
  description: string;
  date: string;
}

export default function Activities() {
  // Simuler des données d'activité (à remplacer par des données réelles)
  const activities: Activity[] = [
    {
      id: "1",
      type: "connection",
      description: "S'est connecté au système",
      date: "2024-01-20T10:30:00",
    },
    {
      id: "2",
      type: "document",
      description: "A ajouté un nouveau document",
      date: "2024-01-19T15:45:00",
    },
    // Ajoutez plus d'activités ici
  ];

  return (
    <Box className="p-6">
      <h3 className="mb-6 text-lg font-semibold">Journal d'activités</h3>
      <div className="space-y-6">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start border-b pb-4 last:border-0">
            <div className="mr-4 rounded-full bg-blue-100 p-2">
              <FiActivity className="text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium">{activity.description}</p>
              <div className="mt-1 flex items-center text-sm text-gray-500">
                <FiClock className="mr-1" />
                {new Date(activity.date).toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Box>
  );
}