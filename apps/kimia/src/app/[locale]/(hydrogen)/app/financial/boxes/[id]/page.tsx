import ShowBox from "@/app/shared/financial/boxes/show";

export default function ShowBoxPage({ params }: { params: { id: string } }) {
  
    return <>
        <ShowBox id={params.id} />
    </>
}