let lootItems = [];

let nameInput = document.getElementById('lootName');
let valueInput = document.getElementById('lootValue');
let quantityInput = document.getElementById('lootQuantity');
let inputMessage = document.getElementById('lootMessage');
let partyMessage = document.getElementById('partyMessage');
let sizeInput = document.getElementById('sizeInput');
let noLootMessage = document.getElementById('noLootMessage');
let lootRows = document.getElementById('lootRows');
let listTotalRow = document.getElementById('listTotalRow');
let listTotalSpan = document.getElementById('listTotalValue');
let splitResults = document.getElementById('splitResults');
let splitTotalSpan = document.getElementById('splitTotalValue');
let perPersonSpan = document.getElementById('perPersonValue');
let lootBtn = document.getElementById('lootBtn');
let splitBtn = document.getElementById('splitBtn');

function addLoot() {
    let name = nameInput.value.trim();
    let value = Number(valueInput.value);
    let quantity = Number(quantityInput.value);

    // validate before changing anything to prevent invalid input inside array
    if (name === '' || valueInput.value.trim() === '' || isNaN(value) || value < 0 || !Number.isInteger(quantity) || quantity < 1) {
        inputMessage.innerText = 'Please enter a valid loot name, value, and quantity.';
        return;
    }

    // loot item stored as a plain object with the data for updateUI
    let lootItem = {
        name: name,
        value: value,
        quantity: quantity
    };

    lootItems.push(lootItem);

    nameInput.value = '';
    valueInput.value = '';
    quantityInput.value = '1';
    inputMessage.innerText = `${name} added.`;

    updateUI();
}

function splitLoot() {
    updateUI();
}

function removeLoot(index) {
    let toRemoveIndex = parseInt(index);

    // check the index before splice so the remove action target actual data
    if (isNaN(toRemoveIndex) || toRemoveIndex < 0 || toRemoveIndex >= lootItems.length) {
        inputMessage.innerText = 'Please select loot to remove.';
        return;
    }

    let removedLoot = lootItems.splice(toRemoveIndex, 1)[0];
    inputMessage.innerText = `${removedLoot.name} removed.`;

    updateUI();
}

function updateUI() {
    // central render cycle to calculate everything and render it on screen

    let partySize = Number(sizeInput.value);
    let partyIsValid = Number.isInteger(partySize) && partySize >= 1;
    let hasLoot = lootItems.length > 0;
    let totalValue = 0;

    lootRows.innerHTML = '';

    if (hasLoot) {
        noLootMessage.classList.add('hidden');

        //  totals and rows are rebuilt from the loot array every time to keep only array as the global data
        for (let i = 0; i < lootItems.length; i++) {
            totalValue += lootItems[i].value * lootItems[i].quantity;

            let row = document.createElement('div');
            row.className = 'loot-row';

            let nameCell = document.createElement('div');
            nameCell.className = 'loot-cell';
            nameCell.innerText = lootItems[i].name;

            let valueCell = document.createElement('div');
            valueCell.className = 'loot-cell';
            valueCell.innerText = lootItems[i].value.toFixed(2);

            let quantityCell = document.createElement('div');
            quantityCell.className = 'loot-cell';
            quantityCell.innerText = lootItems[i].quantity;

            let actionCell = document.createElement('div');
            actionCell.className = 'loot-cell loot-actions';

            let removeBtn = document.createElement('button');
            removeBtn.className = 'loot-remove';
            removeBtn.value = i;
            removeBtn.innerText = 'Remove';

            actionCell.appendChild(removeBtn);

            row.appendChild(nameCell);
            row.appendChild(valueCell);
            row.appendChild(quantityCell);
            row.appendChild(actionCell);
            lootRows.appendChild(row);
        }
    } else {
        noLootMessage.classList.remove('hidden');
    }

    if (partyIsValid) {
        partyMessage.innerText = '';
    } else {
        partyMessage.innerText = 'Please enter a valid party size.';
    }

    listTotalSpan.innerText = `$${totalValue.toFixed(2)}`;
    splitTotalSpan.innerText = `$${totalValue.toFixed(2)}`;

    if (hasLoot) {
        listTotalRow.classList.remove('hidden');
    } else {
        listTotalRow.classList.add('hidden');
    }

    // check so results only appear when loot and party size are both valid number
    if (hasLoot && partyIsValid) {
        let share = totalValue / partySize;
        perPersonSpan.innerText = `$${share.toFixed(2)}`;
        splitResults.classList.remove('hidden');
        splitBtn.disabled = false;
    } else {
        perPersonSpan.innerText = '$0.00';
        splitResults.classList.add('hidden');
        splitBtn.disabled = true;
    }

    connectRemoveButtons();
}

function connectRemoveButtons() {
    // Remove buttons are created during rendering so their listeners are attached after rows exist.
    document.querySelectorAll('.loot-remove').forEach(function (btn) {
        btn.addEventListener('click', function () {
            removeLoot(btn.value);
        });
    });
}

document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
        let idBtn = btn.id;

        switch (idBtn) {
            case 'lootBtn':
                addLoot();
                break;
            case 'splitBtn':
                splitLoot();
                break;
            default:
                break;
        }
    });
});

document.querySelectorAll('.party').forEach(input => {
    input.addEventListener('input', () => {
        updateUI();
    });
});

updateUI();
