'use client';

import { useState } from 'react';
import { useRouter } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { routes } from '@core/config/routes';
import { useBulkCreateArticleCategoriesMutation } from '@core/services/articleCategoryQuery';
import { Button, Text, Title } from 'rizzui';
import toast from 'react-hot-toast';
import cn from '@core/utils/class-names';
import { ArticleCategory } from '@core/types/article-category';

export default function ImportCategoriesForm() {
  const t = useTranslations('common');
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<Partial<ArticleCategory>[]>([]);
  const [bulkCreateCategories] = useBulkCreateArticleCategoriesMutation();

  const handleFileChange = async (files: File[]) => {
    if (files.length === 0) {
      setFile(null);
      setPreview([]);
      return;
    }

    const selectedFile = files[0];
    setFile(selectedFile);

    try {
      const content = await selectedFile.text();
      const parsed = parseCSV(content);
      
      // Transform CSV data to match ArticleCategory structure
      const categories = parsed.map((row: any) => ({
        name: row.name || row.Name || '',
        description: row.description || row.Description || '',
        isVisible: row.isVisible === 'true' || row.isVisible === 'Oui' || row.isVisible === true,
        isActive: row.isActive === 'true' || row.isActive === 'Oui' || row.isActive === true,
        displayOrder: parseInt(row.displayOrder || '0', 10),
      }));

      setPreview(categories.slice(0, 5)); // Show first 5 items as preview
    } catch (error) {
      console.error('Error parsing CSV:', error);
      toast.error('Erreur lors de la lecture du fichier CSV');
      setFile(null);
      setPreview([]);
    }
  };

  const handleImport = async () => {
    if (!file) {
      toast.error('Veuillez sélectionner un fichier CSV');
      return;
    }

    setIsLoading(true);
    try {
      const content = await file.text();
      const parsed = parseCSV(content);
      
      // Transform CSV data to match ArticleCategory structure
      const categories = parsed.map((row: any) => ({
        name: row.name || row.Name || '',
        description: row.description || row.Description || '',
        isVisible: row.isVisible === 'true' || row.isVisible === 'Oui' || row.isVisible === true,
        isActive: row.isActive === 'true' || row.isActive === 'Oui' || row.isActive === true,
        displayOrder: parseInt(row.displayOrder || '0', 10),
      }));

      await bulkCreateCategories({ categories }).unwrap();
      toast.success(`${categories.length} catégorie(s) importée(s) avec succès`);
      router.push(routes.articles.categories.list);
    } catch (error) {
      console.error('Error importing categories:', error);
      toast.error('Une erreur est survenue lors de l\'importation');
    } finally {
      setIsLoading(false);
    }
  };

  const downloadTemplate = () => {
    const headers = 'name,description,isVisible,isActive,displayOrder\n';
    const sampleData = 'Catégorie exemple,Description de la catégorie,true,true,0\n';
    const csvContent = headers + sampleData;
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'template_categories.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={cn('mx-auto w-full max-w-[1120px]')}>
      <div className="mb-6 rounded-lg border border-gray-200 p-5">
        <Title as="h4" className="mb-2">
          Instructions d'importation
        </Title>
        <Text className="mb-4">
          Téléchargez le modèle CSV, remplissez-le avec vos données et importez-le.
        </Text>
        <Button variant="outline" onClick={downloadTemplate}>
          Télécharger le modèle CSV
        </Button>
      </div>

      <div className="mb-6 rounded-lg border border-gray-200 p-5">
        <Title as="h4" className="mb-4">
          Importer des catégories
        </Title>
        <FileUpload
          accept=".csv"
          multiple={false}
          onChange={handleFileChange}
        />
      </div>

      {preview.length > 0 && (
          <div className="mb-6 rounded-lg border border-gray-200 p-5">
            <Title as="h4" className="mb-4">
              Aperçu des données
            </Title>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Visible</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actif</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ordre</th>
                </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                {preview.map((category, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{category.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{category.description || '-'}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{category.isVisible ? 'Oui' : 'Non'}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{category.isActive ? 'Oui' : 'Non'}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{category.displayOrder}</td>
                    </tr>
                ))}
                </tbody>
              </table>
            </div>
            <Text className="mt-4 text-sm text-gray-500">
              Affichage des 5 premières lignes uniquement. Le fichier contient plus de données.
            </Text>
          </div>
      )}

      <div className="mt-8 flex justify-end gap-4">
        <Button
            variant="outline"
            onClick={() => router.push(routes.articleCategories.list)}
            className="w-full sm:w-auto"
        >
          {t('button-cancel')}
        </Button>
        <Button
            onClick={handleImport}
            isLoading={isLoading}
            disabled={!file}
            className="w-full sm:w-auto"
        >
          <PiUploadSimpleBold className="me-1.5 h-4 w-4" />
          {t('button-import')}
        </Button>
      </div>
    </div>
  );
}