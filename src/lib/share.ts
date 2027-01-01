import { WEDDING } from '../data/wedding';

declare global {
  interface Window {
    Kakao?: {
      isInitialized: () => boolean;
      init: (key: string) => void;
      Share: {
        sendDefault: (options: Record<string, unknown>) => void;
      };
    };
  }
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return true;
  } catch {
    return false;
  }
}

export async function shareViaKakao(): Promise<'kakao' | 'webshare' | 'copied'> {
  const kakaoKey = import.meta.env.VITE_KAKAO_JS_KEY as string | undefined;
  const pageUrl = window.location.href;
  const imageUrl = WEDDING.meta.ogImage.startsWith('http')
    ? WEDDING.meta.ogImage
    : `${window.location.origin}${WEDDING.meta.ogImage}`;

  if (kakaoKey && window.Kakao) {
    try {
      if (!window.Kakao.isInitialized()) {
        window.Kakao.init(kakaoKey);
      }
      window.Kakao.Share.sendDefault({
        objectType: 'feed',
        content: {
          title: WEDDING.meta.title,
          description: WEDDING.meta.description,
          imageUrl,
          link: {
            mobileWebUrl: pageUrl,
            webUrl: pageUrl,
          },
        },
        buttons: [
          {
            title: '청첩장 보러가기',
            link: {
              mobileWebUrl: pageUrl,
              webUrl: pageUrl,
            },
          },
        ],
      });
      return 'kakao';
    } catch {
      // fall through to native share
    }
  }

  if (navigator.share) {
    try {
      await navigator.share({
        title: WEDDING.meta.title,
        text: WEDDING.meta.description,
        url: pageUrl,
      });
      return 'webshare';
    } catch {
      // user cancelled or unavailable
    }
  }

  await copyToClipboard(pageUrl);
  return 'copied';
}
