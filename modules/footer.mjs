export function footer(y) {
    const footerElement = document.querySelector("footer")
    footerElement.innerHTML=`<p class="text-center text-xs py-2  bg-slate-100">&copy; Jackson Nieporte &bull; ${y} &bull; DWDD 2620</p>`
}


footer('2025')