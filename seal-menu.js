(function () {
    var GALLERY_REALMS = [
        { key: 'seal.physicalArts', label: 'Fyysiset taiteet', href: 'physicalus.html' },
        { key: 'seal.artificialArts', label: 'Keinotekoiset taiteet', href: 'gallery.html' },
        { key: 'seal.modelling', label: 'Muotokuvat', href: 'modelling.html' },
        { key: 'seal.cartomancy', label: 'Kartomantia', href: 'cartomancy.html' },
        { key: 'seal.musicalTheatre', label: 'Musiikkiteatteri' },
        { key: 'seal.mineralogy', label: 'Mineralogia' },
        { key: 'seal.cart', label: 'Ostoskori', href: 'cart.html' }
    ];

    var LIBRARY_REALMS = [
        { key: 'seal.liber', label: 'Liber / Valmis', href: 'gate_left.html' },
        { key: 'seal.manuscript', label: 'Käsikirjoitus / Raakavedokset', href: 'gate_right.html' },
        { key: 'seal.metalog', label: 'Metalogi', href: 'diy_realities.html' },
        { key: 'seal.math', label: 'Matematiikka', href: 'gate_left.html#matematiikka' }
    ];

    var SECTION_REALMS = [
        { key: 'seal.section1', label: 'Osa 1' },
        { key: 'seal.section2', label: 'Osa 2' },
        { key: 'seal.section3', label: 'Osa 3' },
        { key: 'seal.section4', label: 'Osa 4' }
    ];

    var SERVICE_REALMS = [
        { key: 'seal.offerings', label: 'Tarjonta', href: 'branding.html' },
        { key: 'seal.strategy', label: 'Liiketoimintastrategia', href: 'business_strategy.html' },
        { key: 'seal.contact', label: 'Yhteys', href: 'contact.html' }
    ];

    var BIO_REALMS = [
        { key: 'seal.bio', label: 'Multimieli', href: 'bio.html' },
        { key: 'seal.cv', label: 'CV', href: 'cv.html' }
    ];

    var ASTROTELES_REALMS = [
        { key: 'seal.astroteles', label: 'Astroteles', href: 'astroteles.html' }
    ];

    function pageStem() {
        var path = window.location.pathname.replace(/\\/g, '/');
        var parts = path.split('/').filter(Boolean);
        var file = parts.length ? parts[parts.length - 1] : '';
        return file.replace(/\.html$/, '');
    }

    var stem = pageStem();
    var REALMS = (stem === 'gallery' || stem === 'physicalus' || stem === 'modelling' || stem === 'cartomancy' || stem === 'cart')
        ? GALLERY_REALMS
        : (stem === 'diy_realities' || stem === 'gate_left' || stem === 'gate_right')
            ? LIBRARY_REALMS
            : (stem === 'services' || stem === 'branding' || stem === 'business_strategy' || stem === 'contact')
                ? SERVICE_REALMS
                : (stem === 'bio' || stem === 'cv')
                    ? BIO_REALMS
                    : (stem === 'astroteles')
                        ? ASTROTELES_REALMS
                        : SECTION_REALMS;

    var img = document.querySelector('header img');
    if (!img) return;

    var header = img.closest('header');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var open = false;
    var frameTimer = 0;

    var anchor = document.createElement('div');
    anchor.className = 'seal-anchor';
    img.parentNode.insertBefore(anchor, img);

    var trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'seal-trigger';
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', 'seal-menu');
    trigger.setAttribute('aria-label', 'Valikko');
    trigger.setAttribute('data-i18n-attr', 'aria-label:seal.menu');
    anchor.appendChild(trigger);
    trigger.appendChild(img);

    var menu = document.createElement('div');
    menu.id = 'seal-menu';
    menu.className = 'seal-menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-hidden', 'true');
    trigger.id = 'seal-trigger';
    menu.setAttribute('aria-labelledby', 'seal-trigger');
    anchor.appendChild(menu);

    var scroll = document.createElement('div');
    scroll.className = 'seal-scroll';
    scroll.setAttribute('aria-hidden', 'true');
    scroll.innerHTML = ''
        + '<img class="seal-scroll-top" src="art/seal-scroll-top.png" alt="" width="1161" height="194" decoding="async">'
        + '<i class="seal-scroll-rail seal-scroll-rail--left"></i>'
        + '<i class="seal-scroll-rail seal-scroll-rail--right"></i>'
        + '<img class="seal-scroll-bottom" src="art/seal-scroll-bottom.png" alt="" width="1149" height="217" decoding="async">';
    menu.appendChild(scroll);

    var meridian = document.createElement('span');
    meridian.className = 'seal-meridian';
    meridian.setAttribute('aria-hidden', 'true');
    menu.appendChild(meridian);

    var items = [];
    var step = 0;

    function addRule() {
        var rule = document.createElement('span');
        rule.className = 'seal-rule';
        rule.setAttribute('aria-hidden', 'true');
        rule.style.setProperty('--i', String(step));
        step += 1;
        var gem = document.createElement('i');
        rule.appendChild(gem);
        menu.appendChild(rule);
    }

    function textFor(key, fallback) {
        var api = window.__aivoinkoI18n;
        if (key && api && typeof api.t === 'function') {
            var value = api.t(key);
            if (value) return value;
        }
        return fallback;
    }

    function addItem(key, label, kind, action, href) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'seal-item seal-item--' + kind;
        button.setAttribute('role', 'menuitem');
        button.style.setProperty('--i', String(step));
        step += 1;
        if (action) button.setAttribute('data-seal-action', action);
        if (href) {
            button.setAttribute('data-href', href);
            if (isHere(href)) {
                button.classList.add('is-here');
                button.setAttribute('aria-current', 'page');
            }
        } else if (kind === 'realm') {
            button.setAttribute('aria-disabled', 'true');
        }
        var gem = document.createElement('i');
        gem.className = 'seal-gem';
        gem.setAttribute('aria-hidden', 'true');
        var text = document.createElement('span');
        text.className = 'seal-label';
        if (key) text.setAttribute('data-i18n', key);
        text.textContent = textFor(key, label);
        button.appendChild(gem);
        button.appendChild(text);
        menu.appendChild(button);
        items.push(button);
        return button;
    }

    addItem('seal.return', 'Palaa', 'meta', 'return');
    addRule();
    REALMS.forEach(function (realm) {
        addItem(realm.key, realm.label, 'realm', '', realm.href || '');
    });
    addRule();
    addItem('seal.close', 'Sulje valikko', 'meta', 'close');

    if ('inert' in menu) menu.inert = true;

    function hang() {
        var height = trigger.offsetHeight || img.offsetHeight || img.height || 0;
        if (height) menu.style.top = height + 'px';
    }

    function scrollers() {
        var roots = [];
        var hall = document.getElementById('hall');
        var nave = document.getElementById('nave');
        if (hall) roots.push(hall);
        if (nave) roots.push(nave);
        document.querySelectorAll('.floating-container, .terminal-container, #liber-stage').forEach(function (el) {
            roots.push(el);
        });
        var doc = document.scrollingElement || document.documentElement;
        if (doc) roots.push(doc);
        return roots;
    }

    function scrollTop() {
        var behavior = reduced ? 'auto' : 'smooth';
        menu.scrollTop = 0;
        scrollers().forEach(function (el) {
            if (typeof el.scrollTo === 'function') {
                el.scrollTo({ top: 0, behavior: behavior });
            } else {
                el.scrollTop = 0;
            }
        });
    }

    function close(options) {
        if (!open) return;
        open = false;
        clearTimeout(frameTimer);
        header.classList.remove('is-seal-open');
        menu.classList.remove('is-open');
        menu.classList.remove('is-framed');
        menu.setAttribute('aria-hidden', 'true');
        trigger.setAttribute('aria-expanded', 'false');
        if ('inert' in menu) menu.inert = true;
        if (options && options.scroll) scrollTop();
        if (options && options.focus) trigger.focus();
    }

    function show() {
        hang();
        open = true;
        header.classList.add('is-seal-open');
        menu.classList.add('is-open');
        menu.setAttribute('aria-hidden', 'false');
        trigger.setAttribute('aria-expanded', 'true');
        if ('inert' in menu) menu.inert = false;
        clearTimeout(frameTimer);
        if (reduced) {
            menu.classList.add('is-framed');
            return;
        }
        frameTimer = setTimeout(function () {
            if (open) menu.classList.add('is-framed');
        }, 700);
    }

    function toggle() {
        if (open) close({ scroll: false, focus: false });
        else show();
    }

    function goBack(fallback) {
        try {
            if (document.referrer) {
                var ref = new URL(document.referrer);
                if (ref.origin === location.origin) {
                    history.back();
                    return;
                }
            }
        } catch (err) { /* fall through */ }
        window.location.href = fallback || 'index.html';
    }

    window.__aivoinkoHistoryExit = goBack;

    function goHome() {
        close({ scroll: false, focus: false });
        var exit = window.__aivoinkoSealExit;
        if (typeof exit === 'function') {
            exit();
            return;
        }
        goBack('index.html');
    }

    function isHere(href) {
        var raw = String(href);
        var hashAt = raw.indexOf('#');
        var hash = '';
        if (hashAt >= 0) {
            hash = raw.slice(hashAt);
            raw = raw.slice(0, hashAt);
        }
        var path = window.location.pathname.replace(/\\/g, '/');
        var file = raw.split('/').pop();
        var stem = file.replace(/\.html$/, '');
        var same = path.endsWith('/' + file) || path.endsWith('/' + stem);
        if (!same) return false;
        if (hash) return window.location.hash === hash;
        return true;
    }

    function onItem(item) {
        var action = item.getAttribute('data-seal-action');
        if (action === 'return') {
            goHome();
            return;
        }
        if (action === 'close') {
            close({ scroll: true, focus: true });
            return;
        }
        var href = item.getAttribute('data-href');
        if (!href) return;
        if (isHere(href)) {
            var hashAt = href.indexOf('#');
            if (hashAt >= 0) {
                close({ scroll: false, focus: false });
                var next = href.slice(hashAt);
                if (location.hash !== next) location.hash = next;
                else if (typeof window.__aivoinkoOpenHash === 'function') window.__aivoinkoOpenHash(next);
                return;
            }
            close({ scroll: true, focus: true });
            return;
        }
        window.location.href = href;
    }

    trigger.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        toggle();
    });

    trigger.addEventListener('keydown', function (event) {
        if (!open) return;
        if (event.key === 'Escape') {
            event.preventDefault();
            close({ scroll: false, focus: true });
        } else if (event.key === 'ArrowDown') {
            event.preventDefault();
            items[0].focus();
        }
    });

    menu.addEventListener('click', function (event) {
        var item = event.target.closest('[role="menuitem"]');
        if (!item || !menu.contains(item)) return;
        event.preventDefault();
        event.stopPropagation();
        onItem(item);
    });

    menu.addEventListener('keydown', function (event) {
        var index = items.indexOf(document.activeElement);
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            items[(index + 1 + items.length) % items.length].focus();
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            if (index <= 0) trigger.focus();
            else items[index - 1].focus();
        } else if (event.key === 'Home') {
            event.preventDefault();
            items[0].focus();
        } else if (event.key === 'End') {
            event.preventDefault();
            items[items.length - 1].focus();
        } else if (event.key === 'Escape') {
            event.preventDefault();
            close({ scroll: false, focus: true });
        }
    });

    document.addEventListener('pointerdown', function (event) {
        if (!open) return;
        if (anchor.contains(event.target)) return;
        close({ scroll: false, focus: false });
    });

    document.addEventListener('keydown', function (event) {
        if (!open || event.key !== 'Escape') return;
        if (anchor.contains(document.activeElement)) return;
        close({ scroll: false, focus: true });
    });

    var hallReturn = document.getElementById('hall-return');
    if (hallReturn) {
        hallReturn.addEventListener('click', function (event) {
            event.preventDefault();
            goHome();
        });
    }

    window.addEventListener('pageshow', function () {
        close({ scroll: false, focus: false });
    });

    window.addEventListener('resize', hang);
    if (img.complete) hang();
    else img.addEventListener('load', hang);
    requestAnimationFrame(hang);
})();
