import { CreateShipmentInput } from '@/validators/create-material.schema.ts';

export function defaultValues(shipment?: CreateShipmentInput) {
  return {
    name: shipment?.name ?? '',
    quantity: shipment?.quantity ?? 0,
    unit: shipment?.unit ?? '',
    description: shipment?.description ?? '',
    price: shipment?.price ?? '',
    supplier: shipment?.supplier ?? '',
    project: shipment?.project ?? '',
    category: shipment?.category ?? '',
    manufacturer: shipment?.manufacturer ?? '',
    warrantyExpiryDate: shipment?.warrantyExpiryDate ?? '',
    location: shipment?.location ?? '',
    serialNumber: shipment?.serialNumber ?? '',
    isActive: shipment?.isActive ?? true,
  };
}
