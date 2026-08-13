import { cookies } from 'next/headers';
import { getRequestConfig} from "next-intl/server";

export const SUPPORTED_LOCALES = ['cs', 'en', 'sk'];
export const DEFAULT_LOCALE = 'cs';

const NAMESPACES = ['auth', 'common', 'nav', 'theme', 'dataTable', 'categories'];

export default getRequestConfig(async () => {
    const cookieStore = await cookies();
    const cookieLocale = cookieStore.get('NEXT_LOCALE')?.value;
    const locale = SUPPORTED_LOCALES.includes(cookieLocale) ? cookieLocale : DEFAULT_LOCALE;

    const namespaceModules = await Promise.all(
        NAMESPACES.map((namespace) => import(`../../messages/${locale}/${namespace}.json`)),
    );

    const messages = namespaceModules.reduce((acc, module) => ({ ...acc, ...module.default }), {});

    return { locale, messages };
});