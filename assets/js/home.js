
document.addEventListener('DOMContentLoaded', () => {

    const grid = document.getElementById('project-grid');
    const search = document.getElementById('project-search');
    const filters = document.getElementById('filters');

    const projects = window.PORTFOLIO_PROJECTS || [];

    // Project category filters
    if (grid) {

        const cats = [
            'All',
            'Web Development',
            'Data Analytics',
            'Business Intelligence',
            'Database Projects'
        ];

        let active = 'All';

        if (filters) {
            filters.innerHTML = cats
                .map((c, i) => `
                    <button
                        class="filter-btn ${i === 0 ? 'active' : ''}"
                        type="button"
                        data-filter="${c}"
                    >
                        ${c}
                    </button>
                `)
                .join('');
        }

        // Project icons
        const icons = [
            'chart-column',
            'users',
            'user-round-x',
            'map-pinned',
            'boxes',
            'trending-up'
        ];

        // Escape HTML content
        function esc(s) {
            return String(s ?? '').replace(
                /[&<>"']/g,
                c => ({
                    '&': '&amp;',
                    '<': '&lt;',
                    '>': '&gt;',
                    '"': '&quot;',
                    "'": '&#39;'
                }[c])
            );
        }

        // Render project cards
        function render() {

            const q = (search?.value || '')
                .toLowerCase()
                .trim();

            let list = projects.filter(p => {

                const matchesCategory =
                    active === 'All' ||
                    p.category === active;

                const matchesSearch = [
                    p.title,
                    p.short,
                    p.category,
                    ...(p.tools || [])
                ]
                    .join(' ')
                    .toLowerCase()
                    .includes(q);

                return matchesCategory && matchesSearch;
            });

            // Show only 3 projects on homepage
            if (grid.hasAttribute('data-home-featured')) {
                list = list.slice(0, 3);
            }

            grid.innerHTML = list
                .map(p => `

                    <article class="project-card">

                        <div class="project-art">

                            <i
                                data-lucide="${
                                    icons[(Number(p.number) || 1) - 1]
                                    || 'chart-no-axes-combined'
                                }"
                            ></i>

                            <span>
                                CASE STUDY / ${esc(p.number)}
                            </span>

                        </div>

                        <div class="project-body">

                            <div class="card-top">

                                <span class="number">
                                    ${esc(p.number)} / 10
                                </span>

                                <span class="tag">
                                    ${esc(p.category)}
                                </span>

                                <span class="project-status">
                                    ${esc(p.status || 'Project')}
                                </span>

                            </div>

                            <h3>
                                ${esc(p.title)}
                            </h3>

                            <p>
                                ${esc(p.short)}
                            </p>

                            <div class="chips">

                                ${(p.tools || [])
                                    .map(t => `
                                        <span class="chip">
                                            ${esc(t)}
                                        </span>
                                    `)
                                    .join('')}

                            </div>

                            <!-- Project links -->
                            <div class="card-links">

                                <!-- Case Study -->
                                <a
                                    class="card-link"
                                    href="project.html?id=${encodeURIComponent(p.id)}"
                                >
                                    View case study ↗
                                </a>

                                <!-- Live Website -->
                                ${
                                    p.website
                                        ? `
                                            <a
                                                class="card-link"
                                                href="${esc(p.website)}"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                Live Website ↗
                                            </a>
                                        `
                                        : ''
                                }

                                <!-- Related Link -->
                                ${
                                    p.relatedLink
                                        ? `
                                            <a
                                                class="card-link"
                                                href="${esc(p.relatedLink)}"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                Related Link ↗
                                            </a>
                                        `
                                        : ''
                                }

                                <!-- GitHub Repository -->
                                ${
                                    p.repo
                                        ? `
                                            <a
                                                class="card-link"
                                                href="${esc(p.repo)}"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                GitHub ↗
                                            </a>
                                        `
                                        : ''
                                }

                            </div>

                        </div>

                    </article>

                `)
                .join('') || `

                    <p class="notice">
                        No projects match your search.
                        Try another keyword or category.
                    </p>

                `;

            // Refresh Lucide icons
            if (window.lucide) {
                lucide.createIcons();
            }
        }

        // Category filter click
        filters?.addEventListener('click', e => {

            const b = e.target.closest('[data-filter]');

            if (!b) return;

            active = b.dataset.filter;

            filters.querySelectorAll('button')
                .forEach(x => {
                    x.classList.toggle(
                        'active',
                        x === b
                    );
                });

            render();
        });

        // Search projects
        search?.addEventListener('input', render);

        render();
    }


    // Dashboard
    const period = document.getElementById('dash-period');

    let revenueChart;
    let categoryChart;

    function drawDashboard() {

        if (
            !window.Chart ||
            !period ||
            !document.getElementById('revenue-chart') ||
            !document.getElementById('category-chart')
        ) {
            return;
        }

        const months = [
            'Jan', 'Feb', 'Mar', 'Apr',
            'May', 'Jun', 'Jul', 'Aug',
            'Sep', 'Oct', 'Nov', 'Dec'
        ];

        const n = Number(period?.value || 6);

        const labels = months.slice(12 - n);

        const values = [
            16.2, 18.4, 17.1, 21.6,
            20.8, 24.3, 22.9, 25.4,
            23.8, 27.1, 29.2, 31.5
        ].slice(12 - n);

        const total = values.reduce(
            (a, b) => a + b,
            0
        );

        // KPI calculations
        document.getElementById(
            'kpi-revenue'
        ).textContent = '$' + total.toFixed(1) + 'k';

        document.getElementById(
            'kpi-orders'
        ).textContent = Math.round(
            total * 19.15
        ).toLocaleString();

        document.getElementById(
            'kpi-aov'
        ).textContent = '$' + (
            total * 1000 /
            Math.round(total * 19.15)
        ).toFixed(2);

        // Chart options
        const muted = getComputedStyle(
            document.documentElement
        )
            .getPropertyValue('--muted')
            .trim();

        const opts = {

            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    labels: {
                        color: muted
                    }
                }
            },

            scales: {

                x: {
                    ticks: {
                        color: muted
                    },

                    grid: {
                        display: false
                    }
                },

                y: {
                    ticks: {
                        color: muted
                    },

                    grid: {
                        color: 'rgba(140,160,180,.12)'
                    }
                }

            }
        };

        const accent = getComputedStyle(
            document.documentElement
        )
            .getPropertyValue('--accent')
            .trim();

        // Destroy previous charts
        if (revenueChart) {
            revenueChart.destroy();
        }

        if (categoryChart) {
            categoryChart.destroy();
        }

        // Revenue chart
        revenueChart = new Chart(
            document.getElementById('revenue-chart'),
            {

                type: 'line',

                data: {
                    labels,

                    datasets: [{

                        label: 'Revenue ($k)',
                        data: values,

                        borderColor: accent,
                        backgroundColor: accent + '22',

                        fill: true,
                        tension: 0.35,
                        borderWidth: 2

                    }]
                },

                options: opts

            }
        );

        // Category chart
        categoryChart = new Chart(
            document.getElementById('category-chart'),
            {

                type: 'doughnut',

                data: {

                    labels: [
                        'Electronics',
                        'Fashion',
                        'Home',
                        'Other'
                    ],

                    datasets: [{

                        data: [34, 27, 22, 17],

                        backgroundColor: [
                            accent,
                            '#8caeff',
                            '#d2b58b',
                            '#8a9aaa'
                        ],

                        borderWidth: 0

                    }]
                },

                options: {

                    responsive: true,
                    maintainAspectRatio: false,

                    plugins: {
                        legend: {

                            position: 'bottom',

                            labels: {
                                color: muted,
                                padding: 15
                            }

                        }
                    }

                }

            }
        );
    }

    period?.addEventListener('change', drawDashboard);

    drawDashboard();


    // Initialize Lucide icons
    if (window.lucide) {
        lucide.createIcons();
    }

});


// Typing animation
document.addEventListener('DOMContentLoaded', () => {

    const el = document.querySelector('[data-typing-role]');

    if (!el) return;

    const roles = [
        'Full-Stack Web Developer',
        'Data Analyst',
        'Business Intelligence Enthusiast',
        'Database Developer'
    ];

    let role = 0;
    let index = roles[0].length;
    let removing = true;

    const reduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduced) {
        el.textContent = roles[0];
        return;
    }

    function tick() {

        const word = roles[role];

        if (removing) {

            index--;

            el.textContent = word.slice(0, index);

            if (index <= 0) {

                removing = false;
                role = (role + 1) % roles.length;

                setTimeout(tick, 350);

                return;
            }

        } else {

            index++;

            el.textContent = roles[role].slice(0, index);

            if (index >= roles[role].length) {

                removing = true;

                setTimeout(tick, 1450);

                return;
            }
        }

        setTimeout(
            tick,
            removing ? 45 : 75
        );
    }

    setTimeout(tick, 1800);

});
