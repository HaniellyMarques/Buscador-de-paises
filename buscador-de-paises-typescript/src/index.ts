interface CountryName {
  common: string;
  official?: string;
}

interface Country {
  name: CountryName;
  capital?: string[];
  population: number;
  flags?: {
    svg?: string;
    png?: string;
  };
  region?: string;
  cca2?: string;
}

const input = document.getElementById('countryInput') as HTMLInputElement;
const btn = document.getElementById('searchBtn') as HTMLButtonElement;
const result = document.getElementById('result') as HTMLDivElement;

btn.addEventListener('click', () => {
  const value = input.value.trim();
  if (!value) {
    showError('Por favor, digite o nome de um país.');
    return;
  }
  searchCountry(value);
});

input.addEventListener('keydown', (ev) => {
  if (ev.key === 'Enter') btn.click();
});

function clearResult() {
  result.innerHTML = '';
}

function showError(msg: string) {
  result.innerHTML = `<p class="error">${msg}</p>`;
}

function renderCountry(c: Country) {
  const capital = c.capital && c.capital.length ? c.capital.join(', ') : '—';
  const flag = c.flags?.png || c.flags?.svg || '';
  result.innerHTML = `
    <div class="card">
      <div>
        ${flag ? `<img class="flag" src="${flag}" alt="Bandeira de ${c.name.common}"/>` : ''}
      </div>
      <div class="meta">
        <h2>${c.name.common}</h2>
        <p><strong>Capital:</strong> ${capital}</p>
        <p><strong>População:</strong> ${c.population.toLocaleString()}</p>
        <p><strong>Região:</strong> ${c.region ?? '—'}</p>
      </div>
    </div>
  `;
}

async function fetchCountryByName(name: string): Promise<Country[]> {

  const fields = ['name','capital','population','flags','region','cca2'].join(',');
  const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fields=${fields}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Erro na requisição: ${res.status} ${res.statusText}`);
  }
  const data = await res.json();
  return data as Country[];
}

async function searchCountry(name: string) {
  clearResult();
  result.innerHTML = '<p>Buscando...</p>';
  try {
    const countries = await fetchCountryByName(name);
    if (!countries || countries.length === 0) {
      showError('País não encontrado.');
      return;
    }
    renderCountry(countries[0]);
  } catch (err) {
    console.error(err);
    if (err instanceof Error) {
      if (err.message.includes('404')) {
        showError('País não encontrado. Verifique a ortografia.');
      } else {
        showError('Ocorreu um erro ao buscar os dados. Tente novamente mais tarde.');
      }
    } else {
      showError('Ocorreu um erro desconhecido.');
    }
  }
}
