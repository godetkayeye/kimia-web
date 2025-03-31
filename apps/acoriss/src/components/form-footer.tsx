import { Button } from 'rizzui';
import cn from '@/utils/class-names';
import { useRouter } from 'next/navigation';

interface FormFooterProps {
    isLoading?: boolean;
    submitBtnText?: string;
    className?: string;
}

export default function FormFooter({
    isLoading,
    submitBtnText = 'Enregistrer',
    className,
}: FormFooterProps) {
    const router = useRouter();

    return (
        <div
            className={cn(
                'sticky bottom-0 left-0 right-0 -mx-4 flex items-center justify-end gap-4 border-t bg-white px-4 py-4 md:-mx-5 md:px-5 lg:-mx-6 lg:px-6 xl:-mx-8 xl:px-8',
                className
            )}
        >
            <Button
                variant="outline"
                onClick={() => router.back()}
                className="w-full @sm:w-auto"
            >
                Annuler
            </Button>
            <Button
                type="submit"
                isLoading={isLoading}
                className="w-full @sm:w-auto"
            >
                {submitBtnText}
            </Button>
        </div>
    );
}