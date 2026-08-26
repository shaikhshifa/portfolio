(function () {
    // Footer year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Mobile nav toggle
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Hero JSON "typing" effect — the page's one deliberate motion moment.
    const target = document.getElementById('jsonResponse');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const jsonLines = [
        '{',
        '  "name": "Shifa Naik",',
        '  "role": "Senior Full Stack Developer",',
        '  "experience_years": 5,',
        '  "stack": ["PHP", "Laravel", "Angular", "MySQL"],',
        '  "specialties": [',
        '    "multi-tenant SaaS",',
        '    "RBAC",',
        '    "Stripe billing",',
        '    "REST APIs"',
        '  ],',
        '  "status": "open_to_opportunities"',
        '}',
    ];

    function highlight(text) {
        // Escape HTML first so raw text is always safe, then apply highlighting
        // in a SINGLE regex pass (chaining multiple .replace() calls here would
        // cause later patterns to re-match text inside spans inserted by earlier ones).
        const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        return escaped.replace(/"([^"]*)"(\s*:)?/g, (match, content, colon) => {
            if (colon) {
                return `<span class="json-key">"${content}"</span><span class="json-punct">${colon}</span>`;
            }
            return `<span class="json-string">"${content}"</span>`;
        });
    }

    if (reducedMotion) {
        target.innerHTML = jsonLines.map(highlight).join('\n');
        return;
    }

    let lineIndex = 0;
    let charIndex = 0;
    let renderedHtml = '';

    function typeNextChar() {
        if (lineIndex >= jsonLines.length) {
            target.innerHTML = renderedHtml; // drop the cursor once done
            return;
        }

        const currentLine = jsonLines[lineIndex];

        if (charIndex === 0 && lineIndex > 0) {
            renderedHtml += '\n';
        }

        if (charIndex < currentLine.length) {
            renderedHtml += currentLine[charIndex];
            charIndex++;
            target.innerHTML = highlight(renderedHtml) + '<span class="cursor"></span>';
            setTimeout(typeNextChar, 12 + Math.random() * 18);
        } else {
            lineIndex++;
            charIndex = 0;
            setTimeout(typeNextChar, 40);
        }
    }

    typeNextChar();
})();
