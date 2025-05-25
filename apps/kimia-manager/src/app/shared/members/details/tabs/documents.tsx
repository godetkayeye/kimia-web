import { Box, Button } from "rizzui";
import {FiFile, FiDownload, FiEye, FiFilePlus} from "react-icons/fi";

interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedAt: string;
}

export default function Documents() {
  // Simuler des données de documents (à remplacer par des données réelles)
  const documents: Document[] = [
    {
      id: "1",
      name: "Contrat de travail.pdf",
      type: "PDF",
      size: "2.5 MB",
      uploadedAt: "2024-01-15T14:30:00",
    },
    {
      id: "2",
      name: "CV.docx",
      type: "DOCX",
      size: "1.8 MB",
      uploadedAt: "2024-01-10T09:15:00",
    },
    // Ajoutez plus de documents ici
  ];

  return (
    <Box className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Documents</h3>
        <Button variant="outline">
          <FiFilePlus className="mr-2" />
          Ajouter un document
        </Button>
      </div>
      <div className="space-y-4">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="flex items-center justify-between rounded-lg border p-4 hover:bg-gray-50"
          >
            <div className="flex items-center">
              <FiFile className="mr-3 h-6 w-6 text-blue-500" />
              <div>
                <p className="font-medium">{doc.name}</p>
                <p className="text-sm text-gray-500">
                  {doc.type} • {doc.size} • Ajouté le{" "}
                  {new Date(doc.uploadedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <FiEye className="mr-2" />
                Voir
              </Button>
              <Button variant="outline" size="sm">
                <FiDownload className="mr-2" />
                Télécharger
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Box>
  );
}