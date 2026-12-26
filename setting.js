// The three paintings are different moments, not a tint applied to one image.
(() => {
  const params = new URLSearchParams(location.search);
  const root = document.documentElement;
  const lang = params.get('lang') || navigator.language;
  root.lang = /^ru(?:-|$)/i.test(lang) ? 'ru' : 'en';
  const fromURL = location.hash.match(/^#(night|day|keeper)$/)?.[1] || params.get('time');
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.time = ['day','night','keeper'].includes(fromURL) ? fromURL : dark ? 'night' : 'day';
  root.classList.add('js');
})();
