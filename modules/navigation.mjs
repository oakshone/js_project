export function navbar(links) {
    //console.log(links)
    const navElement = document.querySelector("nav")
    navElement.className="bg-slate-100 sm:block"

    const ulElement = document.createElement("ul")
    ulElement.className = "flex flex-col sm:flex-row"

    const currentPage = window.location.pathname.split("/").pop();
    // console.log(window.location)
    // console.log(currentPage)


    links.forEach(e => {
        console.log(e)
        let listItem = document.createElement("li")
        let linkAnchor = document.createElement("a")
        linkAnchor.href = e.href
        linkAnchor.textContent = e.name
        linkAnchor.className="block py-2 px-3 border-b border-neutral-300 sm:border-b-0 hover:bg-slate-200"

        // wayfinding
        linkAnchor.classList.add(currentPage === e.href ? "text-black-900":"text-gray-500")

        //add item to nav
        listItem.appendChild(linkAnchor)
        // console.log(listItem)
        ulElement.appendChild(listItem)
        // add
    });
    navElement.appendChild(ulElement)
}