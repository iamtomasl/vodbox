import { cookies } from 'next/headers';
import { getRequestConfig} from "next-intl/server";

export const SUPPORTED_LOCALES = ['cs', 'en', 'sk'];
export const DEFAULT_LOCALE = 'cs';

export default getRequestConfig(async () => {
    const cookieStore = await cookies();
    const cookieLocale = cookieStore.get('NEXT_LOCALE')?.value;
    const locale = SUPPORTED_LOCALES.includes(cookieLocale) ? cookieLocale : DEFAULT_LOCALE;

    return {
        locale,
        messages: (await import(`../../messages/${locale}.json`)).default,
    };
});