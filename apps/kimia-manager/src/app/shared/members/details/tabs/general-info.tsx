import { Member } from "@core/types/member";
import { Box } from "rizzui";
import { FiMail, FiPhone, FiMapPin, FiBriefcase, FiCalendar } from "react-icons/fi";

export default function GeneralInfo({ member }: { member: Member }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Box className="p-6">
        <h3 className="mb-4 text-lg font-semibold">Informations personnelles</h3>
        <div className="space-y-4">
          <InfoItem icon={<FiMail />} label="Email" value={member.email} />
          <InfoItem icon={<FiPhone />} label="Téléphone" value={member.phone} />
          <InfoItem icon={<FiMapPin />} label="Bureau" value={member.office} />
          <InfoItem icon={<FiBriefcase />} label="Poste" value={member.jobTitle} />
          <InfoItem
            icon={<FiCalendar />}
            label="Date d'entrée"
            value={new Date(member.startDate).toLocaleDateString()}
          />
        </div>
      </Box>

      <Box className="p-6">
        <h3 className="mb-4 text-lg font-semibold">Compétences et certifications</h3>
        <div className="space-y-4">
          <div>
            <h4 className="mb-2 font-medium">Compétences</h4>
            <div className="flex flex-wrap gap-2">
              {member.skills?.map((skill, index) => (
                <span key={index} className="rounded-full bg-gray-100 px-3 py-1 text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-2 font-medium">Certifications</h4>
            <div className="flex flex-wrap gap-2">
              {member.certifications?.map((cert, index) => (
                <span key={index} className="rounded-full bg-blue-100 px-3 py-1 text-sm">
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Box>

      <Box className="p-6">
        <h3 className="mb-4 text-lg font-semibold">Biographie</h3>
        <p className="text-gray-600">{member.biography || "Aucune biographie disponible"}</p>
      </Box>

      <Box className="p-6">
        <h3 className="mb-4 text-lg font-semibold">Notes</h3>
        <p className="text-gray-600">{member.note || "Aucune note disponible"}</p>
      </Box>
    </div>
  );
}

function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value?: string }) {
  return (
    <div className="flex items-center">
      <span className="mr-3 text-gray-500">{icon}</span>
      <div>
        <span className="text-sm text-gray-500">{label}</span>
        <p className="font-medium">{value || "Non renseigné"}</p>
      </div>
    </div>
  );
}