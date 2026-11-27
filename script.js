let total = 0;
function addExpense(){
  let n = document.getElementById('name').value;
  let a = document.getElementById('amount').value;
  let c = document.getElementById('category').value;
  if(n == "" || a == ""){ alert("Dono bharo"); return; }
  total = total + Number(a);
  document.getElementById('total').innerText = total;
  let div = document.createElement('div');
  div.innerText = n + " - Rs " + a + " - " + c;
  document.getElementById('list').appendChild(div);
  document.getElementById('name').value = "";
  document.getElementById('amount').value = "";
}
