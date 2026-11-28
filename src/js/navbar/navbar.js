import "./navbar.css"

function navbar(rotas, atual) {
    document.getElementById('navbar').innerHTML = `
        <nav aria-label="Menu principal">
            <ul class="navbar">
                ${rotas
                    .filter(item => item.label)
                    .map(item => `
                        <li>
                            <a href="${item.url}" class="navbar-item navbar-item__icon"
                                ${item.url === atual ? 'aria-current="page"' : ''}>
                                <i data-lucide="${item.icon}"></i>
                                ${item.label}
                            </a>
                        </li>
                    `).join('')}
            </ul>
        </nav>
    `
}

export { navbar }
