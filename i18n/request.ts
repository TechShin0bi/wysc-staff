import {getRequestConfig} from 'next-intl/server';
import Cookies from "js-cookie";
import { localeCookies } from '@/utils/const ';

export default getRequestConfig(async () => {
  // Static for now, we'll change this later
  const DefaultLocale = 'fr';
  const locale = Cookies.get(localeCookies) ?? DefaultLocale;

  if (Cookies.get(localeCookies) === undefined) {
    Cookies.set(localeCookies, locale)
  }
console.log(locale);

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default
  };
});