const BASE_URL = "https://catfact.ninja/facts";

async function fetchJson(page = null) {
  let url = BASE_URL;
  if (page !== null) {
    url += `?page=${page}`;
  }
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Ошибка HTTP ${res.status} при запросе ${url}`);
  }
  return res.json();
}

async function main() {
  try {

    const first = await fetchJson();
    const total = parseInt(first.total, 10);
    const perPage = parseInt(first.per_page, 10);

    if (!Number.isFinite(total) || !Number.isFinite(perPage) || perPage <= 0) {
      throw new Error("Некорректные значения total/per_page");
    }

    const lastPage = Math.max(1, Math.ceil(total / perPage));
    console.log(`Total facts: ${total}, per_page: ${perPage}, last_page: ${lastPage}`);

    const last = await fetchJson(lastPage);
    const facts = (last.data || [])
      .map(f => (typeof f.fact === "string" ? f.fact.trim() : null))
      .filter(Boolean);

    if (facts.length === 0) {
      throw new Error(`На последней странице (${lastPage}) не найдено фактов`);
    }

    const shortest = facts.reduce((a, b) => (a.length <= b.length ? a : b));
    console.log(`\nСамый короткий факт на странице ${lastPage} (${shortest.length} символов):\n`);
    console.log(shortest);

  } catch (err) {
    console.error("Ошибка:", err.message);
    process.exit(1);
  }
}

main();
