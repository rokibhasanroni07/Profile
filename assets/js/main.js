(() => {
    const root = document.documentElement;
    let saved = 'dark';

    try {
        saved = localStorage.getItem('roni-theme') || 'dark';
    } catch (e) {}

    root.dataset.theme = saved;

    const theme = document.querySelector('[data-theme-toggle]');

    function icon(name) {
        if (window.lucide) {
            lucide.createIcons();
        }

        if (theme) {
            theme.setAttribute(
                'aria-label',
                `Switch to ${
                    root.dataset.theme === 'dark'
                        ? 'light'
                        : 'dark'
                } theme`
            );
        }
    }

    if (theme) {
        theme.addEventListener('click', () => {
            root.dataset.theme =
                root.dataset.theme === 'dark'
                    ? 'light'
                    : 'dark';

            try {
                localStorage.setItem(
                    'roni-theme',
                    root.dataset.theme
                );
            } catch (e) {}

            icon();
        });
    }

    const menu = document.querySelector('[data-menu-toggle]');
    const nav = document.querySelector('[data-nav]');

    if (menu && nav) {
        menu.addEventListener('click', () => {
            const open = nav.classList.toggle('open');

            menu.setAttribute(
                'aria-expanded',
                String(open)
            );

            menu.setAttribute(
                'aria-label',
                open
                    ? 'Close navigation menu'
                    : 'Open navigation menu'
            );
        });

        nav.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                nav.classList.remove('open');

                menu.setAttribute(
                    'aria-expanded',
                    'false'
                );
            });
        });
    }

    document.querySelectorAll('[data-year]').forEach(e => {
        e.textContent = new Date().getFullYear();
    });

    const back = document.querySelector('[data-back-top]');

    if (back) {
        window.addEventListener(
            'scroll',
            () => {
                back.classList.toggle(
                    'visible',
                    window.scrollY > 500
                );
            },
            { passive: true }
        );

        back.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    const form = document.getElementById('contact-form');

    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();

            const d = new FormData(form);

            const subject = encodeURIComponent(
                'Portfolio enquiry from ' + d.get('name')
            );

            const body = encodeURIComponent(
                d.get('message') +
                '\n\nFrom: ' +
                d.get('name') +
                ' (' +
                d.get('email') +
                ')'
            );

            document.getElementById(
                'form-feedback'
            ).textContent =
                'Opening your email application. No message is sent by this website.';

            location.href =
                'mailto:rokibhasanroni07@gmail.com?subject=' +
                subject +
                '&body=' +
                body;
        });
    }

    document.addEventListener('DOMContentLoaded', icon);

    if (window.lucide) {
        lucide.createIcons();
    }
})();