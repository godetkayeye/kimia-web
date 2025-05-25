'use client';

import MemberDetails from "@shared/members/details/member-details";
import MemberHeader from "@shared/members/details/member-header";
import {useGetMemberQuery} from "@core/services/memberQuery";

export default function ShowBoxPage({params}: { params: { id: string } }) {

    const {data: member, isLoading, isError} = useGetMemberQuery(params.id);

    return (
        <div className="@container">
            <MemberHeader member={member}/>
            <MemberDetails member={member}/>
        </div>
    )
}