import React, { useState } from 'react';
import {
  TrashEntity, 
  useGetTrashItemsQuery, 
  useRestoreTrashItemMutation, 
  usePurgeTrashItemMutation,
  useEmptyTrashMutation
} from '@core/services/trashQuery';
import {Box, Button, Grid, Select, Text} from "rizzui";
import Card from "@core/components/ui/Card";
import {FiDelete} from "react-icons/fi";
import {MenuItem} from "@core/ui/carbon-menu/dropdown/menu-item.tsx";

const entityTypeLabels: Record<string, string> = {
  'department_action': 'Actions départementales',
  'all': 'Tous les éléments'
};

export const TrashList: React.FC = () => {
  const [selectedEntityType, setSelectedEntityType] = useState<string>('all');
  const [restoreDialogOpen, setRestoreDialogOpen] = useState(false);
  const [purgeDialogOpen, setPurgeDialogOpen] = useState(false);
  const [emptyTrashDialogOpen, setEmptyTrashDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<TrashEntity | null>(null);
  const [restoreComment, setRestoreComment] = useState('');

  const { data: trashItems = [], isLoading, refetch } = useGetTrashItemsQuery(selectedEntityType);
  const [restoreTrashItem] = useRestoreTrashItemMutation();
  const [purgeTrashItem] = usePurgeTrashItemMutation();
  const [emptyTrash] = useEmptyTrashMutation();

  const handleEntityTypeChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    setSelectedEntityType(event.target.value as string);
  };

  const handleRestoreClick = (item: TrashEntity) => {
    setSelectedItem(item);
    setRestoreDialogOpen(true);
  };

  const handlePurgeClick = (item: TrashEntity) => {
    setSelectedItem(item);
    setPurgeDialogOpen(true);
  };

  const handleEmptyTrashClick = () => {
    setEmptyTrashDialogOpen(true);
  };

  const handleRestoreConfirm = async () => {
    if (selectedItem) {
      try {
        await restoreTrashItem({
          entityType: selectedItem.entityType,
          id: selectedItem.id,
          data: { comment: restoreComment }
        }).unwrap();
        refetch();
      } catch (error) {
        console.error('Erreur lors de la restauration:', error);
      }
    }
    setRestoreDialogOpen(false);
    setRestoreComment('');
    setSelectedItem(null);
  };

  const handlePurgeConfirm = async () => {
    if (selectedItem) {
      try {
        await purgeTrashItem({
          entityType: selectedItem.entityType,
          id: selectedItem.id
        }).unwrap();
        refetch();
      } catch (error) {
        console.error('Erreur lors de la suppression définitive:', error);
      }
    }
    setPurgeDialogOpen(false);
    setSelectedItem(null);
  };

  const handleEmptyTrashConfirm = async () => {
    try {
      await emptyTrash(selectedEntityType).unwrap();
      refetch();
    } catch (error) {
      console.error('Erreur lors du vidage de la corbeille:', error);
    }
    setEmptyTrashDialogOpen(false);
  };

  if (isLoading) {
    return <Text>Chargement de la corbeille...</Text>;
  }

  return (
    <Box>
      <Card>
        <CardContent>
          <Grid  spacing={2} alignItems="center" justifyContent="space-between">
            <Grid item xs={12} md={6}>
              <Typography variant="h5" component="h2">
                Corbeille
              </Typography>
            </Grid>
            <Grid  xs={12} md={3}>
              <Select
                value={selectedEntityType}
                onChange={handleEntityTypeChange}
                variant="outline"
              >
                <MenuItem value="all">Tous les éléments</MenuItem>
                <MenuItem value="department_action">Actions départementales</MenuItem>
                {/* Ajouter d'autres types d'entités ici */}
              </Select>            </Grid>
            <Grid  xs={12} md={3} sx={{ textAlign: 'right' }}>
              <Button
                  variant={'outline'}
                  color="danger"
                  onClick={handleEmptyTrashClick}
                  disabled={trashItems.length === 0}
              >
                <FiDelete /> Vider la corbeille
              </Button>
            </Grid>
          </Grid>

          <Divider sx={{ my: 2 }} />

          {trashItems.length === 0 ? (
              <Typography variant="body1" sx={{ textAlign: 'center', py: 4 }}>
                La corbeille est vide
              </Typography>
          ) : (
              <List>
                {trashItems.map((item) => (
                    <ListItem key={`${item.entityType}-${item.id}`} divider>
                      <ListItemText
                          primary={
                            <Typography variant="subtitle1">
                              {item.label}
                            </Typography>
                          }
                          secondary={
                            <>
                              <Typography variant="body2" component="span" color="textSecondary">
                                Type: {entityTypeLabels[item.entityType] || item.entityType}
                              </Typography>
                              <br />
                              <Typography variant="body2" component="span" color="textSecondary">
                                Supprimé le: {formatDate(item.deletedAt)}
                                {item.deletedBy && ` par ${item.deletedBy}`}
                              </Typography>
                            </>
                          }
                      />
                      <ListItemSecondaryAction>
                        <IconButton
                            edge="end"
                            aria-label="restore"
                            onClick={() => handleRestoreClick(item)}
                            title="Restaurer"
                        >
                          <RestoreIcon />
                        </IconButton>
                        <IconButton
                            edge="end"
                            aria-label="delete permanently"
                            onClick={() => handlePurgeClick(item)}
                            title="Supprimer définitivement"
                            color="error"
                            sx={{ ml: 1 }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                ))}
              </List>
          )}
        </CardContent>
      </Card>

      {/* Dialogue de restauration */}
      <Dialog open={restoreDialogOpen} onClose={() => setRestoreDialogOpen(false)}>
        <DialogTitle>Restaurer l'élément</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Vous êtes sur le point de restaurer "{selectedItem?.label}".
            Veuillez ajouter un commentaire expliquant la raison de cette restauration.
          </DialogContentText>
          <TextField
              autoFocus
              margin="dense"
              id="comment"
              label="Commentaire de restauration"
              type="text"
              fullWidth
              variant="outlined"
              value={restoreComment}
              onChange={(e) => setRestoreComment(e.target.value)}
              multiline
              rows={3}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRestoreDialogOpen(false)}>Annuler</Button>
          <Button
              onClick={handleRestoreConfirm}
              color="primary"
              disabled={!restoreComment.trim()}
          >
            Restaurer
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialogue de suppression définitive */}
      <Dialog open={purgeDialogOpen} onClose={() => setPurgeDialogOpen(false)}>
        <DialogTitle>Supprimer définitivement</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Vous êtes sur le point de supprimer définitivement "{selectedItem?.label}".
            Cette action est irréversible. Êtes-vous sûr de vouloir continuer ?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPurgeDialogOpen(false)}>Annuler</Button>
          <Button onClick={handlePurgeConfirm} color="error">
            Supprimer définitivement
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialogue de vidage de la corbeille */}
      <Dialog open={emptyTrashDialogOpen} onClose={() => setEmptyTrashDialogOpen(false)}>
        <DialogTitle>Vider la corbeille</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Vous êtes sur le point de vider la corbeille pour
            {selectedEntityType === 'all'
                ? ' tous les types d\'éléments'
                : ` les éléments de type "${entityTypeLabels[selectedEntityType] || selectedEntityType}"`}.
            Cette action est irréversible. Êtes-vous sûr de vouloir continuer ?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEmptyTrashDialogOpen(false)}>Annuler</Button>
          <Button onClick={handleEmptyTrashConfirm} color="error">
            Vider la corbeille
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TrashList;