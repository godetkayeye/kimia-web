import { CardWallet, PaymentCard } from '@/types';
import Image from 'next/image';
import React from 'react';
import useOrganization from "@core/hooks/use-organization.ts";

const PhysicalCard = ({
  card,
  wallet,
  hideSolde
}: {
  card?: PaymentCard;
  wallet?: CardWallet;
  hideSolde?: boolean
}) => {
  const validDate = card ? new Date(card?.expiryAt) : new Date();
  const formattedDate = `${validDate.getMonth() + 1}/${validDate
    .getFullYear()
    .toString()
    .slice(-2)}`;
  const {organization} = useOrganization();

  return (
    <div className="w-96 h-56 bg-gradient-to-r from-blue-700 to-blue-900 rounded-lg shadow-xl p-6 relative text-white">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-lg font-semibold">RdCard</h1>
          <p className="text-sm">Privilège</p>
        </div>
        {organization?.thumbnail?.name && (
          <Image
            src={organization.thumbnail.name}
            alt="Acoriss Logo"
            className="h-8 w-auto"
            width={100}
            height={100}
          />
        )}
      </div>

      {wallet && !hideSolde && (
        <div className="absolute top-24 left-6">
          <h1 className="text-xl">
            {wallet.balance} {wallet.currency}
          </h1>
        </div>
      )}

      <div className="absolute top-16 right-6 text-2xl font-bold">
        {card?.cardNumber}
      </div>

      <div className="absolute bottom-6 left-6">
        <p className="text-xs">Payez chez</p>
        <p className="font-bold">Silikin Vilage</p>
      </div>
      <div className="absolute bottom-6 right-6 text-right">
        <p className="text-sm">
          {card?.client.firstname} {card?.client.lastname}
        </p>
        <p className="text-xs">VALID THRU {formattedDate}</p>
      </div>
    </div>
  );
};

export default PhysicalCard;
