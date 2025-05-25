'use client';

import { Badge, Title, Text } from 'rizzui';
import { QRCodeSVG } from 'qrcode.react';
import { forwardRef } from 'react';

interface ReceiptDetailsProps {
  receipt?: {
    id: string;
    clientName: string;
    clientEmail: string;
    clientPhone: string;
    amount: number;
    currency?: {
      symbol: string;
    };
    paymentMethod: string;
    createdAt: string;
    boxName: string;
    reason: string;
    status: string;
    reference: string;
    paymentReference: string;
    createdBy?: {
      user?: {
        fullName: string;
      };
    };
  };
  printRef?: React.Ref<HTMLDivElement>; 
}

const ReceiptDetails = forwardRef<HTMLDivElement, ReceiptDetailsProps>(
  ({ receipt }, ref) => {
    if (!receipt) {
      return (
        <div className="text-center text-red-500">
          <Text as="b">Aucun reçu trouvé.</Text>
        </div>
      );
    }
const receiptQr = {
  clientName: receipt.clientName,
  clientEmail: receipt.clientEmail,
  clientPhone: receipt.clientPhone,
  amount: receipt.amount,
  paymentMethod: receipt.paymentMethod,
  createdAt: receipt.createdAt,
  reason: receipt.reason,
  status: receipt.status,
  reference: receipt.reference,
  paymentReference: receipt.paymentReference,
};
    return (
      <div
        ref={ref} 
        className="receipt-details relative w-full rounded-xl border border-green-700 p-5 text-lg sm:p-6 lg:p-8 2xl:p-10"
      >
        {receipt.status.toLowerCase() === 'paid' && (
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{ top: '20%', opacity: 0.2 }} 
          >
            <div
              className="flex items-center justify-center rounded-full border-4 border-green-500"
              style={{ width: '200px', height: '200px' }} 
            >
              <img
                src="/paid-img.png"
                alt="Payé"
                className="mx-auto aspect-[360/326] max-w-[200px]" 
              />
            </div>
          </div>
        )}
        <div className="mb-12 flex items-start justify-between md:mb-16 md:flex-row">
          {/* <div className="flex flex-col">
            <Title as="h6" className="mb-3 font-semibold text-xl text-gray-700">
              Reçu :
            </Title>
            <Title as="h6" className="text-2xl font-bold whitespace-nowrap">
              {receipt.paymentReference}
            </Title>
          </div> */}
          <div className="w-full text-center mb-6">
            <img
              src="/img/logo-acoriss.png"
              alt="Logo Acoriss"
              className="mx-auto max-w-[200px] xs:max-w-[300px] lg:max-w-[350px]"
            />
          </div>
          <QRCodeSVG
            value={JSON.stringify(receiptQr)}
            className="h-36 w-36 lg:h-40 lg:w-40"
          />
        </div>
        <div className="mb-12 grid gap-6 xs:grid-cols-2 sm:grid-cols-3 sm:grid-rows-1">
          <div>
            <Title as="h6" className="mb-3 font-semibold text-xl text-gray-700">
              Informations Client
            </Title>
            <Text className="mb-1.5 text-lg">
              <strong>Intitulé:</strong> {receipt.clientName || 'Non disponible'}
            </Text>
            <Text className="mb-1.5 text-lg">
              <strong>Email:</strong>{' '}
              <a
                href={`mailto:${receipt.clientEmail}`}
                className="text-blue-500 underline"
              >
                {receipt.clientEmail || 'Non disponible'}
              </a>
            </Text>
            <Text className="mb-1.5 text-lg">
              <strong>Téléphone:</strong>{' '}
              <a
                href={`tel:${receipt.clientPhone}`}
                className="text-blue-500 underline"
              >
                {receipt.clientPhone || 'Non disponible'}
              </a>
            </Text>
          </div>
          <div>
            <Title as="h6" className="mb-3 font-semibold text-xl text-gray-700">
              Détails du Paiement
            </Title>
            <Text className="mb-1.5 text-lg">
              <strong>Montant:</strong> {receipt.amount.toFixed(2)}{' '}
              {receipt.currency?.symbol || ''}
            </Text>
            <Text className="mb-1.5 text-lg">
              <strong>Reférence:</strong> {' '}
              {receipt.paymentReference || ''}
            </Text>
            <Text className="mb-1.5 text-lg">
              <strong>Mode de paiement:</strong>{' '}
              {receipt.paymentMethod || 'Non disponible'}
            </Text>
            <Text className="mb-1.5 text-lg">
              <strong>Motif:</strong> {receipt.reason || 'Non disponible'}
            </Text>
          </div>
          <div>
            <Title as="h6" className="mb-3 font-semibold text-xl text-gray-700">
              Informations Caisse
            </Title>
            <Text className="mb-1.5 text-lg">
              <strong>Opérateur:</strong>{' '}
              {receipt.createdBy?.user?.fullName || 'Silikin'}
            </Text>
            <Text className="mb-1.5 text-lg">
              <strong>Compte:</strong> {receipt.reference || 'Non disponible'}
            </Text>
            <Text className="mb-1.5 text-lg">
              <strong>Date:</strong>{' '}
              {new Date(receipt.createdAt).toLocaleString()}
            </Text>
          </div>
        </div>
        <div className="mt-10 border-t pt-4 text-center text-lg text-gray-500">
          <Text>
            62, Colonel Mondjiba - Commune de la Gombe, Kinshasa/RDC <br />
            Tél :{' '}
            <a href="tel:+243820580000" className="text-blue-500 underline">
              +243 820 580 000
            </a>
            , Email :{' '}
            <a
              href="mailto:info@acoriss.com"
              className="text-blue-500 underline"
            >
              info@acoriss.com
            </a>
            , Web :{' '}
            <a
              href="https://www.acoriss.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline"
            >
              www.acoriss.com
            </a>
          </Text>
        </div>
      </div>
    );
  }
);

ReceiptDetails.displayName = 'ReceiptDetails'; // Add displayName for debugging

export default ReceiptDetails;
