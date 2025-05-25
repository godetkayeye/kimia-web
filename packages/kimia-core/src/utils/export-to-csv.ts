/**
 * Exporte des données au format CSV
 * @param data Données à exporter
 * @param headers En-têtes du fichier CSV (séparés par des virgules)
 * @param filename Nom du fichier sans extension
 * @param mapFunction Fonction de mapping pour transformer les données
 */
export function exportToCSV<T>(
  data: T[],
  headers: string,
  filename: string,
  mapFunction: (item: T) => Record<string, any>
): void {
  if (!data || data.length === 0) {
    console.error('Aucune donnée à exporter');
    return;
  }

  try {
    // Transformer les données avec la fonction de mapping
    const mappedData = data.map(mapFunction);
    
    // Créer les lignes CSV
    const csvRows = [];
    
    // Ajouter les en-têtes
    csvRows.push(headers);
    
    // Ajouter les données
    for (const row of mappedData) {
      const values = Object.values(row);
      const escapedValues = values.map(value => {
        // Échapper les guillemets et les virgules
        if (typeof value === 'string') {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      });
      csvRows.push(escapedValues.join(','));
    }
    
    // Créer le contenu CSV
    const csvContent = csvRows.join('\n');
    
    // Créer un Blob avec le contenu CSV
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    
    // Créer un lien pour télécharger le fichier
    const link = document.createElement('a');
    
    // Créer une URL pour le Blob
    const url = URL.createObjectURL(blob);
    
    // Configurer le lien
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    link.style.visibility = 'hidden';
    
    // Ajouter le lien au DOM
    document.body.appendChild(link);
    
    // Cliquer sur le lien pour déclencher le téléchargement
    link.click();
    
    // Nettoyer
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Erreur lors de l\'exportation CSV:', error);
  }
}
