export type Lang = 'en' | 'ko';

export const getLang = (url: URL): Lang => (url.searchParams.get('lang') === 'ko' ? 'ko' : 'en');

export const TEXT = {
  en: {
    siteName: 'Dinosaur News',
    description: 'The latest dinosaur news, powered by AI.',
    searchLabel: 'Search dinosaur news',
    placeholder: 'T. rex, fossil, Cretaceous',
    search: 'Search',
    pages: 'Pages',
    pageOf: (page: number, total: number) => `Page ${page} of ${total}`,
    newer: 'Newer stories',
    older: 'Older stories',
    noResults: 'No results found.',
    tryAgain: 'Try a different search term.',
    errorTitle: 'Error!',
    error: 'Could not load the articles. Please try again later.',
    builtBy: 'Built by yorocorome',
  },
  ko: {
    siteName: '공룡 뉴스',
    description: 'AI가 모아 주는 최신 공룡 뉴스.',
    searchLabel: '공룡 뉴스 검색',
    placeholder: '티라노사우루스, 화석, 백악기',
    search: '검색',
    pages: '페이지',
    pageOf: (page: number, total: number) => `${total}쪽 중 ${page}쪽`,
    newer: '최신 기사',
    older: '이전 기사',
    noResults: '검색 결과가 없습니다.',
    tryAgain: '다른 검색어로 찾아보세요.',
    errorTitle: '오류',
    error: '기사를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.',
    builtBy: 'yorocorome 제작',
  },
};

// 봇의 번역이 실패하면 "Schoolgirl's 화석 tooth likely…"처럼 단어만 바뀐 문장이 저장됩니다.
// 그런 문장보다는 영어 원문이 읽기 쉬우므로 걸러냅니다.
export function isTranslated(text: string | null): boolean {
  const plain = (text || '').replace(/<[^>]+>|\([^)]*\)/g, '');
  const hangul = (plain.match(/[가-힣]/g) || []).length;
  const englishWords = (plain.match(/\b[a-z]{2,}\b/g) || []).length;
  return hangul > 0 && (englishWords < 3 || englishWords * 3 <= hangul);
}
