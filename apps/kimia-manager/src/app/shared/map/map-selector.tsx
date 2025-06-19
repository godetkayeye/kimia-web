import React, { useEffect, useState, useRef } from 'react';
import { LoadScript, GoogleMap, DrawingManager, Marker, Polygon } from '@react-google-maps/api';

// Définir les bibliothèques à charger
const libraries = ['drawing', 'places'];

interface MapSelectorProps {
  center: { lat: number; lng: number };
  boundaries?: any[];
  onCenterChange: (center: { lat: number; lng: number }) => void;
  onBoundariesChange: (boundaries: any[]) => void;
  height?: string;
  width?: string;
  zoom?: number;
  readOnly?: boolean;
}

const defaultCenter = { lat: 4.0511, lng: 9.7679 }; // Douala, Cameroun
const defaultZoom = 12;

export default function MapSelector({
  center = defaultCenter,
  boundaries = [],
  onCenterChange,
  onBoundariesChange,
  height = '400px',
  width = '100%',
  zoom = defaultZoom,
  readOnly = false
}: MapSelectorProps) {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [drawingManager, setDrawingManager] = useState<google.maps.drawing.DrawingManager | null>(null);
  const [polygon, setPolygon] = useState<google.maps.Polygon | null>(null);
  const [currentCenter, setCurrentCenter] = useState(center.lat !== 0 && center.lng !== 0 ? center : defaultCenter);
  const [currentBoundaries, setCurrentBoundaries] = useState(boundaries);
  const polygonRef = useRef<google.maps.Polygon | null>(null);

  const mapContainerStyle = {
    width,
    height,
  };

  // Options pour le gestionnaire de dessin - moved inside onLoad to ensure google is defined
  const getDrawingManagerOptions = () => {
    return {
      drawingControl: !readOnly,
      drawingControlOptions: {
        position: google.maps.ControlPosition.TOP_CENTER,
        drawingModes: [
          google.maps.drawing.OverlayType.POLYGON,
        ],
      },
      polygonOptions: {
        fillColor: '#2196F3',
        fillOpacity: 0.3,
        strokeWeight: 2,
        strokeColor: '#1976D2',
        clickable: true,
        editable: !readOnly,
        draggable: !readOnly,
        zIndex: 1,
      },
    };
  };

  // Initialiser la carte
  const onLoad = (map: google.maps.Map) => {
    setMap(map);
  };

  // Initialiser le gestionnaire de dessin
  const onDrawingManagerLoad = (drawingManager: google.maps.drawing.DrawingManager) => {
    setDrawingManager(drawingManager);
  };

  // Gérer la création d'un polygone
  const onPolygonComplete = (polygon: google.maps.Polygon) => {
    if (drawingManager) {
      drawingManager.setDrawingMode(null);
    }

    // Supprimer le polygone précédent s'il existe
    if (polygonRef.current) {
      polygonRef.current.setMap(null);
    }

    polygonRef.current = polygon;
    setPolygon(polygon);

    // Ajouter des écouteurs d'événements pour les modifications du polygone
    google.maps.event.addListener(polygon.getPath(), 'set_at', () => {
      updateBoundaries(polygon);
    });
    google.maps.event.addListener(polygon.getPath(), 'insert_at', () => {
      updateBoundaries(polygon);
    });
    google.maps.event.addListener(polygon.getPath(), 'remove_at', () => {
      updateBoundaries(polygon);
    });

    // Mettre à jour les limites
    updateBoundaries(polygon);
  };

  // Mettre à jour les limites lorsque le polygone change
  const updateBoundaries = (polygon: google.maps.Polygon) => {
    const path = polygon.getPath();
    const boundaries = [];
    for (let i = 0; i < path.getLength(); i++) {
      const point = path.getAt(i);
      boundaries.push({ lat: point.lat(), lng: point.lng() });
    }
    setCurrentBoundaries(boundaries);
    onBoundariesChange(boundaries);
  };

  // Gérer le déplacement du marqueur central
  const onMarkerDragEnd = (event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      const newCenter = {
        lat: event.latLng.lat(),
        lng: event.latLng.lng(),
      };
      setCurrentCenter(newCenter);
      onCenterChange(newCenter);
    }
  };

  // Créer un polygone à partir des limites existantes
  useEffect(() => {
    if (map && currentBoundaries.length > 0 && !polygon) {
      // Supprimer le polygone précédent s'il existe
      if (polygonRef.current) {
        polygonRef.current.setMap(null);
      }

      // Créer un nouveau polygone
      const newPolygon = new google.maps.Polygon({
        paths: currentBoundaries,
        fillColor: '#2196F3',
        fillOpacity: 0.3,
        strokeWeight: 2,
        strokeColor: '#1976D2',
        clickable: true,
        editable: !readOnly,
        draggable: !readOnly,
        map,
      });

      // Ajouter des écouteurs d'événements pour les modifications du polygone
      google.maps.event.addListener(newPolygon.getPath(), 'set_at', () => {
        updateBoundaries(newPolygon);
      });
      google.maps.event.addListener(newPolygon.getPath(), 'insert_at', () => {
        updateBoundaries(newPolygon);
      });
      google.maps.event.addListener(newPolygon.getPath(), 'remove_at', () => {
        updateBoundaries(newPolygon);
      });

      polygonRef.current = newPolygon;
      setPolygon(newPolygon);
    }
  }, [map, currentBoundaries, polygon, readOnly]);

  // Mettre à jour le centre lorsque les props changent
  useEffect(() => {
    if (center.lat !== 0 && center.lng !== 0) {
      setCurrentCenter(center);
    }
  }, [center]);

  // Mettre à jour les limites lorsque les props changent
  useEffect(() => {
    if (boundaries.length > 0) {
      setCurrentBoundaries(boundaries);
    }
  }, [boundaries]);

  return (
    <LoadScript
      googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY || ''}
      libraries={libraries as any}
    >
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={currentCenter}
        zoom={zoom}
        onLoad={onLoad}
        options={{
          mapTypeControl: true,
          streetViewControl: false,
          fullscreenControl: true,
        }}
      >
        {!readOnly && map && (
          <DrawingManager
            onLoad={onDrawingManagerLoad}
            options={getDrawingManagerOptions()}
            onPolygonComplete={onPolygonComplete}
          />
        )}

        <Marker
          position={currentCenter}
          draggable={!readOnly}
          onDragEnd={onMarkerDragEnd}
        />

        {currentBoundaries.length > 0 && !polygon && (
          <Polygon
            paths={currentBoundaries}
            options={{
              fillColor: '#2196F3',
              fillOpacity: 0.3,
              strokeWeight: 2,
              strokeColor: '#1976D2',
              clickable: true,
              editable: !readOnly,
              draggable: !readOnly,
            }}
          />
        )}
      </GoogleMap>
    </LoadScript>
  );
}