"use client"

import {AppDispatch, RootState} from "@/store"
import {useDispatch, useSelector} from "react-redux"
import {Drawer} from "rizzui"
import {unselect} from "@/store/invoices.ts";

export default function InvoicePreview() {
    const dispatch: AppDispatch = useDispatch()
    const {selected}: {
        unselect: () => void,
        selected?: string
    } = useSelector((state: RootState) => state.invoices)

    const closeModal = () => {
        dispatch(unselect())
    }

    return (
        <Drawer size='xl' isOpen={!!selected} onClose={closeModal}>
            <iframe src={selected} className="w-full h-full min-h-screen"></iframe>
        </Drawer>
    )
}
