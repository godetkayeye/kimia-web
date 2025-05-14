          <ActionIcon
            size="sm"
            variant="outline"
            onClick={() => handleDeleteAction(record)}
            className="text-red-500 border-red-500"
          >
            <PiTrash className="h-4 w-4" />
          </ActionIcon>
          <ActionIcon
            size="sm"
            variant="outline"
            className={record.active ? "text-red-500 border-red-500" : "text-green-500 border-green-500"}
            onClick={() => {
              setSelectedAction(record);
              openModal({
                view: (
                  <DeleteConfirmationModal
                    title={record.active ? "Désactiver l'action" : "Activer l'action"}
                    description={`Êtes-vous sûr de vouloir ${record.active ? "désactiver" : "activer"} l'action "${record.name}" ?`}
                    entityId={record.id}
                    entityType={record.active ? "deactivateDepartmentAction" : "activateDepartmentAction"}
                  />
                ),
              });
            }}
          >
            {record.active ? <PiToggleRight className="h-4 w-4" /> : <PiToggleLeft className="h-4 w-4" />}
          </ActionIcon>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Actions départementales"
        breadcrumb={[
          {
            href: '/',
            name: 'Accueil',
          },
          {
            name: 'Actions départementales',
          },
        ]}
      />
      <Card className="mt-8">
        <div className="flex justify-between items-center mb-5">
          <Text className="text-lg font-semibold">Liste des actions départementales</Text>
          <Button
            onClick={handleCreateAction}
            className="flex items-center gap-1"
          >
            <PiPlusCircle className="h-4 w-4" />
            Nouvelle action
          </Button>
        </div>
        <Table
          data={departmentActions || []}
          columns={columns}
          loading={isLoading}
          scroll={{ x: 900 }}
          className="border border-gray-200 rounded-sm"
        />
      </Card>
    </>
  );
}