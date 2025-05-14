import Link from "next/link";

const FileViewer = ({attachments, current = 0}) => {
    const currentAttachment = attachments[current] || attachments[0];
    const {contentUrl} = currentAttachment || {};

    const getExtension = (url) => {
        const match = url?.split('.').pop()?.toLowerCase();
        return match || '';
    };

    const supportedExtensions = ['pdf', 'jpg', 'jpeg', 'png', 'gif', 'bmp', 'svg', 'txt', 'html'];

    const googleDocsExtensions = ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'rtf'];

    const fileExtension = getExtension(contentUrl);

    const isSupportedType = supportedExtensions.includes(fileExtension);
    const isGoogleDocsType = googleDocsExtensions.includes(fileExtension);

    const iframeSrc = isSupportedType
        ? contentUrl
        : isGoogleDocsType
            ? `https://docs.google.com/gview?url=${contentUrl}&embedded=true`
            : null;

    return iframeSrc ? (
        <iframe
            src={iframeSrc}
            className="w-full h-[calc(100vh-200px)]"
            title={`Fichier ${current + 1}`}
        />
    ) : (
        <div className="w-full h-[calc(100vh-200px)] flex items-center justify-center">
            <p>
                Impossible d&#39;afficher ce fichier.{' '}
                <Link href={contentUrl} target="_blank" className="text-blue-500 underline" download>
                    Télécharger
                </Link>
            </p>
        </div>
    );
};

export default FileViewer;
