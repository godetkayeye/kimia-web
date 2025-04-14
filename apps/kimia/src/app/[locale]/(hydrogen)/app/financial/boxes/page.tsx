import {metaObject} from '@/config/site.config';
import BoxesPageHeader from './page-header';
import BoxesListTable from '@shared//financial/boxes/list/table';

export const metadata = {
    ...metaObject('Caisses'),
};

export default function Page() {
    return (
        <>
            <BoxesPageHeader/>
            <div className="flex flex-col gap-10">
                <BoxesListTable/>
            </div>
        </>
    )
}
