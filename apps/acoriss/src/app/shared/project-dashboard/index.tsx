'use client';

import { useEffect, useState } from 'react';
import { useGetBoxesQuery } from '@/services/boxesQuery';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from 'rizzui';
import ExportButton from "@shared//export-button.tsx";
import LastOperationsTable from '@/app/shared/financial/boxes/operations/list/last-operations-table.tsx';
import { exportToCSV } from '@core/utils/export-to-csv.ts';

function LoadingIndicator() {
  return (
    <div className="flex justify-center items-center py-4">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-500"></div>
    </div>
  );
}

export default function ProjectDashboard() {
  const { data: boxes, isLoading: isBoxesLoading } = useGetBoxesQuery({});
  const [currentBoxIndex, setCurrentBoxIndex] = useState(0);

  const currentBox = boxes?.[currentBoxIndex];

  useEffect(() => {
    if (boxes && boxes.length > 0) {
      const interval = setInterval(() => {
        setCurrentBoxIndex((prevIndex) => (prevIndex + 1) % boxes.length);
      }, 5000);

      return () => clearInterval(interval); 
    }
  }, [boxes]);

  const handlePreviousBox = () => {
    setCurrentBoxIndex((prevIndex) => (prevIndex - 1 + boxes.length) % boxes.length);
  };

  const handleNextBox = () => {
    setCurrentBoxIndex((prevIndex) => (prevIndex + 1) % boxes.length);
  };

  function handleExportAllBoxes() {
    const currentDate = new Date().toLocaleDateString('fr-CA'); 
    const title = `Rapport Journalier du ${currentDate}`;
    const footer = `Fait à Kinshasa, ${currentDate}`;
    const headers = ['Id', 'Caisse', 'Description', 'Devise', 'Solde', 'État', 'Type', 'Date'];

    const dataWithStructure = [
      [''],
      [''],
      ['Acoriss'], // Logo placeholder
      [''],
      [title],
      [],
      headers, 
      ...boxes.map((item) => [
        item.id,
        item.name,
        item.description || '',
        item.currency?.code,
        item.balance,
        item.isActive ? 'Actif' : 'Inactif',
        item.type,
        new Date().toLocaleDateString(),
      ]),
      [],
      [footer], 
    ];

    exportToCSV(dataWithStructure, `Rapport_caisse_${currentDate}`);
  }

  if (isBoxesLoading) {
    return <LoadingIndicator />;
  }

  if (!boxes || boxes.length === 0) {
    return <p className="text-center">Aucune caisse disponible.</p>;
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md px-4 py-2 shadow-sm"
            onClick={handlePreviousBox}
          >
            ← Précédent
          </Button>
          <Button
            variant="outline"
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md px-4 py-2 shadow-sm"
            onClick={handleNextBox}
          >
            Suivant →
          </Button>
        </div>
        <Button
          variant="outline"
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md px-4 py-2 shadow-sm"
          onClick={handleExportAllBoxes}
        >
          Exporter Rapport
        </Button>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentBox.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5 }}
          className="border border-muted rounded-md p-6 shadow-md"
        >
          <h2 className="text-md font-semibold">Caisse: {currentBox.name}</h2>
          <p><strong>Solde:</strong> {currentBox.balance} {currentBox.currency?.code}</p>
          <p><strong>Type:</strong> {currentBox.type}</p>
          <p><strong>État:</strong> {currentBox.isActive ? 'Actif' : 'Inactif'}</p>
          <p><strong>Description:</strong> {currentBox.description || 'Aucune description'}</p>
        </motion.div>
      </AnimatePresence>
      <div className="border border-muted rounded-md p-6 shadow-md">
        <h3 className="text-md font-semibold">Dernières opérations</h3>
        <LastOperationsTable />
      </div>
    </div>
  );
}
