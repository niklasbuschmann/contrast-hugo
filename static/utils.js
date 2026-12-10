const dialog = document.querySelector('#contrast-search');
const input = dialog.querySelector('input');
const results = dialog.querySelector('[aria-label="Search results"]');
const row = dialog.querySelector('template');
const dates = new Intl.DateTimeFormat(document.documentElement.lang, { month: 'short', year: 'numeric', timeZone: 'UTC' });

const { style } = document.body;
style.colorScheme = localStorage.getItem('theme') || 'light dark';
document.querySelector('#contrast-scheme').onclick = () => {
  const scheme = style.colorScheme;
  const light = scheme === 'light dark' ? matchMedia('(prefers-color-scheme: light)').matches : scheme === 'light';
  style.colorScheme = light ? 'dark' : 'light';
  localStorage.setItem('theme', style.colorScheme);
};

document.querySelector('#contrast-open-search').onclick = () => dialog.showModal();
dialog.onclick = event => {
  if (event.target === dialog) dialog.close();
};

function highlight(text, pattern) {
  if (!pattern) return [text];
  return text.split(pattern).map((part, i) => {
    if (i % 2 === 0) return part;
    const mark = document.createElement('mark');
    mark.textContent = part;
    return mark;
  });
}

async function loadPosts() {
  const response = await fetch(dialog.dataset.searchUrl);
  if (!response.ok) throw new Error(response.statusText);
  const posts = await response.json();
  return posts.map(post => ({
    ...post, text: [post.title, post.content].concat(post.categories || [], post.tags || []).join(' ').toLowerCase()
  }));
}

let index;
input.oninput = async () => {
  try {
    index ??= loadPosts();
    const posts = await index;
    const term = input.value.trim().toLowerCase();
    const pattern = term && new RegExp(`(${RegExp.escape(term)})`, 'iu');
    results.replaceChildren(...posts.filter(post => post.text.includes(term)).map(({ title, content, url, date }) => {
      const result = row.content.cloneNode(true);
      const link = result.querySelector('a');
      link.href = url;
      link.append(...highlight(title, pattern));
      const start = Math.max(0, content.toLowerCase().indexOf(term) - 60);
      result.querySelector('div').append(...highlight(content.slice(start, start + 180), pattern));
      const time = result.querySelector('time');
      if (date) {
        time.dateTime = date;
        time.textContent = dates.format(new Date(date));
      } else {
        time.remove();
      }
      return result;
    }));
  } catch {
    index = undefined;
    results.textContent = 'Could not load the search index.';
  }
};
