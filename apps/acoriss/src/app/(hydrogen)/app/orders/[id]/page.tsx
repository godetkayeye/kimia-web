import {Button} from 'rizzui';
import {routes} from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import Link from 'next/link';
import OrderView from '@/app/shared/order/order-view';

export default function OrderDetailsPage({params}: any) {
    const pageHeader = {
        title: `Commande #${params.id}`,
        breadcrumb: [
            {
                href: routes.orders.list,
                name: 'Commandes',
            },
            {
                name: params.id,
            },
        ],
    }

    return (
        <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
                <Link
                    href={routes.orders.edit(params.id)}
                    className="mt-4 w-full @lg:mt-0 @lg:w-auto"
                >
                    <Button as="span" className="w-full @lg:w-auto ">
                        Modifier
                    </Button>
                </Link>
            </PageHeader>
            <OrderView id={params.id}/>
        </>
    );
}
