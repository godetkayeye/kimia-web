import ShowBox from "@shared/financial/boxes/show-box";

export default function ShowBoxPage({ params }: { params: { id: string } }) {
  
    return <>
        <ShowBox id={params.id} />
    </>
}