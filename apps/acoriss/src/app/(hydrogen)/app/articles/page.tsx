import {metaObject} from '@/config/site.config';
import ArticleListTable from "@shared//article/list/table.tsx";
import ArticlePageHeader from "@/app/(hydrogen)/app/articles/page-header.tsx";

export const metadata = {
    ...metaObject('Articles'),
};

export default function Page() {
    return (
        <>
            <ArticlePageHeader/>
            <div className="flex flex-col gap-10">
                <ArticleListTable/>
            </div>
        </>
    )
}
