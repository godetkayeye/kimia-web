'use client';

import { useGetMembersQuery } from '@core/services/memberQuery';
import { Text, Title, Avatar, Button } from 'rizzui';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { routes } from '@core/config/routes';
import { PiPlus, PiEnvelopeSimple, PiPhone } from 'react-icons/pi';
import Link from 'next/link';
import { LoadingSpinner } from '@/layouts/loading-spinner'

interface MembersListProps {
  departmentId: string;
}

export default function MembersList({ departmentId }: MembersListProps) {
  const t = useTranslations('common');
  const router = useRouter();
  const { data = [], isLoading, error } = useGetMembersQuery({
    filters: { department: departmentId, 'order[lastname]': 'asc' }
  });

  if (isLoading) {
    return (
      <div className="flex h-40 w-full items-center justify-center">
        <LoadingSpinner size="md" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <Text className="text-center text-red-500">
          Une erreur est survenue lors du chargement des membres
        </Text>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="p-6">
        <div className="flex flex-col items-center justify-center py-8">
          <Title as="h5" className="mb-2 text-center">
            Aucun membre
          </Title>
          <Text className="mb-6 text-center text-gray-500">
            Ce département ne contient pas encore de membres.
          </Text>
          <Button 
            onClick={() => router.push(routes.members.create)}
            className="mt-2"
          >
            <PiPlus className="me-1.5 h-4 w-4" />
            Ajouter un membre
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <Title as="h5">Membres ({data.length})</Title>
        <Button 
          variant="outline" 
          onClick={() => router.push(routes.members.create)}
          size="sm"
        >
          <PiPlus className="me-1.5 h-4 w-4" />
          Ajouter
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.map((member) => (
          <div key={member.id} className="overflow-hidden">
            <div className="p-5">
              <div className="mb-4 flex items-start gap-3">
                <Avatar 
                  name={`${member.firstname} ${member.lastname}`}
                  src={member.photo ? member.photo.contentUrl : undefined}
                  className="h-12 w-12 rounded-full"
                />
                <div>
                  <Link 
                    href={routes.members.view(member.id)}
                    className="block text-base font-semibold text-gray-900 hover:text-primary"
                  >
                    {member.firstname} {member.lastname}
                  </Link>
                  {member.jobTitle && (
                    <Text className="mt-0.5 text-sm text-gray-500">
                      {member.jobTitle}
                    </Text>
                  )}
                </div>
              </div>
              
              <div className="space-y-2">
                {member.email && (
                  <div className="flex items-center gap-2 text-sm">
                    <PiEnvelopeSimple className="h-4 w-4 text-gray-500" />
                    <a 
                      href={`mailto:${member.email}`}
                      className="text-gray-600 hover:text-primary"
                    >
                      {member.email}
                    </a>
                  </div>
                )}
                
                {member.phone && (
                  <div className="flex items-center gap-2 text-sm">
                    <PiPhone className="h-4 w-4 text-gray-500" />
                    <a 
                      href={`tel:${member.phone}`}
                      className="text-gray-600 hover:text-primary"
                    >
                      {member.phone}
                    </a>
                  </div>
                )}
              </div>
              
              <div className="mt-4 flex justify-end">
                <Link href={routes.members.view(member.id)}>
                  <Button variant="text" size="sm">
                    Voir le profil
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}