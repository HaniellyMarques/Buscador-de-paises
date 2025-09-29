"use strict";

var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const input = document.getElementById('countryInput');
const btn = document.getElementById('searchBtn');
const result = document.getElementById('result');
btn.addEventListener('click', () => {
    const value = input.value.trim();
    if (!value) {
        showError('Por favor, digite o nome de um país.');
        return;
    }
    searchCountry(value);
});
input.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter')
        btn.click();
});
function clearResult() {
    result.innerHTML = '';
}
function showError(msg) {
    result.innerHTML = `<p class="error">${msg}</p>`;
}
function renderCountry(c) {
    var _a, _b, _c;
    const capital = c.capital && c.capital.length ? c.capital.join(', ') : '—';
    const flag = ((_a = c.flags) === null || _a === void 0 ? void 0 : _a.png) || ((_b = c.flags) === null || _b === void 0 ? void 0 : _b.svg) || '';
    result.innerHTML = `
    <div class="card">
      <div>
        ${flag ? `<img class="flag" src="${flag}" alt="Bandeira de ${c.name.common}"/>` : ''}
      </div>
      <div class="meta">
        <h2>${c.name.common}</h2>
        <p><strong>Capital:</strong> ${capital}</p>
        <p><strong>População:</strong> ${c.population.toLocaleString()}</p>
        <p><strong>Região:</strong> ${(_c = c.region) !== null && _c !== void 0 ? _c : '—'}</p>
      </div>
    </div>
  `;
}


function fetchCountryByName(name) {
    return __awaiter(this, void 0, void 0, function* () {

        const fields = ['name', 'capital', 'population', 'flags', 'region', 'cca2'].join(',');
        const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fields=${fields}`;
        const res = yield fetch(url);
        if (!res.ok) {

            throw new Error(`Erro na requisição: ${res.status} ${res.statusText}`);
        }
        const data = yield res.json();
        return data;
    });
}
function searchCountry(name) {
    return __awaiter(this, void 0, void 0, function* () {
        clearResult();
        result.innerHTML = '<p>Buscando...</p>';
        try {
            const countries = yield fetchCountryByName(name);
            if (!countries || countries.length === 0) {
                showError('País não encontrado.');
                return;
            }
            renderCountry(countries[0]);
        }
        catch (err) {
            console.error(err);
            if (err instanceof Error) {
                if (err.message.includes('404')) {
                    showError('País não encontrado. Verifique a ortografia.');
                }
                else {
                    showError('Ocorreu um erro ao buscar os dados. Tente novamente mais tarde.');
                }
            }
            else {
                showError('Ocorreu um erro desconhecido.');
            }
        }
    });
}
