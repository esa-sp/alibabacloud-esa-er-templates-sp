import { usePageContext } from 'vike-react/usePageContext';
import { useLocale } from '../../src/i18n/LocaleProvider';

export default function Page() {
  const { is404 } = usePageContext();
  const { locale } = useLocale();
  const title = is404
    ? (locale === 'zh' ? '找不到此页面' : 'Page not found')
    : (locale === 'zh' ? '页面加载失败' : 'Unable to load this page');
  return <section><h1 className="text-2xl font-semibold">{title}</h1><a href="/">← ESA Vike</a></section>;
}
