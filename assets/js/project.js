document.addEventListener('DOMContentLoaded', () => {
    const id = new URLSearchParams(location.search).get('id');

    const p = (window.PORTFOLIO_PROJECTS || [])
        .find(x => x.id === id);

    const $ = x => document.getElementById(x);

    if (!p) {
        document.title = 'Project not found | Roni Analytics';

        $('title').textContent = 'Project not found';

        $('description').textContent =
            'This case study could not be found. Return to the project gallery to explore available work.';

        $('category').textContent = '404 / CASE STUDY';

        return;
    }

    document.title = p.title + ' | Roni Analytics';

    $('crumb').textContent = p.title;
    $('category').textContent = p.category;
    $('title').textContent = p.title;
    $('description').textContent = p.description;
    $('overview').textContent = p.description;
    $('problem').textContent = p.problem;
    $('dataset').textContent = p.dataset;

    const status = $('project-status');

    if (status) {
        status.textContent = p.status || 'Project entry';
    }

    $('tools').innerHTML = p.tools
        .map(t => `<span class="chip">${esc(t)}</span>`)
        .join('');

    const list = (id, items) => {
        $(id).innerHTML = (items || [])
            .map(x => `<li>${esc(x)}</li>`)
            .join('');
    };

    list('questions', p.questions);
    list('workflow', p.workflow);
    list('insights', p.insights);

    $('metrics').innerHTML = (p.metrics || [])
        .map(m => `
            <div class="metric">
                <span>${esc(m[0])}</span>
                <strong>${esc(m[1])}</strong>
            </div>
        `)
        .join('');

    $('repo-wrap').innerHTML = p.repo
        ? `
            <a
                class="card-link"
                href="${esc(p.repo)}"
                target="_blank"
                rel="noopener noreferrer"
            >
                GitHub repository ↗
            </a>
        `
        : `
            <span class="micro-note">
                Repository URL not supplied yet.
            </span>
        `;

    $('dashboard-wrap').innerHTML = p.dashboard
        ? `
            <a
                class="card-link"
                href="${esc(p.dashboard)}"
                target="_blank"
                rel="noopener noreferrer"
            >
                Live dashboard ↗
            </a>
        `
        : `
            <span class="micro-note">
                Dashboard URL not supplied yet.
            </span>
        `;

    if (window.Chart && $('project-chart')) {
        const styles = getComputedStyle(
            document.documentElement
        );

        const accent = styles
            .getPropertyValue('--accent')
            .trim();

        const muted = styles
            .getPropertyValue('--muted')
            .trim();

        const configs = {
            sales: {
                type: 'bar',
                labels: [
                    'Jan', 'Feb', 'Mar',
                    'Apr', 'May', 'Jun'
                ],
                data: [42, 55, 49, 68, 73, 88]
            },

            hr: {
                type: 'bar',
                labels: [
                    '0–1 yr',
                    '1–3 yrs',
                    '3–5 yrs',
                    '5+ yrs'
                ],
                data: [24, 19, 13, 9]
            },

            churn: {
                type: 'line',
                labels: [
                    'Month 1',
                    'Month 2',
                    'Month 3',
                    'Month 4',
                    'Month 5',
                    'Month 6'
                ],
                data: [100, 91, 86, 82, 79, 76]
            },

            retail: {
                type: 'line',
                labels: [
                    'Jan', 'Feb', 'Mar',
                    'Apr', 'May', 'Jun'
                ],
                data: [35, 39, 45, 42, 58, 66]
            },

            inventory: {
                type: 'bar',
                labels: [
                    'SKU A',
                    'SKU B',
                    'SKU C',
                    'SKU D',
                    'SKU E'
                ],
                data: [70, 45, 28, 84, 36]
            },

            stock: {
                type: 'line',
                labels: [
                    'T−5', 'T−4', 'T−3',
                    'T−2', 'T−1', 'T'
                ],
                data: [52, 56, 51, 63, 60, 69]
            }
        };

        const c = configs[p.chart] || configs.sales;

        new Chart($('project-chart'), {
            type: c.type,

            data: {
                labels: c.labels,

                datasets: [{
                    label: 'Illustrative index',
                    data: c.data,

                    borderColor: accent,

                    backgroundColor:
                        c.type === 'line'
                            ? accent + '22'
                            : accent + '99',

                    borderWidth: 2,
                    tension: 0.35,
                    fill: c.type === 'line',
                    borderRadius: 5
                }]
            },

            options: {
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
                            color: 'rgba(148,163,184,.13)'
                        }
                    }
                }
            }
        });
    }

    if (window.lucide) {
        lucide.createIcons();
    }
});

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