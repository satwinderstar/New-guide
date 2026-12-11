export interface ExecutionFeedback {
  id: string;
  title: string;
  actionType: 'intent' | 'apk' | 'dial' | 'store' | 'copy';
  target: string;
  fallback?: string;
  timestamp: string;
}

export function openAppIntent(
  intentUrl: string,
  fallbackUrl: string,
  onFeedback?: (msg: ExecutionFeedback) => void,
  title = 'App Intent'
) {
  onFeedback?.({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    title,
    actionType: intentUrl.startsWith('https://') ? 'store' : 'intent',
    target: intentUrl,
    fallback: fallbackUrl,
    timestamp: new Date().toLocaleTimeString(),
  });

  if (intentUrl.startsWith('https://') || intentUrl.startsWith('mailto:') || intentUrl.startsWith('tel:')) {
    if (intentUrl.startsWith('https://')) {
      window.open(intentUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = intentUrl;
    }
    return;
  }

  try {
    const timeout = 1500;
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    document.body.appendChild(iframe);
    iframe.src = intentUrl;

    window.setTimeout(() => {
      if (document.hidden || (document as Document & { webkitHidden?: boolean }).webkitHidden) {
        return;
      }
      if (fallbackUrl && fallbackUrl !== intentUrl) {
        if (fallbackUrl.startsWith('http')) {
          window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
        } else {
          window.location.href = fallbackUrl;
        }
      }
    }, timeout);

    window.setTimeout(() => {
      if (iframe.parentNode) {
        document.body.removeChild(iframe);
      }
    }, 3000);
  } catch {
    if (fallbackUrl) {
      window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
    }
  }
}

export function downloadApkFile(
  url: string,
  onFeedback?: (msg: ExecutionFeedback) => void,
  title?: string
) {
  const filename = url.split('/').pop() || 'package.apk';
  onFeedback?.({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    title: title || filename,
    actionType: 'apk',
    target: url,
    timestamp: new Date().toLocaleTimeString(),
  });

  try {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

export function dialUssdCode(
  code: string,
  onFeedback?: (msg: ExecutionFeedback) => void,
  displayLabel?: string
) {
  const cleanDisplay = displayLabel || decodeURIComponent(code);
  onFeedback?.({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    title: `Dial ${cleanDisplay}`,
    actionType: 'dial',
    target: `tel:${code}`,
    timestamp: new Date().toLocaleTimeString(),
  });

  window.location.href = `tel:${code}`;
}

export async function copyToClipboard(
  text: string,
  label: string,
  onFeedback?: (msg: ExecutionFeedback) => void
) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }

  onFeedback?.({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    title: `Copied: ${label}`,
    actionType: 'copy',
    target: text,
    timestamp: new Date().toLocaleTimeString(),
  });
}
