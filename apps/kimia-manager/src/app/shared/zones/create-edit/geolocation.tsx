import React, { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import MapSelector from '@shared/map/map-selector';
import FormGroup from '@shared/form-group';

export default function Geolocation({ className }: { className?: string }) {
  const t = useTranslations();
  
  const {
    setValue,
    watch
  } = useFormContext();

  const initialData = watch();
  const [boundaries, setBoundaries] = useState([]);
  const [center, setCenter] = useState({ lat: 0, lng: 0 });

  // Initialiser les coordonnées et limites si disponibles
  useEffect(() => {
    if (initialData?.geoCoordinates && initialData.geoCoordinates.length === 2) {
      setCenter({ lat: initialData.geoCoordinates[0], lng: initialData.geoCoordinates[1] });
    }
    
    if (initialData?.boundaries && initialData.boundaries.length > 0) {
      setBoundaries(initialData.boundaries);
    }
  }, [initialData]);

  // Gérer les changements de limites sur la carte
  const handleBoundariesChange = (newBoundaries) => {
    setBoundaries(newBoundaries);
    setValue('boundaries', newBoundaries);
  };

  // Gérer les changements de centre sur la carte
  const handleCenterChange = (newCenter) => {
    setCenter(newCenter);
    setValue('geoCoordinates', [newCenter.lat, newCenter.lng]);
  };

  return (
    <FormGroup
      title={t('zone.sections.geolocation')}
      description={t('zone.sections.geolocationDesc')}
      className={className}
    >
      <div className="col-span-full">
        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-700">{t('zone.fields.mapInstructions')}</h3>
          <p className="mt-1 text-sm text-gray-500">{t('zone.helpers.mapInstructions')}</p>
        </div>
        <div className="h-[500px] w-full rounded-lg overflow-hidden border border-gray-200">
          <MapSelector
            center={center}
            boundaries={boundaries}
            onCenterChange={handleCenterChange}
            onBoundariesChange={handleBoundariesChange}
            height="500px"
          />
        </div>
      </div>
    </FormGroup>
  );
}