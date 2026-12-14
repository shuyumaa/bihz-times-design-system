import {useEffect, useState, type ComponentType} from 'react';
import {Theme} from '@astryxdesign/core/theme';
import {themes} from './astryx-themes';
import {Masthead, type Section} from './brand/Masthead';
import {SiteFooter} from './docs/SiteFooter';
import {FrontPage} from './pages/FrontPage';
import {BrandPage} from './pages/BrandPage';
import {PrinciplesPage} from './pages/PrinciplesPage';
import {ColorPage} from './pages/ColorPage';
import {TypePage} from './pages/TypePage';
import {LayoutPage} from './pages/LayoutPage';
import {ImageryMotionPage} from './pages/ImageryMotionPage';
import {ComponentsPage} from './pages/ComponentsPage';
import {PatternsPage} from './pages/PatternsPage';
import {TvPage} from './pages/TvPage';
import {VoicePage} from './pages/VoicePage';
import {TokensPage} from './pages/TokensPage';
import {AccessibilityPage} from './pages/AccessibilityPage';
import {ContributePage} from './pages/ContributePage';

type PageProps = {onNavigate: (id: string) => void};

const SECTIONS: (Section & {Page: ComponentType<PageProps>})[] = [
  {id: 'front', label: 'Front Page', Page: FrontPage},
  {id: 'brand', label: 'Brand', Page: BrandPage},
  {id: 'principles', label: 'Principles', Page: PrinciplesPage},
  {id: 'color', label: 'Color', Page: ColorPage},
  {id: 'type', label: 'Type', Page: TypePage},
  {id: 'layout', label: 'Layout', Page: LayoutPage},
  {id: 'imagery', label: 'Imagery & Motion', Page: ImageryMotionPage},
  {id: 'components', label: 'Components', Page: ComponentsPage},
  {id: 'patterns', label: 'Pages', Page: PatternsPage},
  {id: 'tv', label: 'BIHZ TV', Page: TvPage},
  {id: 'voice', label: 'Voice', Page: VoicePage},
  {id: 'tokens', label: 'Tokens', Page: TokensPage},
  {id: 'accessibility', label: 'Accessibility', Page: AccessibilityPage},
  {id: 'contribute', label: 'Contribute', Page: ContributePage},
];

function readRoute() {
  const id = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  return SECTIONS.some(s => s.id === id) ? id : 'front';
}

function readMode(): 'light' | 'dark' {
  const saved = window.localStorage.getItem('bihz-paper');
  if (saved === 'light' || saved === 'dark') {
    return saved;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function App() {
  const [route, setRoute] = useState(readRoute);
  const [mode, setMode] = useState(readMode);

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.style.colorScheme = mode;
    document.documentElement.style.backgroundColor = mode === 'dark' ? '#000000' : '#FFFFFF';
  }, [mode]);

  const navigate = (id: string) => {
    window.location.hash = `/${id}`;
    window.scrollTo({top: 0});
  };

  const changeMode = (m: 'light' | 'dark') => {
    setMode(m);
    window.localStorage.setItem('bihz-paper', m);
  };

  const current = SECTIONS.find(s => s.id === route) ?? SECTIONS[0];
  const Page = current.Page;

  useEffect(() => {
    document.title = current.id === 'front' ? 'BIHZ Times Design System' : `${current.label}, BIHZ Times Design System`;
  }, [current]);

  return (
    <Theme theme={themes.bihz} mode={mode}>
        <Masthead
          mode={mode}
          onModeChange={changeMode}
          sections={SECTIONS}
          current={current.id}
          onNavigate={navigate}
          edition="Design System Edition"
          volume="Vol. I, No. 1"
          motto="All the news that fits the frame."
        />
        <main id="content">
          <Page onNavigate={navigate} />
        </main>
        <SiteFooter onNavigate={navigate} sections={SECTIONS} />
    </Theme>
  );
}
