"use client"

import {useTranslations} from "next-intl";
import {FormEvent, useEffect, useMemo, useState} from "react";
import {Button, Input, Select, Text, Title, Tooltip} from "rizzui";
import {PiPlusBold} from "react-icons/pi";
import {Currency} from "@core/types/currency";
import {useSelector} from "react-redux";
import {useAmountResolver} from "@/hooks/use-amount-resolver";
import {PaymentGateway} from "@core/config/enums";
import {useCreateOrderMutation} from "@core/services/orderQuery";
import toast from "react-hot-toast";
import TrashIcon from "@core/components/icons/trash";
import {RootState} from "@/store";
import {generateUniqueString} from "@core/utils/generate-unique-string";
import cn from "@core/utils/class-names";
import {ArticleDepartment} from "@core/types/article-department";
import useOrganization from "@/hooks/use-organization";
import {useGetCurrenciesQuery} from "@core/services/currencyQuery";
import {ArticleCombination} from "@core/types/article";
import {OrderCombination} from "@core/types/order";

type CashBillet = {
  currency?: Currency
  amount?: number
  id: string
}

export default function CashInPaymentMethod(
  {
    closeModal,
    className,
    setLoading,
    total,
    resetCart
  }: {
    closeModal?: () => any
    className?: string
    setLoading: (v: boolean) => any
    total: number
    resetCart: () => any
  }) {
  const t = useTranslations("");
  const {currentCurrency} = useOrganization();
  const {data: currencies = []} = useGetCurrenciesQuery();

  const [billets, setBillets] = useState<CashBillet[]>([{ id: generateUniqueString(), currency: currentCurrency }])
  const { convertAmount, convertAmountCurrency } = useAmountResolver()
  const cartState = useSelector((state: RootState) => state.cart);
  const [createOrder, { isLoading }] = useCreateOrderMutation();

  // Mettre à jour le loading state parent
  useEffect(() => {
    setLoading(isLoading);
  }, [isLoading, setLoading]);

  const addBillet = () => {
    setBillets(prev => [...prev, { 
      id: generateUniqueString(), 
      currency: currentCurrency 
    }]);
  }

  const removeBillet = (id: string) => {
    setBillets((prev) => prev.filter(b => b.id !== id));
  }

  const updateBillet = (billet: CashBillet) => {
    setBillets(prev => prev.map((b) => {
      if (b.id !== billet.id) return b;
      return { ...billet };
    }));
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (isDisabled) return;
    
    const items = (cartState.items as ArticleDepartment[]).map((a) => ({
      article: `api/article_departments/${a.id}`,
      quantity: a.quantity ?? 1,
    }));
    const combinationsItems = (cartState.combinations as OrderCombination[]).map((c) => ({
      ...c,
      category: `api/article_categories/${c.category.id}`,
      items: c.items.map((i: any) => ({
        article: `api/article_departments/${i.article.id}`,
        quantity: i.quantity ?? 1,
      })),
    }));
    
    const body = {
      items,
      combinationsItems,
      method: PaymentGateway.CASH,
      currency: currentCurrency?.code,
      payouts: billets
        .filter(billet => billet.amount && billet.currency)
        .map((billet) => ({
          amount: billet.amount,
          currency: billet.currency?.code,
        })),
      department: cartState?.table
    };
    
    try {
      const result = await createOrder(body).unwrap();

      if (result) {
        resetCart();
        closeModal?.();
      }

      toast.success(<Text as="b">{t("pos.order.message.success")}</Text>);
    } catch (e) {
      console.error(e);
      toast.error(<Text as="b">{t("pos.order.message.error")}</Text>);
    }
  };

  const customerTotal = useMemo(() => {
    return billets
      .filter(b => b.amount && b.currency)
      .reduce((acc, curr) => acc + convertAmount(curr.amount!, curr.currency!.code), 0);
  }, [billets, convertAmount]);

  const isDisabled = useMemo(() => {
    return (customerTotal < total) || 
           !billets.length || 
           billets.some(b => !b.amount || !b.currency?.id) || 
           isLoading;
  }, [customerTotal, total, billets, isLoading]);

  const isAddButtonDisabled = useMemo(() => {
    return customerTotal >= total || !currentCurrency || isLoading;
  }, [customerTotal, currentCurrency, total, isLoading]);

  const toReturn = useMemo(() => 
    customerTotal > total ? customerTotal - total : undefined, 
    [total, customerTotal]
  );

  // Fonction pour suggérer un montant (montant exact ou arrondi)
  const suggestAmount = () => {
    if (!currentCurrency) return;
    
    // Si le premier billet est vide, suggérer le montant exact
    if (billets.length === 1 && !billets[0].amount) {
      updateBillet({ ...billets[0], amount: Math.ceil(total) });
      return;
    }
    
    // Sinon, ajouter un nouveau billet avec le montant manquant
    if (customerTotal < total) {
      const remaining = total - customerTotal;
      addBillet();
      // Mettre à jour le dernier billet ajouté
      const lastBillet = billets[billets.length];
      if (lastBillet) {
        updateBillet({ 
          ...lastBillet, 
          amount: Math.ceil(remaining),
          currency: currentCurrency
        });
      }
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 pt-3">
      <div className="flex justify-between items-center">
        <Title as="h3" className="font-bold text-sm">
          {t("pos.payment.cash.title")}
        </Title>
        <div className="flex gap-2">
          <Button
            type="button"
            className="w-fit flex items-center gap-2"
            onClick={suggestAmount}
            variant="outline"
            disabled={isLoading || !currentCurrency}
          >
            <span>{t("pos.payment.cash.suggest")}</span>
          </Button>
          <Button
            type="button"
            className="w-fit flex items-center gap-2"
            onClick={addBillet}
            variant="outline"
            disabled={isAddButtonDisabled}
          >
            <PiPlusBold />
            <span>{t("pos.payment.cash.add")}</span>
          </Button>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        {billets.map((billet, index) => (
          <div className="w-full grid grid-cols-7 gap-2" key={billet.id}>
            <Input
              placeholder={t("pos.payment.cash.amount")}
              type="number"
              value={billet?.amount}
              onChange={(e) => updateBillet({ 
                ...billet, 
                amount: e.target.value ? parseInt(e.target.value) : undefined 
              })}
              className="col-span-4"
              required
              suffix={billet.currency?.symbol ?? billet.currency?.code ?? ""}
            />
            <Select
              placeholder={t("pos.payment.cash.currency")}
              options={(currencies ?? []).map((c: any) => ({ label: c.name, value: c.id }))}
              onChange={(b) => {
                const currency = (currencies ?? []).find((c: any) => c.id == (b as any).value);
                updateBillet({ ...billet, currency });
              }}
              value={billet.currency ? { label: billet.currency.name, value: billet.currency.id } : undefined}
              className={cn(billets.length > 1 ? "col-span-2" : "col-span-3")}
            />
            {billets.length > 1 && (
              <Tooltip content={t("common.text-delete")} placement="right">
                <Button
                  type="button"
                  className="my-auto flex items-center justify-center text-sm p-2 shrink-0"
                  onClick={() => removeBillet(billet.id)}
                  variant="outline"
                >
                  <TrashIcon className="h-4 w-4" />
                </Button>
              </Tooltip>
            )}
          </div>
        ))}
      </div>
      <div className="mb-3">
        <Title
          as="h4"
          className="text-sm w-fit ml-auto"
        >
          {t("pos.payment.cash.given")}: <span className="text-2xl text-green-600">
            {convertAmountCurrency(customerTotal, currentCurrency?.code)}
          </span>
        </Title>
        {toReturn && (
          <Title as="h4" className="text-sm w-fit ml-auto">
            {t("pos.payment.cash.return")}: <span className="text-2xl text-yellow-500">
              {convertAmountCurrency(toReturn, currentCurrency?.code)}
            </span>
          </Title>
        )}
      </div>
      <div className="w-full flex items-center justify-end gap-3">
        <Button type="button" variant="outline" onClick={closeModal}>
          {t("common.cancel")}
        </Button>
        <Button isLoading={isLoading} disabled={isDisabled} type="submit">
          {t("pos.payment.confirm")}
        </Button>
      </div>
    </form>
  );
}