// Fallback copy of data/singers.json, used when the page is opened directly
const SINGERS_JSON = `{
  "singers": [
    { "name": "Maxwell", "song": "Fortunate", "hometown": "Brooklyn, New York", "dob": "05/03/1973" },
    { "name": "Whitney Houston", "song": "I Will Always Love You", "hometown": "Newark, New Jersey", "dob": "08/09/1963" },
    { "name": "Justin Timberlake", "song": "That Girl", "hometown": "Memphis, Tennessee", "dob": "01/31/1981" },
    { "name": "Michael Jackson", "song": "Rock with You", "hometown": "Gary, Indiana", "dob": "08/29/1958" },
    { "name": "Usher", "song": "Superstar", "hometown": "Dallas, Texas", "dob": "10/14/1978" }
  ]
}`;

document.addEventListener('DOMContentLoaded', function () {
  // Load the JSON file, then loop through the JSON object to build the table.
  fetch('data/singers.json')
    .then(function (response) {
      if (!response.ok) {
        throw new Error('Could not load data/singers.json');
      }
      return response.json();
    })
    .catch(function () {
      // Fallback to the embedded JSON if the fetch fails (e.g., when opening the page directly without a local web server).
      console.warn('Falling back to the embedded JSON (fetch needs a local web server).');
      return JSON.parse(SINGERS_JSON);
    })
    .then(function (data) {
      buildTable(data.singers);
    });
});

function buildTable(singers) {
  const tableBody = document.getElementById('singers-table-body');

  singers.forEach(function (singer) {
    const row = document.createElement('tr');
    row.innerHTML =
      '<td>' + singer.name + '</td>' +
      '<td>' + singer.song + '</td>' +
      '<td>' + singer.hometown + '</td>' +
      '<td>' + singer.dob + '</td>';
    tableBody.appendChild(row);
  });
}
