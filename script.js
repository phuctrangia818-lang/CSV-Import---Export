const button = document.querySelector('button'); 
const input = document.getElementById('csv'); 
const table = document.querySelector('table'); 
const newRowBtn = document.getElementById('newRow'); 
const removeRowBtn = document.getElementById('removeRow'); 
const removeColBtn = document.getElementById('removeCol'); 
const newColBtn = document.getElementById('newCol'); 
const importTable = document.getElementById('importTable'); 
const exportBtn = document.getElementById('exportBtn'); 
let rows = 5
let cols = 4
button.addEventListener('click', function () {
    input.click(); 
})
input.addEventListener('change', function (event) {
    const file = event.target.files[0]; 
    const reader = new FileReader(); 
    reader.onload = function (e) {
        const content = e.target.result; 
        const lines = content.split('\n'); 
        lines.forEach(line=>{
            const row = document.createElement('tr'); 
            table.appendChild(row); 
            const words = line.split(',');
            words.forEach(word=>{
                const data = document.createElement('td'); 
                data.textContent = word; 
                row.appendChild(data); 
            })
        }); 
    }
    const content = reader.readAsText(file); 
})
newRowBtn.addEventListener('click', function () {
    const newRow = document.createElement('tr'); 
    importTable.appendChild(newRow); 
    for (let i=0; i<cols;i++) {
        const newCell = document.createElement('td'); 
        newCell.contentEditable = 'true'; 
        newRow.appendChild(newCell); 
    }
    rows += 1; 
})
newColBtn.addEventListener('click', function () {
    for (let i=0; i<importTable.rows.length;i++) {
        const newCell = document.createElement('td');
        if (i===0) {
            newCell.textContent = `Column ${cols+1}`; 
        }
        newCell.contentEditable = 'true';  
        importTable.rows[i].appendChild(newCell); 
    }
    cols += 1; 
})

removeRowBtn.addEventListener('click', function () {
    const index = importTable.rows.length - 1; 
    const row = importTable.rows[index]; 
    row.remove(); 
    rows -= 1; 
})

removeColBtn.addEventListener('click', function () {
    for (let row of importTable.rows) {
        const cell = row.lastElementChild; 
        cell.remove(); 
    }
    cols -= 1; 
})

exportBtn.addEventListener('click', function () {
    const lines = [];
    for (let row of importTable.rows) {
        let line = '';
        for (let cell of row.cells) {
            line += cell.textContent + ',';
        }
        line = line.slice(0, -1); // ✅ remove trailing comma
        lines.push(line);
    }
    const content = lines.join('\n');
    const file = new Blob([content], { type: 'text/csv' }); // ✅ array + correct type
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.csv';
    a.click();
    URL.revokeObjectURL(url); // ✅ cleanup
})