import { CardWallet, PaymentCard } from '@/types';
import React from 'react';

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

  return (
    <div className="w-96 h-auto bg-gradient-to-r from-blue-700 to-blue-900 rounded-lg shadow-xl p-6 relative text-white flex flex-col gap-5">
      {wallet && !hideSolde && (
        <div className="">
          <h1 className="text-xl">
            {wallet.balance} {wallet.currency}
          </h1>
        </div>
      )}
      <div className="w-full flex items-center justify-between">
        <div className="">
          <p className="text-sm">
            {card?.client.firstname} {card?.client.lastname}
          </p>
          <p className="text-xs">VALID THRU {formattedDate}</p>
        </div>
        <div className="">
          <p className="text-xs">Payez chez</p>
          <p className="font-bold">Silikin Vilage</p>
        </div>
      </div>
    </div>
  );
};

export default PhysicalCard;
