import { useEffect } from "react";

const SITE_NAME = "Nawah Soft";

function usePageTitle(title) {
    useEffect(() => {
        document.title = title
            ? `${title} | ${SITE_NAME}`
            : `${SITE_NAME} | Websites and UI/UX design`;
    }, [title]);
}

export default usePageTitle;
