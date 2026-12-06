let money = 0;
let spent = 0;

const moneyInput = document.querySelector("#money-input");
const setMoney = document.querySelector("#set-money");
const moneyLeft = document.querySelector("#money-left");
const cardTitleInput = document.querySelector("#card-title-input");
const addCard = document.querySelector("#add-card");
const cards = document.querySelector("#cards");

setMoney.addEventListener("click", function () {
    if (moneyInput.value === "") {
        return;
    }
    money = Number(moneyInput.value);
    money = money - spent;
    moneyLeft.textContent = "Money Left: ₱" + Number(money).toLocaleString();
    if (money < 0) {
        moneyLeft.style.color = "red";
    } else {
        moneyLeft.style.color = "blue";
    }
});

addCard.addEventListener("click", function () {
    // Stop if title is empty
    if (cardTitleInput.value === "") {
        return;
    }

    // 1. Make the card's parts
    const card = document.createElement("div");

    const renameCard = document.createElement("button")
    renameCard.textContent = "✏️"
    renameCard.addEventListener("click", function () {
        const newName = prompt("Rename Card:")
        if (newName === "" || newName === null) {
        return;
        }
        title.textContent = newName;
    })

    const removeCard = document.createElement("button")
    removeCard.textContent = "❌"
    card.className = "card";
    removeCard.addEventListener("click", function () {
    card.remove();
    money = money + cardTotal;
    spent = spent - cardTotal;
    moneyLeft.textContent = "Money Left: ₱" + Number(money).toLocaleString();
    if (money < 0) {
        moneyLeft.style.color = "red";
    } else {
        moneyLeft.style.color = "blue";
    }
    })

    const title = document.createElement("h2");
    title.textContent = cardTitleInput.value;

    const itemList = document.createElement("ul");

    const itemName = document.createElement("input");
    itemName.type = "text";
    itemName.placeholder = "Item";

    const itemPrice = document.createElement("input");
    itemPrice.type = "number";
    itemPrice.placeholder = "Price";

    const itemQuantity = document.createElement("input");
    itemQuantity.type = "number";
    itemQuantity.placeholder = "Qty";

    const addItem = document.createElement("button");
    addItem.textContent = "Add Item";

    let cardTotal = 0;
    const cardTotalText = document.createElement("p");
    cardTotalText.textContent = "Total: ₱0";

    // 2. What Add Item does
    addItem.addEventListener("click", function () {
        if (itemName.value === "" || itemPrice.value === "" || itemQuantity.value === "" || itemPrice.value < 0 || itemQuantity.value < 0) {
            return;
        }

        const total = itemPrice.value * itemQuantity.value;

        const item = document.createElement("li");
        item.textContent = itemName.value + " ₱" + Number(itemPrice.value).toLocaleString() + " x " + itemQuantity.value + " ₱" + total.toLocaleString();
        // Removing an item button
        const removeItem = document.createElement("button")
        removeItem.textContent = "❌"
        item.append(removeItem)
        removeItem.addEventListener("click", function () {
            item.remove();
            money = money + total;
            spent = spent - total;
            cardTotal = cardTotal - total;
            cardTotalText.textContent = "Total: ₱" + Number(cardTotal).toLocaleString();

            moneyLeft.textContent = "Money Left: ₱" + Number(money).toLocaleString();
            if (money < 0) {
                moneyLeft.style.color = "red";
            } else {
                moneyLeft.style.color = "blue";
            }
            })
        
        itemList.append(item);
        money = money - total;
        spent = spent + total;
        moneyLeft.textContent = "Money Left: ₱" + Number(money).toLocaleString();
        if (money < 0) {
            moneyLeft.style.color = "red";
        } else {
            moneyLeft.style.color = "blue";
        }

        cardTotal = cardTotal + total;
        cardTotalText.textContent = "Total: ₱" + Number(cardTotal).toLocaleString();

        itemName.value = "";
        itemPrice.value = "";
        itemQuantity.value = "";

    });

    // 3. Put the card together and show it
    card.append(title, removeCard, renameCard, itemList, itemName, itemPrice, itemQuantity, addItem, cardTotalText);
    cards.append(card);

    // 4. Clear the title box
    cardTitleInput.value = "";
});