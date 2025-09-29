export function header() {
    const headerElement = document.querySelector("header")
    headerElement.className = "grid p-2 broder-b-2 grid-cols-[auto_44px_44px]"

    // logo element
    const logo = document.createElement("img")
    logo.src="images/logo.svg"
    logo.alt="prophecy"
    logo.width="170"
    logo.height="50"

    // profile link
    const account = document.createElement("a")
    account.href="profile.html"
    account.className="w-11 h-11 flex justify-around"
    const accountImg = document.createElement("img")
    accountImg.src="images/account.svg"
    accountImg.className="w-6"
    account.appendChild(accountImg)

    // cart link
    const cart = document.createElement("a")
    cart.href="cart.html"
    cart.className="w-11 h-11 flex justify-around"
    const cartImg = document.createElement("img")
    cartImg.src="images/cart.svg"
    cartImg.className="w-6"
    cart.appendChild(cartImg)

    headerElement.appendChild(logo)
    headerElement.appendChild(account)
    headerElement.appendChild(cart)
}