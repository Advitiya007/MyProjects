console.log('Project 5');

const insert = document.getElementById('insert');

//create append cjhild

window.addEventListener('keydown', (e) => {
  insert.innerHTML = `
  <div class='color'>
 <table>
  <tr>
    <th>key</th>
    <th>code</th>
    <th>keycode</th>
  </tr>
  <tr>
    <td>${e.key}</td>
    <td>${e.code}</td>
    <td>${e.keyCode}</td>
  </tr>
  </table>
  </div>`;
});
